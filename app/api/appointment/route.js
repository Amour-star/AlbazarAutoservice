import { NextResponse } from "next/server";
import {
  checkRateLimit,
  escapeHtml,
  isHoneypotTriggered,
  validateAppointmentPayload,
} from "../../lib/leadValidation";
import { sendBusinessEmail } from "../../lib/mailer";

export const runtime = "nodejs";

function getClientIp(req) {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "local"
  );
}

export async function POST(req) {
  try {
    const rate = checkRateLimit(getClientIp(req), "appointment", 8, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: "Te veel aanvragen achter elkaar. Probeer het over een minuut opnieuw.",
        },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, error: "Ongeldige aanvraag." },
        { status: 400 }
      );
    }

    if (isHoneypotTriggered(body)) {
      return NextResponse.json({ success: true, referenceId: "AFS-OK" });
    }

    const result = validateAppointmentPayload(body);
    if (!result.valid) {
      return NextResponse.json(
        {
          success: false,
          error: "Controleer de gemarkeerde velden.",
          errors: result.errors,
        },
        { status: 400 }
      );
    }

    const d = result.data;
    const mailResult = await sendBusinessEmail({
      referencePrefix: "AFS",
      subject: `Afspraakaanvraag: ${d.service} (${d.vehicle})`,
      replyTo: d.email,
      html: `
        <h2>Nieuwe afspraakaanvraag via AlbazarAuto.nl</h2>
        <p><strong>Let op:</strong> Dit is een aanvraag; neem contact op met de klant om de afspraak definitief te bevestigen.</p>
        <table cellpadding="6" cellspacing="0" border="0">
          <tr><td><strong>Naam:</strong></td><td>${escapeHtml(d.name)}</td></tr>
          <tr><td><strong>Telefoon:</strong></td><td>${escapeHtml(d.phone)}</td></tr>
          <tr><td><strong>E-mail:</strong></td><td>${escapeHtml(d.email)}</td></tr>
          <tr><td><strong>Voertuig:</strong></td><td>${escapeHtml(d.vehicle)}</td></tr>
          <tr><td><strong>Kenteken:</strong></td><td>${escapeHtml(d.licensePlate || "Niet opgegeven")}</td></tr>
          <tr><td><strong>Dienst:</strong></td><td>${escapeHtml(d.service)}</td></tr>
          <tr><td><strong>Voorkeursdatum:</strong></td><td>${escapeHtml(d.preferredDate)}</td></tr>
          <tr><td><strong>Voorkeurstijd:</strong></td><td>${escapeHtml(d.preferredTime)}</td></tr>
        </table>
        ${
          d.comments
            ? `<p><strong>Opmerkingen:</strong><br/>${escapeHtml(d.comments).replace(/\n/g, "<br/>")}</p>`
            : ""
        }
      `,
    });

    return NextResponse.json({
      success: true,
      referenceId: mailResult.referenceId,
      deliveryMode: mailResult.deliveryMode,
    });
  } catch (err) {
    console.error("Appointment API error:", err);
    return NextResponse.json(
      {
        success: false,
        error: "Uw afspraakaanvraag kon niet worden verzonden. Bel ons gerust direct.",
      },
      { status: 500 }
    );
  }
}
