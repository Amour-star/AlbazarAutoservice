import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Breadcrumbs from "../components/Breadcrumbs";
import { SERVICE_CATEGORIES } from "../lib/servicesCatalog";
import { SITE_URL } from "../lib/businessInfo";

export const metadata = {
  title: "Diensten | Onderhoud, Schadeherstel, Detailing & Import | Albazar Breda",
  description:
    "Bekijk alle autodiensten van Albazar Autoservice in Breda: onderhoud & reparatie, schadeherstel & carrosserie, car detailing & styling, en auto import, export & transport.",
  alternates: { canonical: "/diensten" },
  openGraph: {
    title: "Diensten | Albazar Autoservice Breda",
    description:
      "Vier gespecialiseerde auto-afdelingen onder één dak aan Hazeldonk 6297 in Breda.",
    url: `${SITE_URL}/diensten`,
  },
};

export default function ServicesOverviewPage() {
  return (
    <div>
      {/* Dark Page Header */}
      <section className="bg-[#0b0c0e] py-14 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            dark
            items={[
              { name: "Home", href: "/" },
              { name: "Diensten", href: "/diensten" },
            ]}
          />
          <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Onze autodiensten in Breda
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-300">
            Alle zorg voor uw voertuig onder één dak aan Hazeldonk 6297. Kies een
            categorie voor uitgebreide informatie, veelgestelde vragen en direct
            contact.
          </p>
        </div>
      </section>

      {/* Categories List */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {SERVICE_CATEGORIES.map((category, idx) => (
            <article
              key={category.slug}
              className="grid items-stretch gap-8 overflow-hidden rounded-2xl border border-neutral-200 bg-[#f4f5f7] lg:grid-cols-2"
            >
              <div
                className={`relative min-h-[260px] bg-[#14161a] lg:h-full ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <img
                  src={category.image}
                  alt={category.imageAlt}
                  loading={idx === 0 ? "eager" : "lazy"}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-center p-7 sm:p-10">
                <p className="font-display text-sm font-semibold text-[#b91c1c] tabular-nums">
                  {category.number}. Categorie
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#111317] sm:text-3xl">
                  {category.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#525866]">
                  {category.summary}
                </p>

                <ul className="mt-6 grid gap-2.5 text-sm text-[#111317] sm:grid-cols-2">
                  {category.services.map((srv) => (
                    <li key={srv.name} className="flex items-center gap-2">
                      <Check
                        className="h-4 w-4 shrink-0 text-[#b91c1c]"
                        aria-hidden="true"
                      />
                      <span>{srv.name}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href={`/diensten/${category.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-md bg-[#0b0c0e] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e2128]"
                  >
                    Bekijk alle details
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={category.primaryCta.href}
                    className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-md bg-[#b91c1c] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#991b1b]"
                  >
                    {category.primaryCta.label}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
