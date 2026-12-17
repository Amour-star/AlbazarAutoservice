import Link from "next/link";
import { ArrowLeft, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Breadcrumbs from "../../components/Breadcrumbs";
import VehicleDetailClient from "../../components/VehicleDetailClient";
import JsonLd from "../../components/JsonLd";
import { fetchInventoryCarById } from "../../lib/carsServer";
import { formatPrice, parseNumeric } from "../../lib/carHelpers";
import { BUSINESS, SITE_URL, buildWhatsAppUrl } from "../../lib/businessInfo";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const { car } = await fetchInventoryCarById(id);

  if (!car) {
    return {
      title: "Voertuig niet gevonden | Albazar Autoservice Breda",
      description:
        "Dit voertuig is mogelijk verkocht. Bekijk onze actuele voorraad occasions in Breda.",
    };
  }

  return {
    title: `${car.title} (${formatPrice(car.price)}) | Albazar Autoservice Breda`,
    description: `${car.title}${car.year ? ` uit ${car.year}` : ""}${
      car.fuel ? `, ${car.fuel}` : ""
    }${
      car.transmission ? `, ${car.transmission}` : ""
    }. Beschikbaar bij RDW-erkend autobedrijf Albazar in Breda.`,
    alternates: { canonical: `/autos/${encodeURIComponent(car.id)}` },
    openGraph: {
      title: `${car.title} — ${formatPrice(car.price)}`,
      description: car.description || `Occasion bij Albazar Autoservice in Breda.`,
      url: `${SITE_URL}/autos/${encodeURIComponent(car.id)}`,
      images: car.images?.[0] ? [{ url: car.images[0], alt: car.title }] : undefined,
    },
  };
}

export default async function VehicleDetailPage({ params }) {
  const { id } = await params;
  const { car } = await fetchInventoryCarById(id);

  if (!car) {
    return (
      <section className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h1 className="font-display text-3xl font-bold text-[#111317]">
            Dit voertuig is niet (meer) beschikbaar
          </h1>
          <p className="mt-3 text-base text-[#525866]">
            Mogelijk is deze auto inmiddels verkocht of gereserveerd. Bekijk onze
            actuele voorraad of neem direct contact met ons op.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/autos"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#0b0c0e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1e2128]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Terug naar alle auto&apos;s
            </Link>
            <a
              href={buildWhatsAppUrl(
                "Hallo Albazar Autoservice, ik zag een auto op de website maar deze staat niet meer online. Welke vergelijkbare auto's hebben jullie?"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-neutral-300 px-5 py-2.5 text-sm font-semibold text-[#111317] hover:bg-neutral-50"
            >
              <FaWhatsapp className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
              WhatsApp
            </a>
            <a
              href={`tel:${BUSINESS.primaryPhoneTel}`}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-neutral-300 px-5 py-2.5 text-sm font-semibold text-[#111317] hover:bg-neutral-50 tabular-nums"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {BUSINESS.primaryPhoneDisplay}
            </a>
          </div>
        </div>
      </section>
    );
  }

  const numericPrice = parseNumeric(car.price);
  const vehicleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Car",
    name: car.title,
    brand: car.brand ? { "@type": "Brand", name: car.brand } : undefined,
    model: car.model || undefined,
    modelDate: car.year || undefined,
    fuelType: car.fuel || undefined,
    vehicleTransmission: car.transmission || undefined,
    color: car.color || undefined,
    vehicleIdentificationNumber: car.vin || undefined,
    mileageFromOdometer: parseNumeric(car.kilometer)
      ? {
          "@type": "QuantitativeValue",
          value: parseNumeric(car.kilometer),
          unitCode: "KMT",
        }
      : undefined,
    image: car.images?.length ? car.images : undefined,
    description: car.description || undefined,
    offers: numericPrice
      ? {
          "@type": "Offer",
          priceCurrency: "EUR",
          price: numericPrice,
          availability: "https://schema.org/InStock",
          seller: {
            "@type": "AutoDealer",
            name: BUSINESS.name,
            url: BUSINESS.url,
          },
        }
      : undefined,
  };

  return (
    <div className="bg-white py-10 lg:py-14">
      <JsonLd data={vehicleJsonLd} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Onze auto's", href: "/autos" },
              { name: car.title, href: `/autos/${encodeURIComponent(car.id)}` },
            ]}
          />
          <Link
            href="/autos"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#525866] hover:text-[#111317]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Alle auto&apos;s
          </Link>
        </div>

        <VehicleDetailClient car={car} />
      </div>
    </div>
  );
}
