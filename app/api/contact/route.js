import { NextResponse } from "next/server";
import {
  checkRateLimit,
  escapeHtml,
  isHoneypotTriggered,
  validateContactPayload,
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
    const rate = checkRateLimit(getClientIp(req), "contact", 10, 60_000);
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
        { success: false, error: "Ongeldig verzoek." },
        { status: 400 }
      );
    }

    if (isHoneypotTriggered(body)) {
      return NextResponse.json({ success: true, referenceId: "ALB-OK" });
    }

    const result = validateContactPayload(body);
    if (!result.valid) {
      return NextResponse.json(
        {
          success: false,
          error: "Controleer de ingevulde gegevens.",
          errors: result.errors,
        },
        { status: 400 }
      );
    }

    const { name, email, phone, subject, message } = result.data;
    const mailResult = await sendBusinessEmail({
      referencePrefix: "CNT",
      subject: subject
        ? `Contact via AlbazarAuto.nl: ${subject}`
        : "Nieuw contactbericht via AlbazarAuto.nl",
      replyTo: email,
      html: `
        <h2>Nieuw contactbericht via AlbazarAuto.nl</h2>
        <p><strong>Naam:</strong> ${escapeHtml(name)}</p>
        <p><strong>E-mail:</strong> ${escapeHtml(email)}</p>
        ${phone ? `<p><strong>Telefoon:</strong> ${escapeHtml(phone)}</p>` : ""}
        ${subject ? `<p><strong>Onderwerp:</strong> ${escapeHtml(subject)}</p>` : ""}
        <p><strong>Bericht:</strong><br/>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>
      `,
    });

    return NextResponse.json({
      success: true,
      referenceId: mailResult.referenceId,
      deliveryMode: mailResult.deliveryMode,
    });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      {
        success: false,
        error: "Verzenden is niet gelukt. Neem gerust telefonisch of via WhatsApp contact op.",
      },
      { status: 500 }
    );
  }
}
