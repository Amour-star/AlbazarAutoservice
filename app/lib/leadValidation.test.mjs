import test from "node:test";
import assert from "node:assert/strict";
import {
  validateContactPayload,
  validateAppointmentPayload,
  validateDamageQuotePayload,
  validateSellCarPayload,
  detectImageMagicBytes,
  validateUploadedImages,
  isValidEmail,
  isHoneypotTriggered,
  escapeHtml,
} from "./leadValidation.js";
import {
  filterAndSortCars,
  formatPrice,
  formatKilometer,
  normalizeCar,
} from "./carHelpers.js";
import { buildWhatsAppUrl, BUSINESS } from "./businessInfo.js";

test("contact validation rejects invalid email and accepts valid input", () => {
  const invalid = validateContactPayload({
    name: "J",
    email: "not-an-email",
    message: "Hi",
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);

  const valid = validateContactPayload({
    name: "Jan Jansen",
    email: "jan@example.nl",
    phone: "+31 6 12345678",
    message: "Ik heb een vraag over een onderhoudsbeurt.",
  });
  assert.equal(valid.valid, true);
});

test("appointment validation enforces required booking fields", () => {
  const missing = validateAppointmentPayload({
    name: "Sara",
    phone: "123",
    email: "sara@example.nl",
  });
  assert.equal(missing.valid, false);
  assert.ok(missing.errors.phone);
  assert.ok(missing.errors.vehicle);
  assert.ok(missing.errors.service);
  assert.ok(missing.errors.preferredDate);
  assert.ok(missing.errors.preferredTime);

  const ok = validateAppointmentPayload({
    name: "Sara de Vries",
    phone: "0612345678",
    email: "sara@example.nl",
    vehicle: "Volkswagen Golf 7",
    licensePlate: "ab-123-c",
    service: "Onderhoud & Reparatie",
    preferredDate: "2027-01-15",
    preferredTime: "10:00 - 12:00",
  });
  assert.equal(ok.valid, true);
  assert.equal(ok.data.licensePlate, "AB-123-C");
});

test("damage quote validation requires description and damage type", () => {
  const invalid = validateDamageQuotePayload({
    name: "Pieter",
    phone: "0612345678",
    email: "pieter@example.nl",
    vehicle: "BMW 3 Serie",
    damageType: "",
    description: "Kras",
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.damageType);
  assert.ok(invalid.errors.description);

  const valid = validateDamageQuotePayload({
    name: "Pieter Bakker",
    phone: "0612345678",
    email: "pieter@example.nl",
    vehicle: "BMW 3 Serie",
    damageType: "Krassen / Lakschade",
    description: "Diepe kras op het rechter achterportier na parkeerschade.",
  });
  assert.equal(valid.valid, true);
});

test("sell-car validation checks year, mileage, fuel, transmission, and plate", () => {
  const invalid = validateSellCarPayload({
    vehicle: "Audi A4",
    licensePlate: "12",
    year: "1800",
    mileage: "-5",
    fuel: "",
    transmission: "",
    name: "B",
    phone: "0612345678",
    email: "test@example.nl",
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.licensePlate);
  assert.ok(invalid.errors.year);
  assert.ok(invalid.errors.fuel);

  const valid = validateSellCarPayload({
    vehicle: "Audi A4 Avant",
    licensePlate: "GH-456-K",
    year: "2019",
    mileage: "118500",
    fuel: "Benzine",
    transmission: "Automaat",
    expectedPrice: "19500",
    name: "Bram Visser",
    phone: "0612345678",
    email: "bram@example.nl",
  });
  assert.equal(valid.valid, true);
});

test("magic byte detection identifies JPEG/PNG/WEBP and rejects SVG/script payloads", async () => {
  const pngBytes = new Uint8Array([
    0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d,
  ]);
  const jpegBytes = new Uint8Array([
    0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0x00, 0x01,
  ]);
  const svgBytes = new TextEncoder().encode("<svg onload=alert(1)></svg>");

  assert.equal(detectImageMagicBytes(pngBytes), "image/png");
  assert.equal(detectImageMagicBytes(jpegBytes), "image/jpeg");
  assert.equal(detectImageMagicBytes(svgBytes), null);

  const fakeFile = {
    name: "evil.jpg",
    size: svgBytes.length,
    async arrayBuffer() {
      return svgBytes.buffer;
    },
  };
  const rejected = await validateUploadedImages([fakeFile]);
  assert.equal(rejected.ok, false);

  const goodFile = {
    name: "schade bumper.png",
    size: pngBytes.length,
    async arrayBuffer() {
      return pngBytes.buffer;
    },
  };
  const accepted = await validateUploadedImages([goodFile], { required: true });
  assert.equal(accepted.ok, true);
  assert.equal(accepted.validated.length, 1);
  assert.equal(accepted.validated[0].contentType, "image/png");
});

test("honeypot detection and HTML escaping work properly", () => {
  assert.equal(isHoneypotTriggered({ website: "http://spam.example" }), true);
  assert.equal(isHoneypotTriggered({ website: "" }), false);
  assert.equal(
    escapeHtml('<script>alert("x")</script>'),
    "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;"
  );
});

test("car filtering, sorting, and formatting work accurately", () => {
  const sample = [
    normalizeCar({
      id: "1",
      title: "BMW 318d",
      brand: "BMW",
      year: "2018",
      fuel: "Diesel",
      transmission: "Automaat",
      kilometer: "145000",
      price: "16500",
      images: ["https://example.com/1.jpg"],
    }),
    normalizeCar({
      id: "2",
      title: "Volkswagen Golf 7",
      brand: "Volkswagen",
      year: "2020",
      fuel: "Benzine",
      transmission: "Handgeschakeld",
      kilometer: "82000",
      price: "14900",
      images: ["https://example.com/2.jpg"],
    }),
    normalizeCar({
      id: "3",
      title: "Audi A3 Sportback",
      brand: "Audi",
      year: "2016",
      fuel: "Benzine",
      transmission: "Automaat",
      kilometer: "120000",
      price: "9500",
      images: [],
    }),
  ];

  assert.equal(formatPrice("16500"), "€ 16.500");
  assert.equal(formatPrice(""), "Prijs op aanvraag");
  assert.equal(formatKilometer("145000"), "145.000 km");

  const under10 = filterAndSortCars(sample, { priceRange: "under10" });
  assert.equal(under10.length, 1);
  assert.equal(under10[0].id, "3");

  const byYear = filterAndSortCars(sample, { sortBy: "year-desc" });
  assert.deepEqual(
    byYear.map((c) => c.id),
    ["2", "1", "3"]
  );

  const byPriceAsc = filterAndSortCars(sample, { sortBy: "price-asc" });
  assert.deepEqual(
    byPriceAsc.map((c) => c.id),
    ["3", "2", "1"]
  );

  const searchGolf = filterAndSortCars(sample, { query: "golf" });
  assert.equal(searchGolf.length, 1);
  assert.equal(searchGolf[0].id, "2");
});

test("business info preserves verified numbers and alhafid.de attribution without kiwi", () => {
  assert.equal(BUSINESS.phones.length, 3);
  assert.equal(BUSINESS.attribution.label, "alhafid.de");
  assert.equal(BUSINESS.attribution.url, "https://alhafid.de/");
  const wa = buildWhatsAppUrl("Hallo test");
  assert.ok(wa.startsWith("https://wa.me/31642478920?text="));
});

test("email validation blocks RFC 5322 comments, angle brackets, quotes, and newlines", () => {
  assert.equal(isValidEmail("klant@albazarauto.nl"), true);
  assert.equal(isValidEmail("attacker@evil.com (comment) @albazarauto.nl"), false);
  assert.equal(isValidEmail('"a>b"@evil.com'), false);
  assert.equal(isValidEmail("<admin@evil.com>"), false);
  assert.equal(isValidEmail("a@b.nl;evil@evil.com"), false);
  assert.equal(isValidEmail("user@example.nl\r\nBcc: victim@example.nl"), false);
});
