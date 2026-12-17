"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { BUSINESS } from "../lib/businessInfo";

const SERVICE_OPTIONS = [
  "Onderhoud & Reparatie",
  "Olie verversen / Kleine of grote beurt",
  "Motordiagnose / Storing uitlezen",
  "Bandenservice / Airco-service / Accu",
  "Schadeherstel & Carrosserie",
  "Car Detailing & Styling",
  "Import, Export & Transport",
  "Bezichtiging / Proefrit occasion",
  "Overig",
];

const TIME_SLOTS = [
  "10:00 – 12:00",
  "12:00 – 14:00",
  "14:00 – 16:00",
  "16:00 – 18:00",
];

export default function AppointmentForm({ defaultService = "", defaultVehicle = "" }) {
  const initialService = SERVICE_OPTIONS.includes(defaultService)
    ? defaultService
    : defaultService || "";

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    vehicle: defaultVehicle,
    licensePlate: "",
    service: initialService,
    preferredDate: "",
    preferredTime: "",
    comments: "",
    website: "",
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(null);

  const minDate = new Date().toISOString().split("T")[0];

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
    if (!form.service) localErrors.service = "Kies een gewenste dienst.";
    if (!form.preferredDate)
      localErrors.preferredDate = "Kies een voorkeursdatum.";
    if (!form.preferredTime)
      localErrors.preferredTime = "Kies een voorkeurstijdstip.";

    if (Object.keys(localErrors).length > 0) {
      setErrors(localErrors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) {
        if (json.errors) setErrors(json.errors);
        setServerError(
          json.error || "Aanvraag verzenden mislukt. Probeer het opnieuw."
        );
        return;
      }

      setSubmitted({
        referenceId: json.referenceId,
        name: form.name.trim(),
        service: form.service,
        preferredDate: form.preferredDate,
        preferredTime: form.preferredTime,
      });
    } catch {
      setServerError(
        "Er ging iets mis bij het verzenden. Bel ons gerust op " +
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
              Uw afspraakaanvraag is ontvangen
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#525866]">
              Bedankt {submitted.name}. Let op: uw voorkeurstijdstip staat nog
              niet definitief vast. Een medewerker van Albazar Autoservice neemt
              telefonisch of per e-mail contact met u op om de afspraak
              definitief te bevestigen.
            </p>
            <dl className="mt-4 grid gap-2 border-t border-neutral-200 pt-4 text-xs text-[#111317] sm:grid-cols-3 tabular-nums">
              <div>
                <dt className="text-[#525866]">Referentie</dt>
                <dd className="font-semibold">{submitted.referenceId}</dd>
              </div>
              <div>
                <dt className="text-[#525866]">Dienst</dt>
                <dd className="font-semibold">{submitted.service}</dd>
              </div>
              <div>
                <dt className="text-[#525866]">Voorkeur</dt>
                <dd className="font-semibold">
                  {submitted.preferredDate} · {submitted.preferredTime}
                </dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={() => {
                setSubmitted(null);
                setForm((prev) => ({
                  ...prev,
                  comments: "",
                  preferredDate: "",
                  preferredTime: "",
                }));
              }}
              className="mt-5 inline-flex min-h-[42px] items-center rounded-md border border-neutral-300 bg-white px-4 py-2 text-sm font-semibold text-[#111317] hover:bg-neutral-50"
            >
              Nieuwe aanvraag indienen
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
        <label htmlFor="appt-website">Website</label>
        <input
          id="appt-website"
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
          <label htmlFor="appt-name" className="block text-sm font-medium text-[#111317]">
            Naam *
          </label>
          <input
            id="appt-name"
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
          <label htmlFor="appt-phone" className="block text-sm font-medium text-[#111317]">
            Telefoonnummer *
          </label>
          <input
            id="appt-phone"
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
        <label htmlFor="appt-email" className="block text-sm font-medium text-[#111317]">
          E-mailadres *
        </label>
        <input
          id="appt-email"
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
          <label htmlFor="appt-vehicle" className="block text-sm font-medium text-[#111317]">
            Merk &amp; model *
          </label>
          <input
            id="appt-vehicle"
            name="vehicle"
            type="text"
            required
            placeholder="Bijv. Volkswagen Golf 7"
            value={form.vehicle}
            onChange={(e) => update("vehicle", e.target.value)}
            aria-invalid={Boolean(errors.vehicle)}
            className={inputBase}
          />
          {errors.vehicle && <p className="mt-1 text-xs font-medium text-[#b91c1c]">{errors.vehicle}</p>}
        </div>

        <div>
          <label htmlFor="appt-plate" className="block text-sm font-medium text-[#111317]">
            Kenteken (optioneel)
          </label>
          <input
            id="appt-plate"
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
        <label htmlFor="appt-service" className="block text-sm font-medium text-[#111317]">
          Gewenste dienst *
        </label>
        <select
          id="appt-service"
          name="service"
          required
          value={form.service}
          onChange={(e) => update("service", e.target.value)}
          aria-invalid={Boolean(errors.service)}
          className={inputBase}
        >
          <option value="">Selecteer een dienst</option>
          {SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        {errors.service && <p className="mt-1 text-xs font-medium text-[#b91c1c]">{errors.service}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="appt-date" className="block text-sm font-medium text-[#111317]">
            Voorkeursdatum *
          </label>
          <input
            id="appt-date"
            name="preferredDate"
            type="date"
            min={minDate}
            required
            value={form.preferredDate}
            onChange={(e) => update("preferredDate", e.target.value)}
            aria-invalid={Boolean(errors.preferredDate)}
            className={inputBase}
          />
          {errors.preferredDate && (
            <p className="mt-1 text-xs font-medium text-[#b91c1c]">
              {errors.preferredDate}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="appt-time" className="block text-sm font-medium text-[#111317]">
            Voorkeurstijdstip *
          </label>
          <select
            id="appt-time"
            name="preferredTime"
            required
            value={form.preferredTime}
            onChange={(e) => update("preferredTime", e.target.value)}
            aria-invalid={Boolean(errors.preferredTime)}
            className={inputBase}
          >
            <option value="">Kies een tijdvak (Ma–Zo 10:00–18:00)</option>
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {errors.preferredTime && (
            <p className="mt-1 text-xs font-medium text-[#b91c1c]">
              {errors.preferredTime}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="appt-comments" className="block text-sm font-medium text-[#111317]">
          Aanvullende opmerkingen
        </label>
        <textarea
          id="appt-comments"
          name="comments"
          rows={4}
          placeholder="Omschrijf eventuele klachten, wensen of vragen..."
          value={form.comments}
          onChange={(e) => update("comments", e.target.value)}
          className={inputBase}
        />
      </div>

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-[#991b1b]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="space-y-2.5">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[48px] w-full items-center justify-center rounded-md bg-[#b91c1c] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#991b1b] disabled:opacity-60 sm:w-auto"
        >
          {submitting ? "Aanvraag versturen..." : "Afspraakaanvraag verzenden"}
        </button>
        <p className="text-xs text-[#525866]">
          Na uw aanvraag nemen wij persoonlijk contact op om datum en tijd
          definitief met u te bevestigen.
        </p>
      </div>
    </form>
  );
}
