"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Copy, ImageOff, Pencil, Trash2 } from "lucide-react";

const num = (v) => Number(String(v ?? "").replace(/[^\d]/g, ""));
const price = (v) => (num(v) ? `€ ${num(v).toLocaleString("nl-NL")}` : "Prijs op aanvraag");
const km = (v) => (num(v) ? `${num(v).toLocaleString("nl-NL")} km` : null);

export default function CarList({ cars, onEdit, onDuplicate, onDelete, emptyText }) {
  if (!cars.length) {
    return (
      <div className="rounded-2xl border border-dashed border-zinc-700 py-14 text-center text-zinc-400">
        {emptyText || "Geen auto's gevonden."}
      </div>
    );
  }

  return (
    <ul className="grid gap-3 lg:grid-cols-2">
      <AnimatePresence initial={false} mode="popLayout">
        {cars.map((car) => {
          const cover = car.images?.[0];
          const specs = [car.year, km(car.kilometer), car.fuel, car.transmission].filter(Boolean);
          return (
            <motion.li
              key={car.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/60"
            >
              <div className="flex gap-3 p-3">
                <button
                  onClick={() => onEdit(car)}
                  aria-label={`${car.title} bewerken`}
                  className="relative h-24 w-32 shrink-0 overflow-hidden rounded-xl bg-zinc-800 sm:h-28 sm:w-40"
                >
                  {cover ? (
                    <img src={cover} alt="" loading="lazy" className="h-full w-full object-cover" />
                  ) : (
                    <span className="flex h-full w-full flex-col items-center justify-center gap-1 text-xs text-zinc-500">
                      <ImageOff size={22} />
                      Geen foto
                    </span>
                  )}
                  {car.images?.length > 1 && (
                    <span className="absolute bottom-1 right-1 rounded-full bg-black/70 px-2 py-0.5 text-[11px]">
                      {car.images.length} foto's
                    </span>
                  )}
                </button>

                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-bold">{car.title || `${car.brand} ${car.model}`}</h3>
                  <p className="text-lg font-bold text-yellow-400">{price(car.price)}</p>
                  <p className="mt-0.5 line-clamp-2 text-xs text-zinc-400">{specs.join(" · ") || "Geen specificaties"}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 divide-x divide-zinc-800 border-t border-zinc-800 text-sm">
                <button
                  onClick={() => onEdit(car)}
                  className="flex items-center justify-center gap-1.5 py-3 font-medium text-yellow-300 active:bg-white/5"
                >
                  <Pencil size={15} /> Bewerk
                </button>
                <button
                  onClick={() => onDuplicate(car)}
                  className="flex items-center justify-center gap-1.5 py-3 text-zinc-300 active:bg-white/5"
                >
                  <Copy size={15} /> Kopieer
                </button>
                <button
                  onClick={() => onDelete(car)}
                  className="flex items-center justify-center gap-1.5 py-3 text-red-400 active:bg-white/5"
                >
                  <Trash2 size={15} /> Verwijder
                </button>
              </div>
            </motion.li>
          );
        })}
      </AnimatePresence>
    </ul>
  );
}
