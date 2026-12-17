"use client";

import { useState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";

const INITIAL = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
  website: "",
};

export default function ContactForm({ defaultSubject = "" }) {
  const [form, setForm] = useState({ ...INITIAL, subject: defaultSubject });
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
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      localErrors.email = "Vul een geldig e-mailadres in.";
    }
    if (form.message.trim().length < 5) {
      localErrors.message = "Vul een kort bericht in (minimaal 5 tekens).";
    }
    if (Object.keys(localErrors).length > 0) {
      setErrors(localErrors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) {
        if (json.errors) setErrors(json.errors);
        setServerError(
          json.error || "Verzenden is niet gelukt. Probeer het opnieuw."
        );
        return;
      }

      setSubmitted({
        referenceId: json.referenceId,
        name: form.name.trim(),
      });
      setForm({ ...INITIAL, subject: defaultSubject });
    } catch {
      setServerError(
        "Er ging iets mis bij het verzenden. Neem gerust telefonisch of via WhatsApp contact op."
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
            <h3 className="font-display text-xl font-semibold text-[#111317]">
              Bedankt {submitted.name}, uw bericht is ontvangen
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#525866]">
              Wij nemen zo spoedig mogelijk contact met u op tijdens onze
              openingstijden (Ma – Zo: 10:00 – 18:00).
            </p>
            {submitted.referenceId && (
              <p className="mt-3 text-xs font-medium text-[#525866] tabular-nums">
                Referentienummer: {submitted.referenceId}
              </p>
            )}
            <button
              type="button"
              onClick={() => setSubmitted(null)}
              className="mt-5 inline-flex min-h-[42px] items-center rounded-md border border-neutral-300 bg-white px-4 py-2 text-sm font-semibold text-[#111317] hover:bg-neutral-50"
            >
              Nog een bericht sturen
            </button>
          </div>
        </div>
      </div>
    );
  }

  const inputBase =
    "mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-[#111317] placeholder:text-neutral-400 outline-none transition-colors focus:border-[#0b0c0e] focus:ring-2 focus:ring-[#0b0c0e]/10";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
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
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-[#111317]"
          >
            Naam *
          </label>
          <input
            id="contact-name"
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
          {errors.name && (
            <p className="mt-1 text-xs font-medium text-[#b91c1c]">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-medium text-[#111317]"
          >
            Telefoonnummer
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="Bijv. 06 12345678"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            className={inputBase}
          />
          {errors.phone && (
            <p className="mt-1 text-xs font-medium text-[#b91c1c]">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-[#111317]"
          >
            E-mailadres *
          </label>
          <input
            id="contact-email"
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
          {errors.email && (
            <p className="mt-1 text-xs font-medium text-[#b91c1c]">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-sm font-medium text-[#111317]"
          >
            Onderwerp
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            placeholder="Bijv. Onderhoud, Occasion of Export"
            value={form.subject}
            onChange={(e) => update("subject", e.target.value)}
            className={inputBase}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-[#111317]"
        >
          Bericht *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          placeholder="Waarmee kunnen wij u helpen?"
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          className={inputBase}
        />
        {errors.message && (
          <p className="mt-1 text-xs font-medium text-[#b91c1c]">
            {errors.message}
          </p>
        )}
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

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-[46px] w-full items-center justify-center rounded-md bg-[#b91c1c] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#991b1b] disabled:opacity-60 sm:w-auto"
      >
        {submitting ? "Bericht versturen..." : "Bericht versturen"}
      </button>
    </form>
  );
}
