"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../lib/firebase";
import CarCard from "../components/CarCard";
import CarModal from "../components/CarModal";

export default function AutosSection() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selectedCar, setSelectedCar] = useState(null);

  const [brandFilter, setBrandFilter] = useState("all");
  const [priceFilter, setPriceFilter] = useState("all");
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    const load = async () => {
      try {
        const snapshot = await getDocs(collection(db, "cars"));
        const carList = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setCars(carList);
      } catch (err) {
        console.error("Error loading cars from Firestore:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const availableBrands = [
    ...new Set(cars.map((car) => car.brand).filter(Boolean)),
  ];

  const filteredCars = cars.filter((car) => {
    const brandMatch =
      brandFilter === "all" ||
      car.brand?.toLowerCase() === brandFilter.toLowerCase();

    const numericPrice =
      typeof car.price === "string"
        ? parseInt(car.price.replace(/[^\d]/g, ""))
        : Number(car.price) || 0;

    const priceMatch =
      priceFilter === "all" ||
      (priceFilter === "under10" && numericPrice < 10000) ||
      (priceFilter === "10to15" &&
        numericPrice >= 10000 &&
        numericPrice <= 15000) ||
      (priceFilter === "over15" && numericPrice > 15000);

    return brandMatch && priceMatch;
  });

  if (sortBy === "price") {
    filteredCars.sort((a, b) => {
      const priceA =
        typeof a.price === "string"
          ? parseInt(a.price.replace(/[^\d]/g, ""))
          : Number(a.price) || 0;
      const priceB =
        typeof b.price === "string"
          ? parseInt(b.price.replace(/[^\d]/g, ""))
          : Number(b.price) || 0;
      return priceA - priceB;
    });
  } else if (sortBy === "year") {
    filteredCars.sort((a, b) => parseInt(b.year) - parseInt(a.year));
  }

  const selectCls =
    "mt-1.5 w-full rounded-lg border border-yellow-500/40 bg-[#0f0f0f]/70 px-3 py-2.5 text-base text-white focus:outline-none focus:ring-2 focus:ring-yellow-500 sm:text-sm";
  const filtersActive = brandFilter !== "all" || priceFilter !== "all" || sortBy !== "default";
  const reset = () => {
    setBrandFilter("all");
    setPriceFilter("all");
    setSortBy("default");
  };

  return (
    <section
      id="autos"
      className="relative scroll-mt-20 overflow-hidden bg-[#0f0f0f] px-4 py-16 sm:px-6"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(234,179,8,0.08),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(52,211,153,0.08),transparent_30%)]" />

      <AnimatePresence>
        {selectedCar && <CarModal car={selectedCar} onClose={() => setSelectedCar(null)} />}
      </AnimatePresence>

      <div className="relative z-20 mx-auto max-w-7xl space-y-8 text-yellow-50">
        <motion.div
          className="space-y-3 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-yellow-500">Ons assortiment</p>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">Onze Auto's</h2>
          <p className="mx-auto max-w-2xl text-gray-300">
            Vind de perfecte auto dankzij snelle filters, een strakke kaartweergave en direct contact via WhatsApp.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          className="grid grid-cols-2 items-end gap-3 text-sm text-white md:grid-cols-4 md:gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <label className="col-span-1 block rounded-xl border border-white/10 bg-white/5 p-3 shadow-lg sm:p-4">
            <span className="text-xs uppercase tracking-wide text-gray-300">Merk</span>
            <select className={selectCls} value={brandFilter} onChange={(e) => setBrandFilter(e.target.value)}>
              <option value="all">Alle merken</option>
              {availableBrands.map((brand) => (
                <option key={brand} value={brand}>{brand}</option>
              ))}
            </select>
          </label>

          <label className="col-span-1 block rounded-xl border border-white/10 bg-white/5 p-3 shadow-lg sm:p-4">
            <span className="text-xs uppercase tracking-wide text-gray-300">Prijs</span>
            <select className={selectCls} value={priceFilter} onChange={(e) => setPriceFilter(e.target.value)}>
              <option value="all">Alle prijzen</option>
              <option value="under10">Onder €10.000</option>
              <option value="10to15">€10.000 – €15.000</option>
              <option value="over15">Boven €15.000</option>
            </select>
          </label>

          <label className="col-span-1 block rounded-xl border border-white/10 bg-white/5 p-3 shadow-lg sm:p-4">
            <span className="text-xs uppercase tracking-wide text-gray-300">Sorteren</span>
            <select className={selectCls} value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="default">Standaard</option>
              <option value="price">Prijs (laag → hoog)</option>
              <option value="year">Nieuwste eerst</option>
            </select>
          </label>

          <button
            onClick={reset}
            disabled={!filtersActive}
            className="col-span-1 h-full min-h-[3.5rem] rounded-xl bg-yellow-500 px-4 py-2 font-semibold text-black shadow-lg transition hover:bg-yellow-400 active:scale-95 disabled:opacity-40"
          >
            Reset filters
          </button>
        </motion.div>

        {!loading && !error && (
          <p className="text-center text-sm text-gray-400" aria-live="polite">
            {filteredCars.length} {filteredCars.length === 1 ? "auto" : "auto's"} gevonden
          </p>
        )}

        {/* Loading skeletons */}
        {loading && (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3" aria-busy="true">
            {[0, 1, 2].map((i) => (
              <div key={i} className="overflow-hidden rounded-2xl border border-white/5 bg-[#141414]">
                <div className="h-56 animate-pulse bg-zinc-800 sm:h-64" />
                <div className="space-y-3 p-5">
                  <div className="h-5 w-2/3 animate-pulse rounded bg-zinc-800" />
                  <div className="h-4 w-full animate-pulse rounded bg-zinc-800" />
                  <div className="h-4 w-4/5 animate-pulse rounded bg-zinc-800" />
                </div>
              </div>
            ))}
          </div>
        )}

        {error && (
          <p className="text-center text-red-300">
            De auto's konden niet worden geladen. Probeer de pagina te vernieuwen.
          </p>
        )}

        {!loading && !error && filteredCars.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3 text-center text-gray-400">
            <p>Geen auto's gevonden.</p>
            {filtersActive && (
              <button onClick={reset} className="rounded-lg border border-yellow-500/40 px-4 py-2 text-yellow-300 hover:bg-yellow-400/10">
                Filters wissen
              </button>
            )}
          </motion.div>
        )}

        {/* Car grid */}
        <motion.div layout className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredCars.map((car, i) => (
              <CarCard key={car.id} car={car} index={i} onClick={() => setSelectedCar(car)} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
