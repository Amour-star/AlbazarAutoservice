export const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

export const MAX_UPLOAD_FILES = 8;
export const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB per photo
export const MAX_TOTAL_UPLOAD_BYTES = 20 * 1024 * 1024; // 20 MB total

export function escapeHtml(value, maxLen = 4000) {
  return String(value ?? "")
    .trim()
    .slice(0, maxLen)
    .replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c]
    );
}

export function cleanText(value, maxLen = 300) {
  return String(value ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLen);
}

export function isValidEmail(email) {
  const s = String(email ?? "").trim();
  if (s.length > 254 || /[<>()[\]\\,;:"\s]/.test(s)) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);
}

export function isValidPhone(phone) {
  const digits = String(phone ?? "").replace(/[^\d+]/g, "");
  const numericOnly = digits.replace(/\D/g, "");
  return numericOnly.length >= 8 && numericOnly.length <= 15;
}

export function isHoneypotTriggered(body) {
  return Boolean(body && String(body.website || body.company_url || "").trim());
}

/**
 * Inspects file magic bytes to verify genuine JPEG, PNG, or WEBP content.
 * Blocks disguised scripts, SVG payloads, HTML, or executables.
 */
export function detectImageMagicBytes(bytes) {
  if (!bytes || bytes.length < 12) return null;

  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return "image/jpeg";
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return "image/png";
  }

  // WEBP: RIFF....WEBP
  if (
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return "image/webp";
  }

  return null;
}

export function sanitizeFilename(name, index, detectedMime) {
  const ext =
    detectedMime === "image/png"
      ? "png"
      : detectedMime === "image/webp"
      ? "webp"
      : "jpg";
  const base = String(name || `foto-${index + 1}`)
    .replace(/\.[^.]+$/, "")
    .replace(/[^a-zA-Z0-9_-]/g, "-")
    .slice(0, 40);
  return `${base || `foto-${index + 1}`}.${ext}`;
}

export async function validateUploadedImages(files, { required = false } = {}) {
  const list = Array.isArray(files) ? files.filter((f) => f && f.size > 0) : [];

  if (required && list.length === 0) {
    return {
      ok: false,
      error: "Voeg minimaal één foto toe (JPG, PNG of WEBP).",
      validated: [],
    };
  }

  if (list.length > MAX_UPLOAD_FILES) {
    return {
      ok: false,
      error: `U kunt maximaal ${MAX_UPLOAD_FILES} foto's per aanvraag uploaden.`,
      validated: [],
    };
  }

  let totalBytes = 0;
  const validated = [];

  for (let i = 0; i < list.length; i++) {
    const file = list[i];
    if (file.size > MAX_FILE_SIZE_BYTES) {
      return {
        ok: false,
        error: `Bestand "${cleanText(file.name, 60)}" is groter dan 5 MB.`,
        validated: [],
      };
    }

    totalBytes += file.size;
    if (totalBytes > MAX_TOTAL_UPLOAD_BYTES) {
      return {
        ok: false,
        error: "De totale bestandsgrootte mag maximaal 20 MB zijn.",
        validated: [],
      };
    }

    const arrayBuffer = await file.arrayBuffer();
    const bytes = new Uint8Array(arrayBuffer);
    const detectedMime = detectImageMagicBytes(bytes);

    if (!detectedMime || !ALLOWED_IMAGE_TYPES.has(detectedMime)) {
      return {
        ok: false,
        error: `Bestand "${cleanText(file.name, 60)}" is geen geldige JPG, PNG of WEBP afbeelding.`,
        validated: [],
      };
    }

    validated.push({
      filename: sanitizeFilename(file.name, i, detectedMime),
      contentType: detectedMime,
      size: file.size,
      content: Buffer.from(bytes),
    });
  }

  return { ok: true, error: null, validated };
}

export function validateContactPayload(body) {
  const errors = {};
  const name = cleanText(body?.name, 120);
  const email = cleanText(body?.email, 254);
  const phone = cleanText(body?.phone, 30);
  const subject = cleanText(body?.subject, 120);
  const message = cleanText(body?.message, 3000);

  if (name.length < 2) errors.name = "Vul uw naam in.";
  if (!isValidEmail(email)) errors.email = "Vul een geldig e-mailadres in.";
  if (phone && !isValidPhone(phone))
    errors.phone = "Vul een geldig telefoonnummer in.";
  if (message.length < 5)
    errors.message = "Vul een kort bericht in (minimaal 5 tekens).";

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    data: { name, email, phone, subject, message },
  };
}

