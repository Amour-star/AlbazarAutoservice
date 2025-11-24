"use client";

import { useMemo, useState } from "react";
import { useSwipeable } from "react-swipeable";
import { FaWhatsapp } from "react-icons/fa";
import { HiOutlineChevronLeft, HiOutlineChevronRight } from "react-icons/hi";

export default function CarCard({ car, onClick }) {
  const whatsappNumber = "+31 6 42478920";
  const message = `Hallo, ik ben geïnteresseerd in deze auto: ${car.title}`;

  const whatsappLink = `https://wa.me/${whatsappNumber.replace(
    /[^0-9]/g,
    ""
  )}?text=${encodeURIComponent(message)}`;

  const images = useMemo(
    () => (Array.isArray(car.images) && car.images.length > 0 ? car.images : ["/placeholder.jpg"]),
    [car.images]
  );
  const [current, setCurrent] = useState(0);

  const goTo = (nextIndex) => {
    setCurrent((prev) => (nextIndex + images.length) % images.length);
  };

  const swipeHandlers = useSwipeable({
    onSwipedLeft: () => goTo(current + 1),
    onSwipedRight: () => goTo(current - 1),
    preventScrollOnSwipe: true,
    trackMouse: true,
  });

  const info = [
    car.brand && car.brand,
    car.year && `${car.year}`,
    car.kilometer && `${car.kilometer} km`,
  ].filter(Boolean);

  return (
    <article className="group rounded-2xl overflow-hidden bg-gradient-to-b from-[#161616] to-[#0f0f0f] border border-white/5 shadow-xl ring-1 ring-white/10 transition hover:-translate-y-1 hover:shadow-2xl">
      <div
        {...swipeHandlers}
        className="relative h-56 sm:h-64 overflow-hidden cursor-grab"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={images[current]}
          alt={`${car.title} foto ${current + 1}`}
          className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {images.length > 1 && (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation();
                goTo(current - 1);
              }}
              aria-label="Vorige foto"
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/15 backdrop-blur p-2 text-white transition hover:bg-white/25"
            >
              <HiOutlineChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                goTo(current + 1);
              }}
              aria-label="Volgende foto"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/15 backdrop-blur p-2 text-white transition hover:bg-white/25"
            >
              <HiOutlineChevronRight className="h-5 w-5" />
            </button>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
              {images.map((_, index) => (
                <span
                  key={index}
                  className={`h-1.5 w-6 rounded-full transition ${index === current ? "bg-yellow-400" : "bg-white/30"}`}
                />
              ))}
            </div>
          </>
        )}

        <div className="absolute top-3 left-3 flex items-center gap-2 text-xs font-semibold text-white">
          {car.brand && (
            <span className="rounded-full bg-white/15 backdrop-blur px-3 py-1 uppercase tracking-wide">{car.brand}</span>
          )}
          {car.year && (
            <span className="rounded-full bg-yellow-500 text-black px-3 py-1 shadow">{car.year}</span>
          )}
        </div>
      </div>

      <div onClick={onClick} className="p-5 space-y-3 cursor-pointer">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-semibold text-white leading-tight line-clamp-2">
            {car.title}
          </h3>
          <span className="shrink-0 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 px-3 py-1 text-sm font-bold shadow-inner">
            €{car.price}
          </span>
        </div>
        {info.length > 0 && (
          <p className="text-sm text-gray-300 flex flex-wrap gap-2">
            {info.map((item, idx) => (
              <span key={idx} className="rounded-full bg-white/5 px-2 py-1 border border-white/10">
                {item}
              </span>
            ))}
          </p>
        )}
        <p className="text-sm text-gray-400 line-clamp-3">{car.description || "Bekijk alle details"}</p>
      </div>

      <div className="px-5 pb-5">
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={onClick}
            className="flex-1 rounded-lg border border-yellow-500/40 bg-yellow-400/10 text-yellow-300 px-4 py-2 font-semibold transition hover:bg-yellow-400/20 hover:border-yellow-400"
          >
            Bekijk details
          </button>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-emerald-500 text-white py-2 px-4 font-semibold shadow-md transition hover:bg-emerald-600"
          >
            <FaWhatsapp className="text-lg" />
            Neem contact op
          </a>
        </div>
      </div>
    </article>
  );
}
