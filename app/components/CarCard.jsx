"use client";

import { useMemo, useState } from "react";
import { useSwipeable } from "react-swipeable";
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { HiOutlineChevronLeft, HiOutlineChevronRight, HiOutlinePhotograph } from "react-icons/hi";

const formatPrice = (p) => {
  const n = parseInt(String(p ?? "").replace(/[^\d]/g, ""), 10);
  return Number.isFinite(n) ? `€${n.toLocaleString("nl-NL")}` : p ? `€${p}` : "";
};

export default function CarCard({ car, onClick, index = 0 }) {
  const whatsappNumber = "+31 6 42478920";
  const message = `Hallo, ik ben geïnteresseerd in deze auto: ${car.title}`;
  const whatsappLink = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(message)}`;

  const images = useMemo(
    () => (Array.isArray(car.images) && car.images.length > 0 ? car.images : ["/placeholder.jpg"]),
    [car.images]
  );
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const goTo = (next) => {
    setLoaded(false);
    setCurrent((next + images.length) % images.length);
  };

  const swipeHandlers = useSwipeable({
    onSwipedLeft: () => goTo(current + 1),
    onSwipedRight: () => goTo(current - 1),
    onTap: onClick,
    // don't block vertical page scrolling on phones
    preventScrollOnSwipe: false,
    trackMouse: false,
    delta: 25,
  });

  const info = [car.brand, car.year, car.kilometer && `${Number(String(car.kilometer).replace(/\D/g, "")).toLocaleString("nl-NL")} km`].filter(Boolean);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: "easeOut" }}
      whileHover={{ y: -6 }}
      className="group overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-b from-[#161616] to-[#0f0f0f] shadow-xl ring-1 ring-white/10 hover:shadow-2xl hover:shadow-yellow-500/5"
    >
      <div {...swipeHandlers} className="relative h-56 cursor-pointer overflow-hidden bg-zinc-900 sm:h-64" role="button" aria-label={`Bekijk foto's van ${car.title}`}>
        {!loaded && <div className="absolute inset-0 animate-pulse bg-zinc-800" />}
        <img
          key={current}
          src={images[current]}
          alt={`${car.title} foto ${current + 1}`}
          loading="lazy"
          draggable={false}
          onLoad={() => setLoaded(true)}
          className={`h-full w-full object-cover transition duration-500 group-hover:scale-105 ${loaded ? "opacity-100" : "opacity-0"}`}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

        {images.length > 1 && (
          <>
            <button
              onClick={(e) => { e.stopPropagation(); goTo(current - 1); }}
              aria-label="Vorige foto"
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white backdrop-blur transition hover:bg-black/70 active:scale-90"
            >
              <HiOutlineChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); goTo(current + 1); }}
              aria-label="Volgende foto"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white backdrop-blur transition hover:bg-black/70 active:scale-90"
            >
              <HiOutlineChevronRight className="h-5 w-5" />
            </button>
            <div className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {images.slice(0, 8).map((_, i) => (
                <span key={i} className={`h-1.5 rounded-full transition-all ${i === current ? "w-5 bg-yellow-400" : "w-1.5 bg-white/40"}`} />
              ))}
            </div>
            <span className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-black/60 px-2 py-1 text-[11px] font-medium text-white backdrop-blur">
              <HiOutlinePhotograph /> {images.length}
            </span>
          </>
        )}

        <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2 text-xs font-semibold text-white">
          {car.brand && <span className="rounded-full bg-black/45 px-3 py-1 uppercase tracking-wide backdrop-blur">{car.brand}</span>}
          {car.year && <span className="rounded-full bg-yellow-500 px-3 py-1 text-black shadow">{car.year}</span>}
        </div>
      </div>

      <div onClick={onClick} className="cursor-pointer space-y-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="line-clamp-2 text-xl font-semibold leading-tight text-white">{car.title}</h3>
          <span className="shrink-0 rounded-lg border border-emerald-500/30 bg-emerald-500/15 px-3 py-1 text-sm font-bold text-emerald-300">
            {formatPrice(car.price)}
          </span>
        </div>
        {info.length > 0 && (
          <div className="flex flex-wrap gap-2 text-sm text-gray-300">
            {info.map((item, idx) => (
              <span key={idx} className="rounded-full border border-white/10 bg-white/5 px-2 py-1">{item}</span>
            ))}
          </div>
        )}
        <p className="line-clamp-3 text-sm text-gray-400">{car.description || "Bekijk alle details"}</p>
      </div>

      <div className="grid grid-cols-2 gap-3 px-5 pb-5">
        <button
          onClick={onClick}
          className="rounded-lg border border-yellow-500/40 bg-yellow-400/10 px-3 py-2.5 font-semibold text-yellow-300 transition hover:border-yellow-400 hover:bg-yellow-400/20 active:scale-95"
        >
          Bekijk details
        </button>
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-3 py-2.5 font-semibold text-white shadow-md transition hover:bg-emerald-600 active:scale-95"
        >
          <FaWhatsapp className="text-lg" /> WhatsApp
        </a>
      </div>
    </motion.article>
  );
}
