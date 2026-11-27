"use client";
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { useSwipeable } from "react-swipeable";
import { AnimatePresence, motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import {
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
  HiOutlineX,
  HiOutlinePhone,
  HiOutlineArrowsExpand,
} from "react-icons/hi";
import ImageViewer from "./ImageViewer";

const PHONE = "+31642478920";

const formatPrice = (p) => {
  const n = parseInt(String(p ?? "").replace(/[^\d]/g, ""), 10);
  return Number.isFinite(n) ? `€${n.toLocaleString("nl-NL")}` : p ? `€${p}` : "";
};
const formatKm = (k) => {
  const n = parseInt(String(k ?? "").replace(/[^\d]/g, ""), 10);
  return Number.isFinite(n) ? `${n.toLocaleString("nl-NL")} km` : k;
};

export default function CarModal({ car, onClose }) {
  const images = useMemo(
    () => (Array.isArray(car.images) && car.images.length > 0 ? car.images : ["/placeholder.jpg"]),
    [car.images]
  );
  const [current, setCurrent] = useState(0);
  const [dir, setDir] = useState(0);
  const [viewerOpen, setViewerOpen] = useState(false);

  const heroSwipe = useSwipeable({
    onSwipedLeft: () => goTo(current + 1),
    onSwipedRight: () => goTo(current - 1),
    onTap: () => setViewerOpen(true),
    preventScrollOnSwipe: false,
    trackMouse: true,
    delta: 30,
  });

  const goTo = (i) => {
    const next = (i + images.length) % images.length;
    setDir(next > current || (current === images.length - 1 && next === 0) ? 1 : -1);
    setCurrent(next);
  };

  // scroll lock + Esc (viewer handles its own Esc first, in capture phase)
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (viewerOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goTo(current + 1);
      if (e.key === "ArrowLeft") goTo(current - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewerOpen, current, onClose]);

  const whatsapp = `https://wa.me/${PHONE.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hallo, ik ben geïnteresseerd in deze auto: ${car.title}`
  )}`;

  const specs = [
    ["Merk", car.brand],
    ["Model", car.model],
    ["Bouwjaar", car.year],
    ["Brandstof", car.fuel],
    ["Transmissie", car.transmission],
    ["Kilometers", formatKm(car.kilometer)],
    ["Kleur", car.color],
    ["Deuren", car.doors],
    ["PK", car.horsepower],
    ["VIN", car.vin],
  ].filter(([, v]) => v);

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/75 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={car.title}
        onClick={(e) => e.stopPropagation()}
        initial={{ y: "100%", opacity: 0.6 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: "100%", opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 34 }}
        className="relative flex max-h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-t-3xl border border-white/10 bg-[#0e0e0e] text-white shadow-2xl sm:max-h-[92dvh] sm:rounded-2xl"
      >
        <button
          onClick={onClose}
          aria-label="Sluit venster"
          className="absolute right-3 top-3 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-2xl backdrop-blur transition hover:bg-black/80 active:scale-90"
        >
          <HiOutlineX />
        </button>

        <div className="overflow-y-auto overscroll-contain">
          {/* gallery */}
          <div className="relative bg-black">
            <div
              {...heroSwipe}
              className="relative aspect-[4/3] w-full cursor-zoom-in overflow-hidden sm:aspect-video"
            >
              <AnimatePresence initial={false} custom={dir} mode="popLayout">
                <motion.img
                  key={current}
                  custom={dir}
                  src={images[current]}
                  alt={`${car.title} foto ${current + 1}`}
                  variants={{
                    enter: (d) => ({ x: d > 0 ? "30%" : "-30%", opacity: 0 }),
                    center: { x: 0, opacity: 1 },
                    exit: (d) => ({ x: d > 0 ? "-30%" : "30%", opacity: 0 }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  draggable={false}
                  className="absolute inset-0 h-full w-full object-contain"
                />
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 to-transparent" />

              <button
                onClick={(e) => { e.stopPropagation(); setViewerOpen(true); }}
                aria-label="Open fotoviewer"
                className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-xs font-medium backdrop-blur transition hover:bg-black/80"
              >
                <HiOutlineArrowsExpand /> {current + 1}/{images.length}
              </button>
            </div>

            {images.length > 1 && (
              <>
                <button
                  onClick={() => goTo(current - 1)}
                  aria-label="Vorige foto"
                  className="absolute left-3 top-1/2 hidden -translate-y-1/2 rounded-full bg-black/50 p-2.5 backdrop-blur transition hover:bg-black/75 active:scale-90 sm:block"
                >
                  <HiOutlineChevronLeft className="h-6 w-6" />
                </button>
                <button
                  onClick={() => goTo(current + 1)}
                  aria-label="Volgende foto"
                  className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-full bg-black/50 p-2.5 backdrop-blur transition hover:bg-black/75 active:scale-90 sm:block"
                >
                  <HiOutlineChevronRight className="h-6 w-6" />
                </button>

                <div className="flex gap-2 overflow-x-auto bg-black px-3 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {images.map((src, i) => (
                    <button
                      key={i}
                      onClick={() => goTo(i)}
                      aria-label={`Foto ${i + 1}`}
                      className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                        i === current ? "border-yellow-400" : "border-transparent opacity-55 hover:opacity-100"
                      }`}
                    >
                      <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* details */}
          <motion.div
            className="grid gap-6 p-5 sm:grid-cols-[1.2fr_1fr] sm:p-6"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.35 }}
          >
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold leading-tight text-yellow-400">{car.title}</h2>
              <p className="text-2xl font-bold text-emerald-300">{formatPrice(car.price)}</p>
              <p className="whitespace-pre-line text-sm leading-relaxed text-gray-200">
                {car.description || "Geen beschrijving beschikbaar."}
              </p>
              {car.options && (
                <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                  <p className="text-xs uppercase text-gray-400">Opties</p>
                  <p className="text-sm text-gray-100">{car.options}</p>
                </div>
              )}
            </div>

            <dl className="grid grid-cols-2 content-start gap-2.5">
              {specs.map(([label, value]) => (
                <div key={label} className="rounded-lg border border-white/5 bg-white/5 px-3 py-2">
                  <dt className="text-[11px] uppercase tracking-wide text-gray-400">{label}</dt>
                  <dd className="break-words text-sm font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>

        {/* sticky CTA */}
        <div className="grid grid-cols-2 gap-3 border-t border-white/10 bg-[#0e0e0e] p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <a
            href={`tel:${PHONE}`}
            className="flex items-center justify-center gap-2 rounded-xl border border-yellow-500/40 bg-yellow-400/10 py-3 font-semibold text-yellow-300 transition active:scale-95"
          >
            <HiOutlinePhone className="text-lg" /> Bel ons
          </a>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3 font-semibold text-white transition active:scale-95 hover:bg-emerald-600"
          >
            <FaWhatsapp className="text-lg" /> WhatsApp
          </a>
        </div>
      </motion.div>

      <AnimatePresence>
        {viewerOpen && (
          <ImageViewer images={images} startIndex={current} title={car.title} onClose={() => setViewerOpen(false)} />
        )}
      </AnimatePresence>
    </motion.div>,
    document.body
  );
}
