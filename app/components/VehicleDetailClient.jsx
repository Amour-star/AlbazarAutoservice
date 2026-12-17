"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Calculator,
  Calendar,
  Car,
  ChevronLeft,
  ChevronRight,
  Expand,
  MapPin,
  Phone,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import ImageViewer from "./ImageViewer";
import FinancingCalculator from "./FinancingCalculator";
import {
  formatKilometer,
  formatPrice,
  parseNumeric,
} from "../lib/carHelpers";
import {
  FINANCING_MODES,
  calculateFinancing,
  formatEuro,
  getDefaultDownPayment,
} from "../lib/financingCalculator";
import { BUSINESS, buildWhatsAppUrl } from "../lib/businessInfo";

export default function VehicleDetailClient({ car }) {
  const images = Array.isArray(car.images) ? car.images : [];
  const [current, setCurrent] = useState(0);
  const [viewerOpen, setViewerOpen] = useState(false);

  const go = (next) => {
    if (!images.length) return;
    setCurrent((next + images.length) % images.length);
  };

  const specs = [
    ["Merk", car.brand],
    ["Model", car.model],
    ["Bouwjaar", car.year],
    ["Kilometerstand", formatKilometer(car.kilometer)],
    ["Brandstof", car.fuel],
    ["Transmissie", car.transmission],
    ["Kleur", car.color],
    ["Aantal deuren", car.doors],
    ["Vermogen", car.horsepower ? `${car.horsepower} pk` : ""],
    ["Chassisnummer (VIN)", car.vin],
  ].filter(([, value]) => Boolean(value));

  const numericPrice = parseNumeric(car.price);
  const startingEstimate =
    numericPrice > 0
      ? calculateFinancing({
          vehiclePrice: numericPrice,
          downPayment: getDefaultDownPayment(numericPrice),
          termMonths: 60,
          mode: FINANCING_MODES.LOAN,
        })
      : null;

  const whatsappUrl = buildWhatsAppUrl(
    `Hallo Albazar Autoservice, ik ben geïnteresseerd in de ${car.title} (${formatPrice(
      car.price
    )}). Kunnen wij een bezichtiging plannen?`
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-start">
      {/* Left: Photo Gallery + Description + Specs */}
      <div className="space-y-8">
        <div className="overflow-hidden rounded-xl border border-neutral-200 bg-[#0b0c0e]">
          <div className="relative aspect-[16/10] w-full bg-[#0b0c0e]">
            {images.length > 0 ? (
              <>
                <img
                  src={images[current]}
                  alt={`${car.title} — foto ${current + 1}`}
                  referrerPolicy="no-referrer"
                  onClick={() => setViewerOpen(true)}
                  className="h-full w-full cursor-zoom-in object-contain"
                />
                <button
                  type="button"
                  onClick={() => setViewerOpen(true)}
                  aria-label="Open fotogalerij op volledig scherm"
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md bg-black/70 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm hover:bg-black/85 tabular-nums"
                >
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  {current + 1} / {images.length}
                </button>
              </>
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-neutral-400">
                <Car className="h-12 w-12" aria-hidden="true" />
                <span className="text-sm">Foto&apos;s op aanvraag beschikbaar</span>
              </div>
            )}

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(current - 1)}
                  aria-label="Vorige foto"
                  className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/85"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(current + 1)}
                  aria-label="Volgende foto"
                  className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/85"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto border-t border-white/10 bg-[#14161a] p-3">
              {images.map((src, i) => (
                <button
                  key={`${src}-${i}`}
                  type="button"
                  onClick={() => setCurrent(i)}
                  aria-label={`Bekijk foto ${i + 1}`}
                  className={`h-16 w-24 shrink-0 overflow-hidden rounded border-2 transition-opacity ${
                    i === current
                      ? "border-[#b91c1c] opacity-100"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img
                    src={src}
                    alt=""
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Description & Options */}
        <div className="space-y-6">
          <div>
            <h2 className="font-display text-xl font-bold text-[#111317]">
              Omschrijving
            </h2>
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[#525866]">
              {car.description ||
                "Neem gerust contact op met Albazar Autoservice voor uitgebreide informatie of een proefrit in Breda."}
            </p>
          </div>

          {car.options && (
            <div className="border-t border-neutral-200 pt-6">
              <h2 className="font-display text-xl font-bold text-[#111317]">
                Opties &amp; uitrusting
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#525866]">
                {car.options}
              </p>
            </div>
          )}

          {specs.length > 0 && (
            <div className="border-t border-neutral-200 pt-6">
              <h2 className="font-display text-xl font-bold text-[#111317]">
                Specificaties
              </h2>
              <dl className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {specs.map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-baseline justify-between gap-4 border-b border-neutral-100 py-2 text-sm"
                  >
                    <dt className="text-[#525866]">{label}</dt>
                    <dd className="text-right font-semibold text-[#111317] tabular-nums">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>

        {/* Interactive Loan & Financial Lease Calculator */}
        <FinancingCalculator
          vehiclePrice={numericPrice}
          vehicleTitle={car.title}
        />
      </div>

      {/* Right: Contiguous Purchase / Inquiry Module (Sticky on Desktop) */}
      <aside className="rounded-xl border border-neutral-200 bg-[#f4f5f7] p-6 lg:sticky lg:top-24">
        {car.brand && (
          <p className="text-xs font-medium text-[#525866]">{car.brand}</p>
        )}
        <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#111317] sm:text-3xl">
          {car.title}
        </h1>
        <p className="mt-3 font-display text-3xl font-bold text-[#111317] tabular-nums">
          {formatPrice(car.price)}
        </p>

        <a
          href="#financiering"
          className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#b91c1c] hover:underline tabular-nums"
        >
          <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
          {startingEstimate
            ? `Of vanaf ca. ${formatEuro(startingEstimate.monthlyPayment)} p/m · Bereken financiering`
            : "Bereken financiering of lease"}
        </a>

        <p className="mt-2 text-xs text-[#525866] tabular-nums">
          {[car.year, formatKilometer(car.kilometer), car.fuel, car.transmission]
            .filter(Boolean)
            .join(" · ")}
        </p>

        <div className="mt-6 space-y-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#0b0c0e] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1e2128]"
          >
            <FaWhatsapp className="h-5 w-5 text-[#25D366]" aria-hidden="true" />
            Vraag via WhatsApp
          </a>

          <Link
            href={`/afspraak?dienst=${encodeURIComponent(
              "Bezichtiging / Proefrit occasion"
            )}&auto=${encodeURIComponent(car.title)}`}
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#b91c1c] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#991b1b]"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            Plan bezichtiging of proefrit
          </Link>
        </div>

        <div className="mt-6 border-t border-neutral-200 pt-5">
          <p className="text-xs font-semibold text-[#111317]">Direct bellen</p>
          <div className="mt-2 flex flex-col gap-2 tabular-nums">
            {BUSINESS.phones.map((phone) => (
              <a
                key={phone.tel}
                href={`tel:${phone.tel}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#111317] hover:text-[#b91c1c]"
              >
                <Phone className="h-4 w-4 text-neutral-500" aria-hidden="true" />
                {phone.display}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-5 border-t border-neutral-200 pt-5 text-xs text-[#525866]">
          <p className="flex items-center gap-1.5 font-medium text-[#111317]">
            <MapPin className="h-3.5 w-3.5 text-[#b91c1c]" aria-hidden="true" />
            {BUSINESS.address.full}
          </p>
          <p className="mt-1 tabular-nums">{BUSINESS.openingHoursDisplay}</p>
        </div>
      </aside>

      {viewerOpen && images.length > 0 && (
        <ImageViewer
          images={images}
          startIndex={current}
          title={car.title}
          onClose={() => setViewerOpen(false)}
        />
      )}
    </div>
  );
}
