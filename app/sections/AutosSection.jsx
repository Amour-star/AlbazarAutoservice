"use client";

import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../lib/firebase";
import CarCard from "../components/CarCard";
import CarModal from "../components/CarModal";

export default function AutosSection() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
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
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const availableBrands = [
    ...new Set(cars.map((car) => car.brand).filter(Boolean)),
  ];

  let filteredCars = cars.filter((car) => {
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

  return (
    <section
      id="autos"
      className="relative bg-[#0f0f0f] px-4 sm:px-6 py-16 overflow-hidden scroll-mt-24"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(234,179,8,0.08),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(52,211,153,0.08),transparent_30%)]" />
      {/* Modal for car detail */}
      {selectedCar && (
        <CarModal car={selectedCar} onClose={() => setSelectedCar(null)} />
      )}

      <div className="relative z-20 text-yellow-50 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-3">
          <p className="text-xs uppercase tracking-[0.3em] text-yellow-500">Ons assortiment</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Onze Auto's</h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Vind de perfecte auto dankzij snelle filters, een strakke kaart weergave en direct contact via WhatsApp.
          </p>
        </div>

        {/* Filters */}
        <div className="grid md:grid-cols-4 gap-4 items-stretch text-white text-sm">
          <div className="col-span-2 md:col-span-1 rounded-xl bg-white/5 border border-white/10 p-4 shadow-lg">
            <label className="text-xs uppercase tracking-wide text-gray-300">Merk</label>
            <select
              className="mt-2 w-full bg-[#0f0f0f]/70 border border-yellow-500/40 text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              value={brandFilter}
              onChange={(e) => setBrandFilter(e.target.value)}
            >
              <option value="all">Alle merken</option>
              {availableBrands.map((brand, i) => (
                <option key={i} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </div>

          <div className="col-span-2 md:col-span-1 rounded-xl bg-white/5 border border-white/10 p-4 shadow-lg">
            <label className="text-xs uppercase tracking-wide text-gray-300">Prijs</label>
            <select
              className="mt-2 w-full bg-[#0f0f0f]/70 border border-yellow-500/40 text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value)}
            >
              <option value="all">Alle prijsklassen</option>
              <option value="under10">Onder €10.000</option>
              <option value="10to15">€10.000 – €15.000</option>
              <option value="over15">Boven €15.000</option>
            </select>
          </div>

          <div className="col-span-2 md:col-span-1 rounded-xl bg-white/5 border border-white/10 p-4 shadow-lg">
            <label className="text-xs uppercase tracking-wide text-gray-300">Sorteren</label>
            <select
              className="mt-2 w-full bg-[#0f0f0f]/70 border border-yellow-500/40 text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="default">Standaard</option>
              <option value="price">Prijs (laag → hoog)</option>
              <option value="year">Nieuwste eerst</option>
            </select>
          </div>

          <div className="col-span-2 md:col-span-1 flex items-stretch">
            <button
              onClick={() => {
                setBrandFilter("all");
                setPriceFilter("all");
                setSortBy("default");
              }}
              className="w-full rounded-xl bg-yellow-500 text-black font-semibold px-4 py-2 shadow-lg transition hover:bg-yellow-400"
            >
              Reset filters
            </button>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <p className="text-center text-yellow-300 text-lg py-10">
            Auto's laden...
          </p>
        )}

        {/* No matches */}
        {!loading && filteredCars.length === 0 && (
          <p className="text-center text-gray-400">Geen auto's gevonden.</p>
        )}

        {/* Car grid */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {filteredCars.map((car) => (
            <CarCard
              key={car.id}
              car={car}
              onClick={() => setSelectedCar(car)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
