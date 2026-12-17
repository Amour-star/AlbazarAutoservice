import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Breadcrumbs from "../../components/Breadcrumbs";
import FaqAccordion from "../../components/FaqAccordion";
import JsonLd from "../../components/JsonLd";
import {
  SERVICE_CATEGORIES,
  getServiceCategoryBySlug,
} from "../../lib/servicesCatalog";
import {
  BUSINESS,
  SITE_URL,
  buildFaqJsonLd,
  buildWhatsAppUrl,
} from "../../lib/businessInfo";

export function generateStaticParams() {
  return SERVICE_CATEGORIES.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = getServiceCategoryBySlug(slug);
  if (!category) return {};

  return {
    title: category.seo.title,
    description: category.seo.description,
    alternates: { canonical: `/diensten/${category.slug}` },
    openGraph: {
      title: category.seo.title,
      description: category.seo.description,
      url: `${SITE_URL}/diensten/${category.slug}`,
      images: [
        {
          url: category.image,
          width: 1200,
          height: 900,
          alt: category.imageAlt,
        },
      ],
    },
  };
}

export default async function ServiceCategoryPage({ params }) {
  const { slug } = await params;
  const category = getServiceCategoryBySlug(slug);
  if (!category) notFound();

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: category.title,
    description: category.summary,
    serviceType: category.title,
    provider: {
      "@type": "AutoRepair",
      name: BUSINESS.name,
      url: BUSINESS.url,
      telephone: BUSINESS.primaryPhoneTel,
      address: {
        "@type": "PostalAddress",
        streetAddress: BUSINESS.address.street,
        postalCode: BUSINESS.address.postalCode,
        addressLocality: BUSINESS.address.city,
        addressCountry: BUSINESS.address.countryCode,
      },
    },
    areaServed: {
      "@type": "City",
      name: "Breda",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: category.title,
      itemListElement: category.services.map((srv) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: srv.name,
          description: srv.description,
        },
      })),
    },
  };

  const otherCategories = SERVICE_CATEGORIES.filter(
    (c) => c.slug !== category.slug
  );

  return (
    <div>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={buildFaqJsonLd(category.faqs)} />

      {/* Category Hero */}
      <section className="bg-[#0b0c0e] py-14 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            dark
            items={[
              { name: "Home", href: "/" },
              { name: "Diensten", href: "/diensten" },
              { name: category.title, href: `/diensten/${category.slug}` },
            ]}
          />

          <div className="mt-6 grid items-stretch gap-10 lg:grid-cols-[1.15fr_1fr]">
            <div className="flex flex-col justify-center">
              <p className="text-sm font-medium text-red-400 tabular-nums">
                {category.number}. Albazar Autoservice Breda
              </p>
              <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                {category.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-neutral-300 sm:text-lg">
                {category.intro}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={category.primaryCta.href}
                  className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-md bg-[#b91c1c] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#991b1b]"
                >
                  {category.primaryCta.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={buildWhatsAppUrl(category.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-md border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
                >
                  <FaWhatsapp
                    className="h-4 w-4 text-[#25D366]"
                    aria-hidden="true"
                  />
                  Vraag via WhatsApp
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#14161a]">
              <img
                src={category.image}
                alt={category.imageAlt}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Services Grid */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#111317] sm:text-3xl">
              Wat valt onder {category.title.toLowerCase()}?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#525866]">
              {category.tagline}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {category.services.map((srv, idx) => (
              <div
                key={srv.name}
                className="rounded-xl border border-neutral-200 bg-[#f4f5f7] p-6"
              >
                <span className="font-display text-xs font-semibold text-[#b91c1c] tabular-nums">
                  0{idx + 1}.
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#111317]">
                  {srv.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#525866]">
                  {srv.description}
                </p>
              </div>
            ))}
          </div>

          {/* Why Albazar Benefits + Direct Action Card */}
          <div className="mt-14 grid gap-8 rounded-2xl border border-neutral-200 bg-[#0b0c0e] p-7 text-white sm:p-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                Uw voordeel bij Albazar Autoservice
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-neutral-300">
                {category.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-red-400"
                      aria-hidden="true"
                    />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#14161a] p-6">
              <p className="font-display text-lg font-semibold text-white">
                Direct overleggen of inplannen?
              </p>
              <p className="mt-2 text-sm text-neutral-300">
                Wij helpen u graag persoonlijk verder aan Hazeldonk 6297 in
                Breda ({BUSINESS.openingHoursDisplay}).
              </p>
              <div className="mt-5 flex flex-col gap-2.5">
                <Link
                  href={category.primaryCta.href}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#b91c1c] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#991b1b]"
                >
                  {category.primaryCta.label}
                </Link>
                <a
                  href={`tel:${BUSINESS.primaryPhoneTel}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-white/20 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10 tabular-nums"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Bel {BUSINESS.primaryPhoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="border-t border-neutral-200 bg-[#f4f5f7] py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#111317] sm:text-3xl">
            Veelgestelde vragen over {category.title.toLowerCase()}
          </h2>
          <div className="mt-8 rounded-xl border border-neutral-200 bg-white px-6">
            <FaqAccordion faqs={category.faqs} />
          </div>

          {/* Internal SEO & Other Service Links */}
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <span className="font-semibold text-[#111317]">
              Gerelateerde pagina&apos;s:
            </span>
            {category.relatedSeoLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[#525866] underline decoration-neutral-300 underline-offset-4 hover:text-[#b91c1c]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Other Categories Strip */}
      <section className="border-t border-neutral-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-xl font-bold text-[#111317]">
            Overige diensten van Albazar Autoservice
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {otherCategories.map((other) => (
              <Link
                key={other.slug}
                href={`/diensten/${other.slug}`}
                className="group rounded-xl border border-neutral-200 bg-[#f4f5f7] p-5 transition-colors hover:border-neutral-300 hover:bg-white"
              >
                <span className="text-xs font-semibold text-[#b91c1c] tabular-nums">
                  {other.number}.
                </span>
                <h3 className="mt-1 font-display text-base font-bold text-[#111317] group-hover:text-[#b91c1c]">
                  {other.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#525866]">
                  {other.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
