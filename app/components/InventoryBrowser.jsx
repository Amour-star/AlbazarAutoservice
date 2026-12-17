"use client";

import { useEffect, useMemo, useState } from "react";
import { Phone, RotateCcw, Search } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import VehicleCard from "./VehicleCard";
import { extractUniqueValues, filterAndSortCars } from "../lib/carHelpers";
import { BUSINESS, buildWhatsAppUrl } from "../lib/businessInfo";

export default function InventoryBrowser({ initialCars = [] }) {
  const [cars, setCars] = useState(initialCars);
  const [loading, setLoading] = useState(initialCars.length === 0);
  const [error, setError] = useState(false);

  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("all");
  const [fuel, setFuel] = useState("all");
  const [transmission, setTransmission] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    let active = true;
    fetch("/api/cars")
      .then((res) => {
        if (!res.ok) throw new Error("failed");
        return res.json();
      })
      .then((data) => {
        if (!active) return;
        if (Array.isArray(data)) setCars(data);
      })
      .catch(() => {
        if (active && initialCars.length === 0) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [initialCars.length]);

  const brands = useMemo(() => extractUniqueValues(cars, "brand"), [cars]);
  const fuels = useMemo(() => extractUniqueValues(cars, "fuel"), [cars]);
  const transmissions = useMemo(
    () => extractUniqueValues(cars, "transmission"),
    [cars]
  );

  const visibleCars = useMemo(
    () =>
      filterAndSortCars(cars, {
        query,
        brand,
        fuel,
        transmission,
        priceRange,
        sortBy,
      }),
    [cars, query, brand, fuel, transmission, priceRange, sortBy]
  );

  const hasActiveFilters =
    Boolean(query.trim()) ||
    brand !== "all" ||
    fuel !== "all" ||
    transmission !== "all" ||
    priceRange !== "all" ||
    sortBy !== "default";

  const resetFilters = () => {
    setQuery("");
    setBrand("all");
    setFuel("all");
    setTransmission("all");
    setPriceRange("all");
    setSortBy("default");
  };

  const selectClass =
    "w-full rounded-md border border-neutral-300 bg-white px-3 py-2.5 text-sm text-[#111317] outline-none transition-colors focus:border-[#0b0c0e]";

  return (
    <div>
      {/* Filter Toolbar */}
      <div className="rounded-xl border border-neutral-200 bg-[#f4f5f7] p-4 sm:p-5">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-6">
          <div className="relative md:col-span-2">
            <label htmlFor="inventory-search" className="sr-only">
              Zoek op merk, model of kenmerk
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
              aria-hidden="true"
            />
            <input
              id="inventory-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Zoek op merk, model, bouwjaar..."
              className="w-full rounded-md border border-neutral-300 bg-white py-2.5 pl-9 pr-3 text-sm text-[#111317] placeholder:text-neutral-400 outline-none focus:border-[#0b0c0e]"
            />
          </div>

          <div>
            <label htmlFor="filter-brand" className="sr-only">
              Merk
            </label>
            <select
              id="filter-brand"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className={selectClass}
            >
              <option value="all">Alle merken</option>
              {brands.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-price" className="sr-only">
              Prijsklasse
            </label>
            <select
              id="filter-price"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className={selectClass}
            >
              <option value="all">Alle prijzen</option>
              <option value="under10">Onder € 10.000</option>
              <option value="10to20">€ 10.000 – € 20.000</option>
              <option value="over20">Boven € 20.000</option>
            </select>
          </div>

          <div>
            <label htmlFor="filter-fuel" className="sr-only">
              Brandstof
            </label>
            <select
              id="filter-fuel"
              value={fuel}
              onChange={(e) => setFuel(e.target.value)}
              className={selectClass}
            >
              <option value="all">Alle brandstoffen</option>
              {fuels.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-sort" className="sr-only">
              Sorteren
            </label>
            <select
              id="filter-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className={selectClass}
            >
              <option value="default">Nieuwste aanbod</option>
              <option value="price-asc">Prijs: laag naar hoog</option>
              <option value="price-desc">Prijs: hoog naar laag</option>
              <option value="year-desc">Bouwjaar: nieuwste eerst</option>
              <option value="km-asc">Kilometerstand: laagste eerst</option>
            </select>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 pt-3 text-xs text-[#525866]">
          <div className="flex flex-wrap items-center gap-3">
            <span aria-live="polite" className="font-medium text-[#111317] tabular-nums">
              {loading
                ? "Voorraad laden..."
                : `${visibleCars.length} ${
                    visibleCars.length === 1 ? "voertuig" : "voertuigen"
                  } beschikbaar`}
            </span>

            {transmissions.length > 0 && (
              <div className="flex items-center gap-1 rounded-md bg-white p-0.5 ring-1 ring-neutral-200">
                <button
                  type="button"
                  onClick={() => setTransmission("all")}
                  className={`rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                    transmission === "all"
                      ? "bg-[#0b0c0e] text-white"
                      : "text-[#525866] hover:text-[#111317]"
                  }`}
                >
                  Alle transmissies
                </button>
                {transmissions.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTransmission(t)}
                    className={`rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                      transmission === t
                        ? "bg-[#0b0c0e] text-white"
                        : "text-[#525866] hover:text-[#111317]"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            )}
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 font-semibold text-[#b91c1c] hover:underline"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Filters resetten
            </button>
          )}
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div
          className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          aria-busy="true"
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="overflow-hidden rounded-xl border border-neutral-200 bg-white"
            >
              <div className="aspect-[4/3] animate-pulse bg-neutral-100" />
              <div className="space-y-3 p-5">
                <div className="h-4 w-1/3 animate-pulse rounded bg-neutral-100" />
                <div className="h-5 w-3/4 animate-pulse rounded bg-neutral-100" />
                <div className="h-4 w-2/3 animate-pulse rounded bg-neutral-100" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Results Grid */}
      {!loading && visibleCars.length > 0 && (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCars.map((car) => (
            <VehicleCard key={car.id} car={car} />
          ))}
        </div>
      )}

      {/* Empty or No-Match State */}
      {!loading && visibleCars.length === 0 && (
        <div className="mt-8 rounded-xl border border-neutral-200 bg-[#f4f5f7] p-8 sm:p-10">
          {cars.length > 0 && hasActiveFilters ? (
            <div className="max-w-xl space-y-3">
              <h2 className="font-display text-xl font-semibold text-[#111317]">
                Geen voertuigen gevonden met deze filters
              </h2>
              <p className="text-sm text-[#525866]">
                Pas uw zoekopdracht of filters aan om het volledige aanbod te
                bekijken.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex min-h-[42px] items-center rounded-md bg-[#0b0c0e] px-5 py-2 text-sm font-semibold text-white hover:bg-[#1e2128]"
              >
                Toon alle voertuigen
              </button>
            </div>
          ) : (
            <div className="max-w-2xl space-y-3">
              <h2 className="font-display text-xl font-semibold text-[#111317]">
                {error
                  ? "De voertuigvoorraad kon momenteel niet worden geladen"
                  : "Op dit moment staan er geen occasions online"}
              </h2>
              <p className="text-sm leading-relaxed text-[#525866]">
                Wij plaatsen uitsluitend echt beschikbare voertuigen. Ons aanbod
                aan Hazeldonk 6297 in Breda wisselt doorlopend. Neem direct
                contact op via WhatsApp of telefoon om de nieuwste binnenkomers
                te bespreken of een zoekopdracht door te geven.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={buildWhatsAppUrl(
                    "Hallo Albazar Autoservice, ik ben op zoek naar een occasion in Breda. Wat hebben jullie op dit moment staan?"
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0b0c0e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1e2128]"
                >
                  <FaWhatsapp
                    className="h-4 w-4 text-[#25D366]"
                    aria-hidden="true"
                  />
                  Vraag via WhatsApp
                </a>
                <a
                  href={`tel:${BUSINESS.primaryPhoneTel}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-neutral-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#111317] hover:bg-neutral-50"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Bel {BUSINESS.primaryPhoneDisplay}
                </a>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
