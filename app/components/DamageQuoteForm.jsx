"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import PhotoUploadField from "./PhotoUploadField";
import { BUSINESS } from "../lib/businessInfo";

const DAMAGE_TYPES = [
  "Krassen / Lakschade",
  "Parkeerdeuk / Uitdeuken zonder spuiten",
  "Bumperschade / Spotrepair",
  "Aanrijdings- of plaatschade",
  "Verzekeringsschade",
  "Volledig of deelspuitwerk",
  "Overige carrosserieschade",
];

export default function DamageQuoteForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    vehicle: "",
    licensePlate: "",
    damageType: "",
    description: "",
    website: "",
  });
  const [photos, setPhotos] = useState([]);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(null);

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setServerError("");

    const localErrors = {};
    if (form.name.trim().length < 2) localErrors.name = "Vul uw naam in.";
    if (form.phone.replace(/\D/g, "").length < 8)
      localErrors.phone = "Vul een geldig telefoonnummer in.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
      localErrors.email = "Vul een geldig e-mailadres in.";
    if (form.vehicle.trim().length < 2)
      localErrors.vehicle = "Vul merk en model van uw auto in.";
    if (!form.damageType) localErrors.damageType = "Selecteer het type schade.";
    if (form.description.trim().length < 10)
      localErrors.description =
        "Omschrijf de schade kort (minimaal 10 tekens).";
    if (photos.length === 0)
      localErrors.photos = "Voeg minimaal één duidelijke foto van de schade toe.";

    if (Object.keys(localErrors).length > 0) {
      setErrors(localErrors);
      return;
    }

    setSubmitting(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      photos.forEach((file) => fd.append("photos", file));

      const res = await fetch("/api/damage-quote", {
        method: "POST",
        body: fd,
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) {
        if (json.errors) setErrors(json.errors);
        setServerError(
          json.error || "Aanvraag kon niet worden verzonden. Probeer opnieuw."
        );
        return;
      }

      setSubmitted({
        referenceId: json.referenceId,
        photoCount: json.photoCount || photos.length,
        name: form.name.trim(),
      });
      setPhotos([]);
    } catch {
      setServerError(
        "Verzenden is mislukt. Stuur uw foto's gerust via WhatsApp naar " +
          BUSINESS.primaryPhoneDisplay
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-xl border border-neutral-200 bg-[#f4f5f7] p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700"
            aria-hidden="true"
          />
          <div>
            <h2 className="font-display text-xl font-bold text-[#111317]">
              Uw schade offerte-aanvraag is verzonden
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#525866]">
              Bedankt {submitted.name}. Wij hebben uw aanvraag inclusief{" "}
              {submitted.photoCount}{" "}
              {submitted.photoCount === 1 ? "foto" : "foto's"} ontvangen. Onze
              schadeherstellers bekijken de foto&apos;s en nemen spoedig contact met u
              op met een vrijblijvende prijsindicatie.
            </p>
            <p className="mt-3 text-xs font-medium text-[#525866] tabular-nums">
              Referentienummer: {submitted.referenceId}
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(null);
                setForm({
                  name: "",
                  phone: "",
                  email: "",
                  vehicle: "",
                  licensePlate: "",
                  damageType: "",
                  description: "",
                  website: "",
                });
              }}
              className="mt-5 inline-flex min-h-[42px] items-center rounded-md border border-neutral-300 bg-white px-4 py-2 text-sm font-semibold text-[#111317] hover:bg-neutral-50"
            >
              Nieuwe offerte aanvragen
            </button>
          </div>
        </div>
      </div>
    );
  }

  const inputBase =
    "mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-[#111317] placeholder:text-neutral-400 outline-none transition-colors focus:border-[#0b0c0e] focus:ring-2 focus:ring-[#0b0c0e]/10";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="dmg-website">Website</label>
        <input
          id="dmg-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => update("website", e.target.value)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="dmg-name" className="block text-sm font-medium text-[#111317]">
            Naam *
          </label>
          <input
            id="dmg-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Uw voor- en achternaam"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            className={inputBase}
          />
          {errors.name && <p className="mt-1 text-xs font-medium text-[#b91c1c]">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="dmg-phone" className="block text-sm font-medium text-[#111317]">
            Telefoonnummer *
          </label>
          <input
            id="dmg-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="Bijv. 06 12345678"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            className={inputBase}
          />
          {errors.phone && <p className="mt-1 text-xs font-medium text-[#b91c1c]">{errors.phone}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="dmg-email" className="block text-sm font-medium text-[#111317]">
          E-mailadres *
        </label>
        <input
          id="dmg-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="naam@voorbeeld.nl"
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          aria-invalid={Boolean(errors.email)}
          className={inputBase}
        />
        {errors.email && <p className="mt-1 text-xs font-medium text-[#b91c1c]">{errors.email}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="dmg-vehicle" className="block text-sm font-medium text-[#111317]">
            Merk &amp; model *
          </label>
          <input
            id="dmg-vehicle"
            name="vehicle"
            type="text"
            required
            placeholder="Bijv. BMW 3 Serie (2019)"
            value={form.vehicle}
            onChange={(e) => update("vehicle", e.target.value)}
            aria-invalid={Boolean(errors.vehicle)}
            className={inputBase}
          />
          {errors.vehicle && <p className="mt-1 text-xs font-medium text-[#b91c1c]">{errors.vehicle}</p>}
        </div>

        <div>
          <label htmlFor="dmg-plate" className="block text-sm font-medium text-[#111317]">
            Kenteken (optioneel)
          </label>
          <input
            id="dmg-plate"
            name="licensePlate"
            type="text"
            placeholder="Bijv. AB-123-C"
            value={form.licensePlate}
            onChange={(e) => update("licensePlate", e.target.value.toUpperCase())}
            className={`${inputBase} uppercase`}
          />
        </div>
      </div>

      <div>
        <label htmlFor="dmg-type" className="block text-sm font-medium text-[#111317]">
          Type schade *
        </label>
        <select
          id="dmg-type"
          name="damageType"
          required
          value={form.damageType}
          onChange={(e) => update("damageType", e.target.value)}
          aria-invalid={Boolean(errors.damageType)}
          className={inputBase}
        >
          <option value="">Kies het type schade</option>
          {DAMAGE_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        {errors.damageType && (
          <p className="mt-1 text-xs font-medium text-[#b91c1c]">
            {errors.damageType}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="dmg-description" className="block text-sm font-medium text-[#111317]">
          Omschrijving van de schade *
        </label>
        <textarea
          id="dmg-description"
          name="description"
          rows={4}
          required
          placeholder="Geef aan welk paneel of onderdeel beschadigd is en of de schade via uw verzekering loopt."
          value={form.description}
          onChange={(e) => update("description", e.target.value)}
          aria-invalid={Boolean(errors.description)}
          className={inputBase}
        />
        {errors.description && (
          <p className="mt-1 text-xs font-medium text-[#b91c1c]">
            {errors.description}
          </p>
        )}
      </div>

      <PhotoUploadField
        id="dmg-photos"
        label="Foto's van de schade"
        hint="Voeg bij voorkeur één overzichtsfoto en enkele close-ups toe (JPG, PNG of WEBP, max. 8 foto's)."
        required
        files={photos}
        onChange={(next) => {
          setPhotos(next);
          if (errors.photos) setErrors((prev) => ({ ...prev, photos: undefined }));
        }}
        error={errors.photos}
      />

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-[#991b1b]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-[48px] w-full items-center justify-center rounded-md bg-[#b91c1c] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#991b1b] disabled:opacity-60 sm:w-auto"
      >
        {submitting
          ? "Foto's uploaden en versturen..."
          : "Gratis schade offerte aanvragen"}
      </button>
    </form>
  );
}
