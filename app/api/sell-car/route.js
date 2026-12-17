import { NextResponse } from "next/server";
import {
  checkRateLimit,
  escapeHtml,
  isHoneypotTriggered,
  validateSellCarPayload,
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
    const rate = checkRateLimit(getClientIp(req), "sell-car", 6, 60_000);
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
      vehicle: formData.get("vehicle"),
      licensePlate: formData.get("licensePlate"),
      year: formData.get("year"),
      mileage: formData.get("mileage"),
      fuel: formData.get("fuel"),
      transmission: formData.get("transmission"),
      expectedPrice: formData.get("expectedPrice"),
      notes: formData.get("notes"),
      name: formData.get("name"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      website: formData.get("website"),
    };

    if (isHoneypotTriggered(fields)) {
      return NextResponse.json({ success: true, referenceId: "INK-OK" });
    }

    const validation = validateSellCarPayload(fields);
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
    const uploadCheck = await validateUploadedImages(rawFiles, { required: false });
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
      referencePrefix: "INK",
      subject: `Auto verkopen aanvraag: ${d.vehicle} (${d.licensePlate})`,
      replyTo: d.email,
      attachments: uploadCheck.validated,
      html: `
        <h2>Nieuwe inkoopaanvraag ("Auto verkopen") via AlbazarAuto.nl</h2>
        <table cellpadding="6" cellspacing="0" border="0">
          <tr><td><strong>Voertuig:</strong></td><td>${escapeHtml(d.vehicle)}</td></tr>
          <tr><td><strong>Kenteken:</strong></td><td>${escapeHtml(d.licensePlate)}</td></tr>
          <tr><td><strong>Bouwjaar:</strong></td><td>${escapeHtml(d.year)}</td></tr>
          <tr><td><strong>Kilometerstand:</strong></td><td>${escapeHtml(d.mileage)} km</td></tr>
          <tr><td><strong>Brandstof:</strong></td><td>${escapeHtml(d.fuel)}</td></tr>
          <tr><td><strong>Transmissie:</strong></td><td>${escapeHtml(d.transmission)}</td></tr>
          <tr><td><strong>Richtprijs klant:</strong></td><td>${escapeHtml(d.expectedPrice || "Niet opgegeven")}</td></tr>
          <tr><td><strong>Aantal foto's:</strong></td><td>${uploadCheck.validated.length}</td></tr>
        </table>
        <h3>Contactgegevens</h3>
        <p>
          <strong>Naam:</strong> ${escapeHtml(d.name)}<br/>
          <strong>Telefoon:</strong> ${escapeHtml(d.phone)}<br/>
          <strong>E-mail:</strong> ${escapeHtml(d.email)}
        </p>
        ${
          d.notes
            ? `<p><strong>Opmerkingen:</strong><br/>${escapeHtml(d.notes).replace(/\n/g, "<br/>")}</p>`
            : ""
        }
      `,
    });

    return NextResponse.json({
      success: true,
      referenceId: mailResult.referenceId,
      photoCount: uploadCheck.validated.length,
      deliveryMode: mailResult.deliveryMode,
    });
  } catch (err) {
    console.error("Sell-car API error:", err);
    return NextResponse.json(
      {
        success: false,
        error: "Uw aanvraag kon niet worden verwerkt. Neem gerust via WhatsApp of telefonisch contact op.",
      },
      { status: 500 }
    );
  }
}