export function validateAppointmentPayload(body) {
  const errors = {};
  const name = cleanText(body?.name, 120);
  const phone = cleanText(body?.phone, 30);
  const email = cleanText(body?.email, 254);
  const vehicle = cleanText(body?.vehicle, 120);
  const licensePlate = cleanText(body?.licensePlate, 20).toUpperCase();
  const service = cleanText(body?.service, 120);
  const preferredDate = cleanText(body?.preferredDate, 20);
  const preferredTime = cleanText(body?.preferredTime, 30);
  const comments = cleanText(body?.comments, 2000);

  if (name.length < 2) errors.name = "Vul uw naam in.";
  if (!isValidPhone(phone)) errors.phone = "Vul een geldig telefoonnummer in.";
  if (!isValidEmail(email)) errors.email = "Vul een geldig e-mailadres in.";
  if (vehicle.length < 2)
    errors.vehicle = "Vul het merk en model van uw auto in.";
  if (!service) errors.service = "Kies een gewenste dienst.";
  if (!preferredDate || !/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
    errors.preferredDate = "Kies een voorkeursdatum.";
  }
  if (!preferredTime) errors.preferredTime = "Kies een voorkeurstijdstip.";

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    data: {
      name,
      phone,
      email,
      vehicle,
      licensePlate,
      service,
      preferredDate,
      preferredTime,
      comments,
    },
  };
}

export function validateDamageQuotePayload(body) {
  const errors = {};
  const name = cleanText(body?.name, 120);
  const phone = cleanText(body?.phone, 30);
  const email = cleanText(body?.email, 254);
  const vehicle = cleanText(body?.vehicle, 120);
  const licensePlate = cleanText(body?.licensePlate, 20).toUpperCase();
  const damageType = cleanText(body?.damageType, 120);
  const description = cleanText(body?.description, 2500);

  if (name.length < 2) errors.name = "Vul uw naam in.";
  if (!isValidPhone(phone)) errors.phone = "Vul een geldig telefoonnummer in.";
  if (!isValidEmail(email)) errors.email = "Vul een geldig e-mailadres in.";
  if (vehicle.length < 2)
    errors.vehicle = "Vul merk en model van uw auto in.";
  if (!damageType) errors.damageType = "Selecteer het type schade.";
  if (description.length < 10) {
    errors.description =
      "Omschrijf de schade kort (minimaal 10 tekens) zodat wij een goede inschatting kunnen maken.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    data: {
      name,
      phone,
      email,
      vehicle,
      licensePlate,
      damageType,
      description,
    },
  };
}

export function validateSellCarPayload(body) {
  const errors = {};
  const name = cleanText(body?.name, 120);
  const phone = cleanText(body?.phone, 30);
  const email = cleanText(body?.email, 254);
  const vehicle = cleanText(body?.vehicle, 120);
  const licensePlate = cleanText(body?.licensePlate, 20).toUpperCase();
  const yearNum = parseInt(String(body?.year || "").replace(/\D/g, ""), 10);
  const mileageNum = parseInt(
    String(body?.mileage || "").replace(/\D/g, ""),
    10
  );
  const fuel = cleanText(body?.fuel, 40);
  const transmission = cleanText(body?.transmission, 40);
  const expectedPrice = cleanText(body?.expectedPrice, 30);
  const notes = cleanText(body?.notes, 2000);

  const maxYear = new Date().getFullYear() + 1;

  if (vehicle.length < 2) errors.vehicle = "Vul merk en model van uw auto in.";
  if (licensePlate.length < 4) errors.licensePlate = "Vul het kenteken in.";
  if (!Number.isFinite(yearNum) || yearNum < 1950 || yearNum > maxYear) {
    errors.year = `Vul een geldig bouwjaar in (1950–${maxYear}).`;
  }
  if (!Number.isFinite(mileageNum) || mileageNum < 0 || mileageNum > 2000000) {
    errors.mileage = "Vul een geldige kilometerstand in.";
  }
  if (!fuel) errors.fuel = "Kies de brandstofsoort.";
  if (!transmission) errors.transmission = "Kies de transmissie.";
  if (name.length < 2) errors.name = "Vul uw naam in.";
  if (!isValidPhone(phone)) errors.phone = "Vul een geldig telefoonnummer in.";
  if (!isValidEmail(email)) errors.email = "Vul een geldig e-mailadres in.";

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    data: {
      name,
      phone,
      email,
      vehicle,
      licensePlate,
      year: String(yearNum || ""),
      mileage: String(Number.isFinite(mileageNum) ? mileageNum : ""),
      fuel,
      transmission,
      expectedPrice,
      notes,
    },
  };
}

// Simple in-memory sliding-window rate limiter per IP + bucket
const rateBuckets = new Map();

export function checkRateLimit(ip, bucket = "lead", limit = 8, windowMs = 60_000) {
  const key = `${bucket}:${ip || "unknown"}`;
  const now = Date.now();
  const recent = (rateBuckets.get(key) || []).filter((ts) => now - ts < windowMs);
  if (recent.length >= limit) {
    rateBuckets.set(key, recent);
    return { allowed: false, remaining: 0 };
  }
  recent.push(now);
  rateBuckets.set(key, recent);
  if (rateBuckets.size > 500) {
    for (const [k, v] of rateBuckets.entries()) {
      if (v.every((ts) => now - ts >= windowMs)) rateBuckets.delete(k);
    }
  }
  return { allowed: true, remaining: limit - recent.length };
}
