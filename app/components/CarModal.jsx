"use client";
import { useState } from "react";
import { useSwipeable } from "react-swipeable";
import {
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
  HiOutlineX,
} from "react-icons/hi";

export default function CarModal({ car, onClose }) {
  const images =
    Array.isArray(car.images) && car.images.length > 0
      ? car.images
      : ["/placeholder.jpg"];
  const [current, setCurrent] = useState(0);

  const goTo = (index) => setCurrent((c) => (index + images.length) % images.length);

  const swipeHandlers = useSwipeable({
    onSwipedLeft: () => goTo(current + 1),
    onSwipedRight: () => goTo(current - 1),
    trackMouse: true,
    preventScrollOnSwipe: true,
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center px-4 py-6">
      <div className="relative w-full max-w-5xl max-h-[95vh] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#0c0c0c] to-[#111] shadow-2xl text-white">
        <button
          onClick={onClose}
          aria-label="Sluit venster"
          className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-xl text-white transition hover:bg-white/20"
        >
          <HiOutlineX />
        </button>

        <div className="relative bg-black" {...swipeHandlers}>
          <div className="relative aspect-video w-full overflow-hidden">
            <img
              src={images[current]}
              alt={`${car.title} foto ${current + 1}`}
              className="h-full w-full object-contain bg-black/80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          </div>

          {images.length > 1 && (
            <>
              <button
                onClick={() => goTo(current - 1)}
                aria-label="Vorige foto"
                className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/15 backdrop-blur p-3 text-white transition hover:bg-white/25"
              >
                <HiOutlineChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={() => goTo(current + 1)}
                aria-label="Volgende foto"
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/15 backdrop-blur p-3 text-white transition hover:bg-white/25"
              >
                <HiOutlineChevronRight className="h-6 w-6" />
              </button>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goTo(index)}
                    className={`h-2 w-8 rounded-full transition ${index === current ? "bg-yellow-400" : "bg-white/30"}`}
                    aria-label={`Ga naar foto ${index + 1}`}
                  />
                ))}
              </div>
            </>
          )}

          <div className="absolute bottom-4 left-4 flex gap-2 text-xs font-semibold uppercase tracking-wide">
            {car.brand && (
              <span className="rounded-full bg-white/15 px-3 py-1 backdrop-blur">{car.brand}</span>
            )}
            {car.year && (
              <span className="rounded-full bg-yellow-500 text-black px-3 py-1 shadow">{car.year}</span>
            )}
          </div>
        </div>

        <div className="grid gap-6 p-6 sm:grid-cols-[1.4fr_1fr] overflow-y-auto max-h-[50vh] sm:max-h-[55vh]">
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-2xl font-semibold text-yellow-400 leading-tight">{car.title}</h2>
              <span className="rounded-lg bg-emerald-500/15 px-4 py-2 text-emerald-300 font-semibold border border-emerald-500/30">
                €{car.price}
              </span>
            </div>
            <p className="text-sm text-gray-200 leading-relaxed whitespace-pre-line">
              {car.description || "Geen beschrijving beschikbaar."}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm text-gray-200">
            <Detail label="Merk" value={car.brand} />
            <Detail label="Model" value={car.model} />
            <Detail label="Bouwjaar" value={car.year} />
            <Detail label="Brandstof" value={car.fuel} />
            <Detail label="Transmissie" value={car.transmission} />
            <Detail label="Kilometers" value={car.kilometer} />
            <Detail label="Kleur" value={car.color} />
            <Detail label="Deuren" value={car.doors} />
            <Detail label="PK" value={car.horsepower} />
            <Detail label="VIN" value={car.vin} />
            <Detail label="Prijs" value={car.price && `€${car.price}`} />
            {car.options && (
              <div className="col-span-2 rounded-lg bg-white/5 px-3 py-2 border border-white/10 text-sm">
                <p className="text-xs uppercase text-gray-400">Opties</p>
                <p className="text-gray-100">{car.options}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Detail({ label, value }) {
  if (!value) return null;
  return (
    <div className="rounded-lg border border-white/5 bg-white/5 px-3 py-2">
      <p className="text-xs uppercase tracking-wide text-gray-400">{label}</p>
      <p className="text-sm text-white font-semibold">{value}</p>
    </div>
  );
}
