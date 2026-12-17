"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Car } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { formatKilometer, formatPrice } from "../lib/carHelpers";
import { buildWhatsAppUrl } from "../lib/businessInfo";

export default function VehicleCard({ car }) {
  const images = Array.isArray(car.images) ? car.images : [];
  const [index, setIndex] = useState(0);
  const [imgError, setImgError] = useState(false);

  const hasImage = images.length > 0 && !imgError;

  const prev = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setImgError(false);
    setIndex((i) => (i - 1 + images.length) % images.length);
  };

  const next = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setImgError(false);
    setIndex((i) => (i + 1) % images.length);
  };

  const specsLine = [
    car.year,
    formatKilometer(car.kilometer),
    car.fuel,
    car.transmission,
  ].filter(Boolean);

  const whatsappUrl = buildWhatsAppUrl(
    `Hallo Albazar Autoservice, ik heb interesse in de ${car.title}${
      car.price ? ` (${formatPrice(car.price)})` : ""
    }. Is deze auto nog beschikbaar?`
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
      {/* 4:3 Image Lead */}
      <Link
        href={`/autos/${encodeURIComponent(car.id)}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-[#14161a]"
      >
        {hasImage ? (
          <img
            src={images[index]}
            alt={`${car.title} — foto ${index + 1}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#14161a] to-[#0b0c0e] text-neutral-400">
            <Car className="h-10 w-10 text-neutral-500" aria-hidden="true" />
            <span className="text-xs font-medium">{car.title}</span>
          </div>
        )}

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label={`Vorige foto van ${car.title}`}
              className="absolute left-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/80"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={`Volgende foto van ${car.title}`}
              className="absolute right-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/80"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <span className="pointer-events-none absolute bottom-2.5 right-2.5 rounded bg-black/65 px-2 py-0.5 text-xs font-medium text-white tabular-nums">
              {index + 1} / {images.length}
            </span>
          </>
        )}
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-3">
          {car.brand ? (
            <span className="text-xs font-medium text-[#525866]">
              {car.brand}
            </span>
          ) : (
            <span className="text-xs font-medium text-[#525866]">Occasion</span>
          )}
          <span className="font-display text-lg font-bold text-[#111317] tabular-nums">
            {formatPrice(car.price)}
          </span>
        </div>

        <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-[#111317]">
          <Link
            href={`/autos/${encodeURIComponent(car.id)}`}
            className="transition-colors hover:text-[#b91c1c]"
          >
            {car.title}
          </Link>
        </h3>

        {specsLine.length > 0 && (
          <p className="mt-2 text-xs text-[#525866] tabular-nums">
            {specsLine.join(" · ")}
          </p>
        )}

        {car.description && (
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#525866]">
            {car.description}
          </p>
        )}

        <div className="mt-auto grid grid-cols-2 gap-2.5 pt-5">
          <Link
            href={`/autos/${encodeURIComponent(car.id)}`}
            className="inline-flex min-h-[42px] items-center justify-center whitespace-nowrap rounded-md border border-neutral-300 px-3 py-2 text-sm font-semibold text-[#111317] transition-colors hover:border-neutral-400 hover:bg-neutral-50"
          >
            Bekijk auto
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 whitespace-nowrap rounded-md bg-[#0b0c0e] px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1e2128]"
          >
            <FaWhatsapp className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
