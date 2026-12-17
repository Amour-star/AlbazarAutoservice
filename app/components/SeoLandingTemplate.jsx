import Link from "next/link";
import { ArrowRight, Check, MapPin, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Breadcrumbs from "./Breadcrumbs";
import FaqAccordion from "./FaqAccordion";
import JsonLd from "./JsonLd";
import {
  BUSINESS,
  buildFaqJsonLd,
  buildWhatsAppUrl,
} from "../lib/businessInfo";

export default function SeoLandingTemplate({ page }) {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.h1,
    description: page.seoDescription,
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
    areaServed: [
      { "@type": "City", name: "Breda" },
      { "@type": "Country", name: "Nederland" },
    ],
  };

  return (
    <div>
      <JsonLd data={serviceSchema} />
      {page.faqs?.length > 0 && <JsonLd data={buildFaqJsonLd(page.faqs)} />}

      {/* Hero */}
      <section className="bg-[#0b0c0e] py-14 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            dark
            items={[
              { name: "Home", href: "/" },
              { name: page.h1.split("—")[0].trim(), href: `/${page.slug}` },
            ]}
          />

          <div className="mt-6 grid items-stretch gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div className="flex flex-col justify-center">
              <p className="text-sm font-medium text-red-400">{page.kicker}</p>
              <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                {page.h1}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-neutral-300 sm:text-lg">
                {page.heroLead}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={page.primaryCta.href}
                  className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-md bg-[#b91c1c] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#991b1b]"
                >
                  {page.primaryCta.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                {page.secondaryCta && (
                  <Link
                    href={page.secondaryCta.href}
                    className="inline-flex min-h-[48px] items-center whitespace-nowrap rounded-md border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
                  >
                    {page.secondaryCta.label}
                  </Link>
                )}
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#14161a]">
              <img
                src={page.image}
                alt={page.imageAlt}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Highlights */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.45fr_1fr] lg:items-start">
            <div className="space-y-8">
              {page.sections.map((section) => (
                <div key={section.heading}>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-[#111317]">
                    {section.heading}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#525866]">
                    {section.body}
                  </p>
                </div>
              ))}

              <div className="rounded-xl border border-neutral-200 bg-[#f4f5f7] p-6">
                <h3 className="font-display text-lg font-bold text-[#111317]">
                  Waarom kiezen voor Albazar Autoservice?
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#111317]">
                  {page.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#b91c1c]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Conversion Sidebar */}
            <aside className="space-y-6 rounded-xl border border-neutral-200 bg-[#0b0c0e] p-6 text-white sm:p-7">
              <div>
                <p className="text-xs font-medium text-red-400">
                  Direct schakelen
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-white">
                  Albazar Autoservice Breda
                </h2>
                <p className="mt-2 text-sm text-neutral-300">
                  {BUSINESS.address.full} · {BUSINESS.openingHoursDisplay}
                </p>
              </div>

              <div className="space-y-2.5">
                <Link
                  href={page.primaryCta.href}
                  className="inline-flex min-h-[46px] w-full items-center justify-center rounded-md bg-[#b91c1c] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#991b1b]"
                >
                  {page.primaryCta.label}
                </Link>
                <a
                  href={buildWhatsAppUrl(page.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/15"
                >
                  <FaWhatsapp className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                  Direct via WhatsApp
                </a>
              </div>

              <div className="border-t border-white/10 pt-5 text-sm">
                <p className="text-xs font-medium text-neutral-400">
                  Telefoonnummers
                </p>
                <div className="mt-2 space-y-1.5 tabular-nums">
                  {BUSINESS.phones.map((phone) => (
                    <a
                      key={phone.tel}
                      href={`tel:${phone.tel}`}
                      className="flex items-center gap-2 text-neutral-200 hover:text-white"
                    >
                      <Phone className="h-3.5 w-3.5 text-neutral-400" aria-hidden="true" />
                      {phone.display}
                    </a>
                  ))}
                </div>
                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs text-neutral-300 underline decoration-white/30 underline-offset-4 hover:text-white"
                >
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  Route in Google Maps
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* FAQs & Internal Links */}
      {page.faqs?.length > 0 && (
        <section className="border-t border-neutral-200 bg-[#f4f5f7] py-14 lg:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#111317] sm:text-3xl">
              Veelgestelde vragen
            </h2>
            <div className="mt-8 rounded-xl border border-neutral-200 bg-white px-6">
              <FaqAccordion faqs={page.faqs} />
            </div>

            {page.relatedLinks?.length > 0 && (
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                <span className="font-semibold text-[#111317]">
                  Bekijk ook:
                </span>
                {page.relatedLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-[#525866] underline decoration-neutral-300 underline-offset-4 hover:text-[#b91c1c]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
