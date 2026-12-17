import { NextResponse } from "next/server";
import {
  checkRateLimit,
  escapeHtml,
  isHoneypotTriggered,
  validateDamageQuotePayload,
  validateUploadedImages,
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
    const rate = checkRateLimit(getClientIp(req), "damage-quote", 6, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: "Te veel aanvragen achter elkaar. Probeer het over een minuut opnieuw.",
        },
        { status: 429 }
      );
    }

    const formData = await req.formData().catch(() => null);
    if (!formData) {
      return NextResponse.json(
        { success: false, error: "Ongeldig formulier ontvangen." },
        { status: 400 }
      );
    }

    const fields = {
      name: formData.get("name"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      vehicle: formData.get("vehicle"),
      licensePlate: formData.get("licensePlate"),
      damageType: formData.get("damageType"),
      description: formData.get("description"),
      website: formData.get("website"),
    };

    if (isHoneypotTriggered(fields)) {
      return NextResponse.json({ success: true, referenceId: "SCH-OK" });
    }

    const validation = validateDamageQuotePayload(fields);
    if (!validation.valid) {
      return NextResponse.json(
        {
          success: false,
          error: "Controleer de ingevulde gegevens.",
          errors: validation.errors,
        },
        { status: 400 }
      );
    }

    const rawFiles = formData.getAll("photos").filter((f) => typeof f !== "string");
    const uploadCheck = await validateUploadedImages(rawFiles, { required: true });
    if (!uploadCheck.ok) {
      return NextResponse.json(
        {
          success: false,
          error: uploadCheck.error,
          errors: { photos: uploadCheck.error },
        },
        { status: 400 }
      );
    }

    const d = validation.data;
    const mailResult = await sendBusinessEmail({
      referencePrefix: "SCH",
      subject: `Schade offerte aanvraag: ${d.damageType} (${d.vehicle})`,
      replyTo: d.email,
      attachments: uploadCheck.validated,
      html: `
        <h2>Nieuwe schade offerte aanvraag via AlbazarAuto.nl</h2>
        <table cellpadding="6" cellspacing="0" border="0">
          <tr><td><strong>Naam:</strong></td><td>${escapeHtml(d.name)}</td></tr>
          <tr><td><strong>Telefoon:</strong></td><td>${escapeHtml(d.phone)}</td></tr>
          <tr><td><strong>E-mail:</strong></td><td>${escapeHtml(d.email)}</td></tr>
          <tr><td><strong>Voertuig:</strong></td><td>${escapeHtml(d.vehicle)}</td></tr>
          <tr><td><strong>Kenteken:</strong></td><td>${escapeHtml(d.licensePlate || "Niet opgegeven")}</td></tr>
          <tr><td><strong>Type schade:</strong></td><td>${escapeHtml(d.damageType)}</td></tr>
          <tr><td><strong>Aantal foto's:</strong></td><td>${uploadCheck.validated.length}</td></tr>
        </table>
        <p><strong>Omschrijving:</strong><br/>${escapeHtml(d.description).replace(/\n/g, "<br/>")}</p>
      `,
    });

    return NextResponse.json({
      success: true,
      referenceId: mailResult.referenceId,
      photoCount: uploadCheck.validated.length,
      deliveryMode: mailResult.deliveryMode,
    });
  } catch (err) {
    console.error("Damage quote API error:", err);
    return NextResponse.json(
      {
        success: false,
        error: "De offerte-aanvraag kon niet worden verwerkt. Stuur uw foto's gerust via WhatsApp.",
      },
      { status: 500 }
    );
  }
}
