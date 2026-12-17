export function parseNumeric(value) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  const cleaned = String(value ?? "").replace(/[^\d]/g, "");
  const parsed = parseInt(cleaned, 10);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function formatPrice(value) {
  const num = parseNumeric(value);
  if (!num) return "Prijs op aanvraag";
  return `€ ${num.toLocaleString("nl-NL")}`;
}

export function formatKilometer(value) {
  const num = parseNumeric(value);
  if (!num) return null;
  return `${num.toLocaleString("nl-NL")} km`;
}

export function normalizeCar(raw, idFallback = "") {
  if (!raw || typeof raw !== "object") return null;
  const id = String(raw.id || idFallback || "").trim();
  const title =
    String(raw.title || "").trim() ||
    [raw.brand, raw.model, raw.year].filter(Boolean).join(" ").trim() ||
    "Voertuig";
  const images = Array.isArray(raw.images)
    ? raw.images.filter((src) => typeof src === "string" && src.trim().length > 0)
    : [];

  return {
    id,
    title,
    brand: String(raw.brand || "").trim(),
    model: String(raw.model || "").trim(),
    year: String(raw.year || "").trim(),
    fuel: String(raw.fuel || "").trim(),
    transmission: String(raw.transmission || "").trim(),
    kilometer: String(raw.kilometer || "").trim(),
    price: String(raw.price || "").trim(),
    color: String(raw.color || "").trim(),
    doors: String(raw.doors || "").trim(),
    horsepower: String(raw.horsepower || "").trim(),
    vin: String(raw.vin || "").trim(),
    options: String(raw.options || "").trim(),
    description: String(raw.description || "").trim(),
    images,
    createdAt: Number(raw.createdAt) || 0,
  };
}

export function filterAndSortCars(cars, filters = {}) {
  const {
    query = "",
    brand = "all",
    fuel = "all",
    transmission = "all",
    priceRange = "all",
    sortBy = "default",
  } = filters;

  const q = String(query).trim().toLowerCase();

  const filtered = (Array.isArray(cars) ? cars : []).filter((car) => {
    if (!car) return false;

    if (q) {
      const haystack = [
        car.title,
        car.brand,
        car.model,
        car.year,
        car.fuel,
        car.transmission,
        car.color,
        car.description,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    if (
      brand !== "all" &&
      String(car.brand || "").toLowerCase() !== brand.toLowerCase()
    ) {
      return false;
    }

    if (
      fuel !== "all" &&
      String(car.fuel || "").toLowerCase() !== fuel.toLowerCase()
    ) {
      return false;
    }

    if (
      transmission !== "all" &&
      String(car.transmission || "").toLowerCase() !== transmission.toLowerCase()
    ) {
      return false;
    }

    const price = parseNumeric(car.price);
    if (priceRange === "under10" && (price <= 0 || price >= 10000)) return false;
    if (priceRange === "10to20" && (price < 10000 || price > 20000)) return false;
    if (priceRange === "over20" && price <= 20000) return false;

    return true;
  });

  const sorted = [...filtered];
  if (sortBy === "price-asc") {
    sorted.sort((a, b) => {
      const pa = parseNumeric(a.price) || Number.MAX_SAFE_INTEGER;
      const pb = parseNumeric(b.price) || Number.MAX_SAFE_INTEGER;
      return pa - pb;
    });
  } else if (sortBy === "price-desc") {
    sorted.sort((a, b) => parseNumeric(b.price) - parseNumeric(a.price));
  } else if (sortBy === "year-desc") {
    sorted.sort((a, b) => parseNumeric(b.year) - parseNumeric(a.year));
  } else if (sortBy === "km-asc") {
    sorted.sort((a, b) => {
      const ka = parseNumeric(a.kilometer) || Number.MAX_SAFE_INTEGER;
      const kb = parseNumeric(b.kilometer) || Number.MAX_SAFE_INTEGER;
      return ka - kb;
    });
  } else {
    sorted.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  }

  return sorted;
}

export function extractUniqueValues(cars, field) {
  return [
    ...new Set(
      (Array.isArray(cars) ? cars : [])
        .map((c) => String(c?.[field] || "").trim())
        .filter(Boolean)
    ),
  ].sort((a, b) => a.localeCompare(b, "nl"));
}
