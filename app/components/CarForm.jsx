"use client";
import { BRANDS, FUEL_TYPES, TRANSMISSIONS } from "../constants/carOptions";
import ImageManager from "./admin/ImageManager";

const input =
  "w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 py-3 text-base text-white placeholder-zinc-500 outline-none transition focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/30";

function Field({ label, hint, children, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1 block text-sm font-medium text-zinc-300">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-zinc-500">{hint}</span>}
    </label>
  );
}

function Section({ title, children }) {
  return (
    <section className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4 sm:p-5">
      <h3 className="mb-3 font-semibold text-yellow-400">{title}</h3>
      {children}
    </section>
  );
}

const digitsOnly = (v) => v.replace(/[^\d]/g, "");

export default function CarForm({ form, setForm, onSubmit, onCancel, editMode, saving, dirty }) {
  const set = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));
  const setImages = (updater) =>
    setForm((prev) => ({
      ...prev,
      images: typeof updater === "function" ? updater(prev.images || []) : updater,
    }));

  const suggestedTitle = [form.brand, form.model, form.year].filter(Boolean).join(" ");
  const currentYear = new Date().getFullYear();

  return (
    <form id="car-form" onSubmit={onSubmit} className="flex h-full min-h-0 flex-col">
      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 pb-6 pt-4 sm:px-6">
        <Section title="Foto's">
          <ImageManager images={form.images || []} setImages={setImages} />
        </Section>

        <Section title="Basisgegevens">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Merk">
              <select value={form.brand} onChange={(e) => set("brand", e.target.value)} className={input}>
                <option value="">Selecteer merk</option>
                {BRANDS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
                {form.brand && !BRANDS.includes(form.brand) && <option value={form.brand}>{form.brand}</option>}
              </select>
            </Field>
            <Field label="Model">
              <input
                value={form.model}
                onChange={(e) => set("model", e.target.value)}
                placeholder="bijv. Golf 7"
                className={input}
              />
            </Field>
            <Field
              label="Titel"
              className="sm:col-span-2"
              hint={
                !form.title && suggestedTitle
                  ? `Leeg laten gebruikt automatisch: ${suggestedTitle}`
                  : "Wordt getoond op de website."
              }
            >
              <div className="flex gap-2">
                <input
                  value={form.title}
                  onChange={(e) => set("title", e.target.value)}
                  placeholder={suggestedTitle || "bijv. Volkswagen Golf 1.6 TDI"}
                  className={input}
                />
                {suggestedTitle && suggestedTitle !== form.title && (
                  <button
                    type="button"
                    onClick={() => set("title", suggestedTitle)}
                    className="shrink-0 rounded-lg border border-zinc-700 px-3 text-sm text-yellow-300 active:scale-95"
                  >
                    Automatisch
                  </button>
                )}
              </div>
            </Field>
            <Field label="Prijs (€)">
              <input
                inputMode="numeric"
                value={form.price}
                onChange={(e) => set("price", digitsOnly(e.target.value))}
                placeholder="bijv. 8950"
                className={input}
              />
            </Field>
            <Field label="Bouwjaar">
              <select value={form.year} onChange={(e) => set("year", e.target.value)} className={input}>
                <option value="">Selecteer bouwjaar</option>
                {Array.from({ length: 50 }, (_, i) => currentYear + 1 - i).map((y) => (
                  <option key={y} value={String(y)}>
                    {y}
                  </option>
                ))}
              </select>
            </Field>
          </div>
        </Section>

        <Section title="Specificaties">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Kilometerstand">
              <input
                inputMode="numeric"
                value={form.kilometer}
                onChange={(e) => set("kilometer", digitsOnly(e.target.value))}
                placeholder="bijv. 142000"
                className={input}
              />
            </Field>
            <Field label="Brandstof">
              <select value={form.fuel} onChange={(e) => set("fuel", e.target.value)} className={input}>
                <option value="">Selecteer brandstof</option>
                {FUEL_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Transmissie">
              <select
                value={form.transmission}
                onChange={(e) => set("transmission", e.target.value)}
                className={input}
              >
                <option value="">Selecteer transmissie</option>
                {TRANSMISSIONS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Vermogen (PK)">
              <input
                inputMode="numeric"
                value={form.horsepower}
                onChange={(e) => set("horsepower", digitsOnly(e.target.value))}
                placeholder="bijv. 105"
                className={input}
              />
            </Field>
            <Field label="Kleur">
              <input value={form.color} onChange={(e) => set("color", e.target.value)} className={input} />
            </Field>
            <Field label="Aantal deuren">
              <input
                inputMode="numeric"
                value={form.doors}
                onChange={(e) => set("doors", digitsOnly(e.target.value))}
                className={input}
              />
            </Field>
            <Field label="VIN (chassisnummer)" className="sm:col-span-2">
              <input
                value={form.vin}
                onChange={(e) => set("vin", e.target.value.toUpperCase())}
                autoCapitalize="characters"
                className={input}
              />
            </Field>
          </div>
        </Section>

        <Section title="Omschrijving">
          <div className="grid gap-3">
            <Field label="Extra opties" hint="bijv. Airco, Cruise control, Navigatie">
              <input value={form.options} onChange={(e) => set("options", e.target.value)} className={input} />
            </Field>
            <Field label="Beschrijving">
              <textarea
                value={form.description}
                onChange={(e) => set("description", e.target.value)}
                rows={5}
                className={`${input} resize-y`}
              />
            </Field>
          </div>
        </Section>
      </div>

      <div className="flex items-center gap-3 border-t border-zinc-800 bg-zinc-950/95 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur sm:px-6">
        {dirty && <span className="hidden text-xs text-yellow-300 sm:block">Niet-opgeslagen wijzigingen</span>}
        <div className="ml-auto flex w-full gap-2 sm:w-auto">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-lg border border-zinc-600 px-5 py-3 font-medium text-zinc-200 active:scale-95 sm:flex-none"
          >
            Annuleren
          </button>
          <button
            type="submit"
            disabled={saving}
            className="flex-[2] rounded-lg bg-yellow-400 px-6 py-3 font-bold text-black transition hover:bg-yellow-300 active:scale-95 disabled:opacity-60 sm:flex-none"
          >
            {saving ? "Opslaan..." : editMode ? "Wijzigingen opslaan" : "Auto toevoegen"}
          </button>
        </div>
      </div>
    </form>
  );
}
