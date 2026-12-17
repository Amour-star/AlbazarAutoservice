import Link from "next/link";
import { MapPin, Mail, Phone, Clock, ExternalLink } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "../lib/businessInfo";
import { SERVICE_CATEGORIES } from "../lib/servicesCatalog";
import { SEO_PAGES } from "../lib/seoPagesData";

export default function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#0b0c0e] pb-20 text-neutral-300 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand & Location */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-white"
            >
              <img
                src={BUSINESS.logo}
                alt="Albazar Autoservice Breda"
                className="h-9 w-9 rounded object-cover ring-1 ring-white/15"
              />
              <span>{BUSINESS.name}</span>
            </Link>
            <p className="text-sm leading-relaxed text-neutral-400">
              Uw betrouwbare RDW-erkende autobedrijf aan Hazeldonk in Breda voor
              occasionverkoop, onderhoud, schadeherstel, detailing en import/export.
            </p>
            <div className="pt-1">
              <img
                src={BUSINESS.rdwLogo}
                alt="RDW Erkend autobedrijf"
                loading="lazy"
                className="h-11 w-auto rounded bg-white/95 px-2.5 py-1 object-contain"
              />
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h2 className="font-display text-sm font-semibold text-white">
              Diensten
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICE_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/diensten/${cat.slug}`}
                    className="text-neutral-400 transition-colors hover:text-white"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/diensten"
                  className="text-neutral-300 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white"
                >
                  Alle diensten bekijken
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Actions */}
          <div>
            <h2 className="font-display text-sm font-semibold text-white">
              Direct regelen
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/autos"
                  className="text-neutral-400 transition-colors hover:text-white"
                >
                  Actuele voorraad auto&apos;s
                </Link>
              </li>
              <li>
                <Link
                  href="/afspraak"
                  className="text-neutral-400 transition-colors hover:text-white"
                >
                  Online afspraak aanvragen
                </Link>
              </li>
              <li>
                <Link
                  href="/schade-offerte"
                  className="text-neutral-400 transition-colors hover:text-white"
                >
                  Gratis schade offerte
                </Link>
              </li>
              <li>
                <Link
                  href="/auto-verkopen"
                  className="text-neutral-400 transition-colors hover:text-white"
                >
                  Auto verkopen
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-neutral-400 transition-colors hover:text-white"
                >
                  Contact & route
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Verified Contact Details */}
          <div>
            <h2 className="font-display text-sm font-semibold text-white">
              Contact & Openingstijden
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-neutral-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-neutral-500" />
                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  {BUSINESS.address.full}
                </a>
              </li>
              <li className="flex items-start gap-2.5 tabular-nums">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-neutral-500" />
                <span>{BUSINESS.openingHoursDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-neutral-500" />
                <div className="flex flex-col gap-1 tabular-nums">
                  {BUSINESS.phones.map((phone) => (
                    <a
                      key={phone.tel}
                      href={`tel:${phone.tel}`}
                      className="text-neutral-300 transition-colors hover:text-white"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-neutral-500" />
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="text-neutral-300 transition-colors hover:text-white"
                >
                  {BUSINESS.email}
                </a>
              </li>
            </ul>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium text-neutral-400">
              <a
                href={buildWhatsAppUrl("Hallo Albazar Autoservice, ik heb een vraag.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-white"
              >
                WhatsApp <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={BUSINESS.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-white"
              >
                Instagram <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={BUSINESS.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-white"
              >
                TikTok <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={BUSINESS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-white"
              >
                Google Maps <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Local SEO & Specialty Pages */}
        <div className="mt-12 border-t border-white/10 pt-7">
          <p className="text-xs font-medium text-neutral-500">
            Regio Breda & Nederland
          </p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-neutral-400">
            {SEO_PAGES.map((page) => (
              <Link
                key={page.slug}
                href={`/${page.slug}`}
                className="transition-colors hover:text-white"
              >
                {page.h1.split("—")[0].trim()}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Legal & Required Attribution */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-neutral-400 sm:flex-row sm:items-center">
          <p className="tabular-nums">
            © {currentYear} {BUSINESS.name} Breda. Alle rechten voorbehouden.
          </p>
          <p>
            {BUSINESS.attribution.prefix}{" "}
            <a
              href={BUSINESS.attribution.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-300 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
            >
              {BUSINESS.attribution.label}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
