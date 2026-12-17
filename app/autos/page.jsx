import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Breadcrumbs from "../components/Breadcrumbs";
import InventoryBrowser from "../components/InventoryBrowser";
import FinancingCalculator from "../components/FinancingCalculator";
import { fetchInventoryCars } from "../lib/carsServer";
import { SITE_URL } from "../lib/businessInfo";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Onze Auto's | Occasions in Breda | Albazar Autoservice",
  description:
    "Bekijk de actuele voorraad occasions bij RDW-erkend autobedrijf Albazar Autoservice aan Hazeldonk 6297 in Breda. Filter op merk, prijs, bouwjaar en brandstof.",
  alternates: { canonical: "/autos" },
  openGraph: {
    title: "Actuele Voorraad Auto's | Albazar Autoservice Breda",
    description:
      "Betrouwbare occasions in Breda met directe WhatsApp- en belmogelijkheden.",
    url: `${SITE_URL}/autos`,
  },
};

export default async function AutosPage() {
  const { cars } = await fetchInventoryCars();

  return (
    <div>
      <section className="bg-[#0b0c0e] py-14 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            dark
            items={[
              { name: "Home", href: "/" },
              { name: "Onze auto's", href: "/autos" },
            ]}
          />
          <div className="mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Onze actuele voorraad auto&apos;s
              </h1>
              <p className="mt-3 text-base leading-relaxed text-neutral-300">
                Uitsluitend echt beschikbare occasions bij Albazar Autoservice in
                Breda. Vragen over een voertuig of inruil? Neem direct contact op
                via WhatsApp of telefoon.
              </p>
            </div>
            <Link
              href="/auto-verkopen"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-white/25 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
            >
              Uw huidige auto inruilen of verkopen?
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InventoryBrowser initialCars={cars} />
        </div>
      </section>

      <section className="border-t border-neutral-200 bg-[#f4f5f7] py-14 lg:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <FinancingCalculator editablePrice />
        </div>
      </section>
    </div>
  );
}
