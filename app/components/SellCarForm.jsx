"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import PhotoUploadField from "./PhotoUploadField";
import { FUEL_TYPES, TRANSMISSIONS } from "../constants/carOptions";
import { BUSINESS } from "../lib/businessInfo";

export default function SellCarForm() {
  const [form, setForm] = useState({
    vehicle: "",
    licensePlate: "",
    year: "",
    mileage: "",
    fuel: "",
    transmission: "",
    expectedPrice: "",
    notes: "",
    name: "",
    phone: "",
    email: "",
    website: "",
  });
  const [photos, setPhotos] = useState([]);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(null);

  const currentYear = new Date().getFullYear();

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
    const yearNum = parseInt(form.year, 10);
    const kmNum = parseInt(form.mileage.replace(/\D/g, ""), 10);

    if (form.vehicle.trim().length < 2)
      localErrors.vehicle = "Vul merk en model in.";
    if (form.licensePlate.trim().length < 4)
      localErrors.licensePlate = "Vul het kenteken in.";
    if (!Number.isFinite(yearNum) || yearNum < 1950 || yearNum > currentYear + 1)
      localErrors.year = `Vul een geldig bouwjaar in (1950–${currentYear + 1}).`;
    if (!Number.isFinite(kmNum) || kmNum < 0)
      localErrors.mileage = "Vul de kilometerstand in.";
    if (!form.fuel) localErrors.fuel = "Kies de brandstofsoort.";
    if (!form.transmission) localErrors.transmission = "Kies de transmissie.";
    if (form.name.trim().length < 2) localErrors.name = "Vul uw naam in.";
    if (form.phone.replace(/\D/g, "").length < 8)
      localErrors.phone = "Vul een geldig telefoonnummer in.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
      localErrors.email = "Vul een geldig e-mailadres in.";

    if (Object.keys(localErrors).length > 0) {
      setErrors(localErrors);
      return;
    }

    setSubmitting(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      photos.forEach((file) => fd.append("photos", file));

      const res = await fetch("/api/sell-car", {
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
        vehicle: form.vehicle.trim(),
        licensePlate: form.licensePlate.trim().toUpperCase(),
        name: form.name.trim(),
      });
      setPhotos([]);
    } catch {
      setServerError(
        "Verzenden is mislukt. Neem gerust contact op via " +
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
              Uw auto is aangemeld voor beoordeling
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#525866]">
              Bedankt {submitted.name}. Onze inkoper bekijkt de gegevens van uw{" "}
              <span className="font-semibold text-[#111317]">
                {submitted.vehicle} ({submitted.licensePlate})
              </span>{" "}
              en neemt persoonlijk contact met u op voor een vrijblijvend
              voorstel.
            </p>
            <p className="mt-3 text-xs font-medium text-[#525866] tabular-nums">
              Referentienummer: {submitted.referenceId}
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(null);
                setForm({
                  vehicle: "",
                  licensePlate: "",
                  year: "",
                  mileage: "",
                  fuel: "",
                  transmission: "",
                  expectedPrice: "",
                  notes: "",
                  name: "",
                  phone: "",
                  email: "",
                  website: "",
                });
              }}
              className="mt-5 inline-flex min-h-[42px] items-center rounded-md border border-neutral-300 bg-white px-4 py-2 text-sm font-semibold text-[#111317] hover:bg-neutral-50"
            >
              Nog een auto aanmelden
            </button>
          </div>
        </div>
      </div>
    );
  }

  const inputBase =
    "mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-[#111317] placeholder:text-neutral-400 outline-none transition-colors focus:border-[#0b0c0e] focus:ring-2 focus:ring-[#0b0c0e]/10";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="sell-website">Website</label>
        <input
          id="sell-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => update("website", e.target.value)}
        />
      </div>

      {/* Vehicle Info */}
      <fieldset className="space-y-4">
        <legend className="font-display text-base font-semibold text-[#111317]">
          1. Voertuiggegevens
        </legend>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="sell-vehicle" className="block text-sm font-medium text-[#111317]">
              Merk &amp; model *
            </label>
            <input
              id="sell-vehicle"
              name="vehicle"
              type="text"
              required
              placeholder="Bijv. Audi A3 Sportback 1.4 TFSI"
              value={form.vehicle}
              onChange={(e) => update("vehicle", e.target.value)}
              aria-invalid={Boolean(errors.vehicle)}
              className={inputBase}
            />
            {errors.vehicle && <p className="mt-1 text-xs font-medium text-[#b91c1c]">{errors.vehicle}</p>}
          </div>

          <div>
            <label htmlFor="sell-plate" className="block text-sm font-medium text-[#111317]">
              Kenteken *
            </label>
            <input
              id="sell-plate"
              name="licensePlate"
              type="text"
              required
              placeholder="Bijv. GH-456-K"
              value={form.licensePlate}
              onChange={(e) => update("licensePlate", e.target.value.toUpperCase())}
              aria-invalid={Boolean(errors.licensePlate)}
              className={`${inputBase} uppercase`}
            />
            {errors.licensePlate && (
              <p className="mt-1 text-xs font-medium text-[#b91c1c]">
                {errors.licensePlate}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="sell-year" className="block text-sm font-medium text-[#111317]">
              Bouwjaar *
            </label>
            <input
              id="sell-year"
              name="year"
              type="number"
              inputMode="numeric"
              min={1950}
              max={currentYear + 1}
              required
              placeholder="Bijv. 2018"
              value={form.year}
              onChange={(e) => update("year", e.target.value)}
              aria-invalid={Boolean(errors.year)}
              className={inputBase}
            />
            {errors.year && <p className="mt-1 text-xs font-medium text-[#b91c1c]">{errors.year}</p>}
          </div>

          <div>
            <label htmlFor="sell-mileage" className="block text-sm font-medium text-[#111317]">
              Kilometerstand *
            </label>
            <input
              id="sell-mileage"
              name="mileage"
              type="text"
              inputMode="numeric"
              required
              placeholder="Bijv. 124500"
              value={form.mileage}
              onChange={(e) =>
                update("mileage", e.target.value.replace(/[^\d]/g, ""))
              }
              aria-invalid={Boolean(errors.mileage)}
              className={inputBase}
            />
            {errors.mileage && <p className="mt-1 text-xs font-medium text-[#b91c1c]">{errors.mileage}</p>}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="sell-fuel" className="block text-sm font-medium text-[#111317]">
              Brandstof *
            </label>
            <select
              id="sell-fuel"
              name="fuel"
              required
              value={form.fuel}
              onChange={(e) => update("fuel", e.target.value)}
              aria-invalid={Boolean(errors.fuel)}
              className={inputBase}
            >
              <option value="">Kies brandstof</option>
              {FUEL_TYPES.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
            {errors.fuel && <p className="mt-1 text-xs font-medium text-[#b91c1c]">{errors.fuel}</p>}
          </div>

          <div>
            <label htmlFor="sell-transmission" className="block text-sm font-medium text-[#111317]">
              Transmissie *
            </label>
            <select
              id="sell-transmission"
              name="transmission"
              required
              value={form.transmission}
              onChange={(e) => update("transmission", e.target.value)}
              aria-invalid={Boolean(errors.transmission)}
              className={inputBase}
            >
              <option value="">Kies transmissie</option>
              {TRANSMISSIONS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            {errors.transmission && (
              <p className="mt-1 text-xs font-medium text-[#b91c1c]">
                {errors.transmission}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="sell-price" className="block text-sm font-medium text-[#111317]">
              Richtprijs € (optioneel)
            </label>
            <input
              id="sell-price"
              name="expectedPrice"
              type="text"
              inputMode="numeric"
              placeholder="Bijv. 12500"
              value={form.expectedPrice}
              onChange={(e) =>
                update("expectedPrice", e.target.value.replace(/[^\d]/g, ""))
              }
              className={inputBase}
            />
          </div>
        </div>

        <div>
          <label htmlFor="sell-notes" className="block text-sm font-medium text-[#111317]">
            Staat, opties of eventuele schade (optioneel)
          </label>
          <textarea
            id="sell-notes"
            name="notes"
            rows={3}
            placeholder="Bijv. onderhoudsboekje aanwezig, geldige APK, eventuele schades of bijzonderheden."
            value={form.notes}
            onChange={(e) => update("notes", e.target.value)}
            className={inputBase}
          />
        </div>
      </fieldset>

      {/* Photos */}
      <div className="border-t border-neutral-200 pt-6">
        <PhotoUploadField
          id="sell-photos"
          label="2. Foto's van uw auto"
          hint="Optioneel maar aanbevolen: buitenkant, interieur en eventuele aandachtspunten (max. 8 foto's)."
          required={false}
          files={photos}
          onChange={(next) => {
            setPhotos(next);
            if (errors.photos) setErrors((prev) => ({ ...prev, photos: undefined }));
          }}
          error={errors.photos}
        />
      </div>

      {/* Contact Info */}
      <fieldset className="space-y-4 border-t border-neutral-200 pt-6">
        <legend className="font-display text-base font-semibold text-[#111317]">
          3. Uw contactgegevens
        </legend>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="sell-name" className="block text-sm font-medium text-[#111317]">
              Naam *
            </label>
            <input
              id="sell-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Uw naam"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              aria-invalid={Boolean(errors.name)}
              className={inputBase}
            />
            {errors.name && <p className="mt-1 text-xs font-medium text-[#b91c1c]">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="sell-phone" className="block text-sm font-medium text-[#111317]">
              Telefoonnummer *
            </label>
            <input
              id="sell-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder="06 12345678"
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              className={inputBase}
            />
            {errors.phone && <p className="mt-1 text-xs font-medium text-[#b91c1c]">{errors.phone}</p>}
          </div>

          <div>
            <label htmlFor="sell-email" className="block text-sm font-medium text-[#111317]">
              E-mailadres *
            </label>
            <input
              id="sell-email"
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
        </div>
      </fieldset>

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
        {submitting ? "Aanvraag verzenden..." : "Vrijblijvend bod aanvragen"}
      </button>
    </form>
  );
}
