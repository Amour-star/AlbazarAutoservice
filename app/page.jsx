import Link from "next/link";
import {
  ArrowRight,
  Camera,
  Check,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Wrench,
  Car,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { BUSINESS, buildWhatsAppUrl } from "./lib/businessInfo";
import { SERVICE_CATEGORIES } from "./lib/servicesCatalog";
import FeaturedVehiclesSection from "./components/FeaturedVehiclesSection";
import GoogleReviewsSection from "./components/GoogleReviewsSection";
import ContactForm from "./components/ContactForm";
import CopyAddressButton from "./components/CopyAddressButton";

export default function HomePage() {
  return (
    <div>
      {/* 1. Premium Hero Section */}
      <section className="relative overflow-hidden bg-[#0b0c0e] text-white">
        <div className="absolute inset-0">
          <img
            src="/images/editorial/hero-showroom.jpg"
            alt="Showroom en werkplaats van Albazar Autoservice in Breda"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b0c0e]/95 via-[#0b0c0e]/80 to-[#0b0c0e]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c0e] via-transparent to-[#0b0c0e]/30" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-neutral-300">
                Albazar Autoservice · Hazeldonk 6297, Breda
              </p>
              <h1 className="mt-3 font-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white">
                Uw betrouwbare autobedrijf in Breda
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg">
                Al jaren uw adres in Breda voor gecontroleerde occasions,
                vakkundig onderhoud, professioneel schadeherstel, car detailing en
                RDW-erkende import, export en autotransport.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/autos"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#b91c1c] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#991b1b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Bekijk onze auto&apos;s
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/afspraak"
                  className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-md border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15"
                >
                  Afspraak maken
                </Link>
              </div>

              {/* Direct Contact & WhatsApp strip */}
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/15 pt-6 text-sm text-neutral-300">
                <a
                  href={`tel:${BUSINESS.primaryPhoneTel}`}
                  className="inline-flex items-center gap-2 font-medium text-white transition-colors hover:text-neutral-200 tabular-nums"
                >
                  <Phone className="h-4 w-4 text-neutral-400" aria-hidden="true" />
                  {BUSINESS.primaryPhoneDisplay}
                </a>
                <a
                  href={buildWhatsAppUrl(
                    "Hallo Albazar Autoservice, ik heb een vraag via de website."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-white transition-colors hover:text-neutral-200"
                >
                  <FaWhatsapp
                    className="h-4 w-4 text-[#25D366]"
                    aria-hidden="true"
                  />
                  Direct via WhatsApp
                </a>
                <span className="inline-flex items-center gap-2 text-neutral-400 tabular-nums">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  {BUSINESS.openingHoursDisplay}
                </span>
              </div>
            </div>

            {/* Official RDW Erkend Plaque seamlessly framed into the Hero */}
            <div className="w-fit self-start rounded-xl border border-white/15 bg-[#0b0c0e]/75 p-2.5 shadow-2xl backdrop-blur-md lg:self-end">
              <div className="overflow-hidden rounded-lg bg-white">
                <img
                  src="/assets/aistudio/image_b51d0d7d.png"
                  alt="RDW Erkend autobedrijf Albazar Autoservice Breda"
                  className="h-auto w-44 object-contain sm:w-52 lg:w-60"
                />
              </div>
              <p className="mt-2 px-1 text-center text-[11px] font-medium tracking-wide text-neutral-300">
                Officieel RDW-erkend bedrijf · Breda
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust Bar Section */}
      <section
        aria-label="Zekerheden van Albazar Autoservice"
        className="border-b border-neutral-200 bg-white"
      >
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-neutral-200">
            <div className="flex items-center gap-4 lg:pr-6">
              <img
                src={BUSINESS.rdwLogo}
                alt="RDW Erkend"
                className="h-11 w-auto shrink-0 object-contain"
              />
              <div>
                <p className="font-display text-sm font-semibold text-[#111317]">
                  RDW Erkend
                </p>
                <p className="text-xs text-[#525866]">
                  Tenaamstelling, vrijwaring &amp; export
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 lg:px-6">
              <Wrench
                className="h-6 w-6 shrink-0 text-[#b91c1c]"
                aria-hidden="true"
              />
              <div>
                <p className="font-display text-sm font-semibold text-[#111317]">
                  Professionele werkplaats
                </p>
                <p className="text-xs text-[#525866]">
                  Onderhoud, diagnose, schade &amp; detailing
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 lg:px-6">
              <Car
                className="h-6 w-6 shrink-0 text-[#b91c1c]"
                aria-hidden="true"
              />
              <div>
                <p className="font-display text-sm font-semibold text-[#111317]">
                  Auto in- &amp; verkoop
                </p>
                <p className="text-xs text-[#525866]">
                  Betrouwbare occasions &amp; directe inkoop
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 lg:pl-6">
              <MapPin
                className="h-6 w-6 shrink-0 text-[#b91c1c]"
                aria-hidden="true"
              />
              <div>
                <p className="font-display text-sm font-semibold text-[#111317]">
                  Hazeldonk 6297, Breda
                </p>
                <p className="text-xs text-[#525866] tabular-nums">
                  Direct aan de A16 · {BUSINESS.openingHoursDisplay}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Section (4 Core Categories) */}
      <section
        id="diensten"
        aria-labelledby="services-heading"
        className="bg-[#f4f5f7] py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#b91c1c]">
                Specialismen onder één dak
              </p>
              <h2
                id="services-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111317] sm:text-4xl"
              >
                Vier complete afdelingen voor uw auto
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#525866]">
                Van periodiek onderhoud en carrosserieherstel tot lakverzorging
                en internationale exportdocumenten — overzichtelijk georganiseerd
                met één vast aanspreekpunt.
              </p>
            </div>
            <Link
              href="/diensten"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-neutral-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#111317] transition-colors hover:border-neutral-400 hover:bg-neutral-50"
            >
              Alle diensten bekijken
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {SERVICE_CATEGORIES.map((category) => (
              <article
                key={category.slug}
                className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
              >
                <Link
                  href={`/diensten/${category.slug}`}
                  className="relative block aspect-[16/10] w-full overflow-hidden bg-[#14161a]"
                >
                  <img
                    src={category.image}
                    alt={category.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                </Link>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-display text-sm font-semibold text-[#b91c1c] tabular-nums">
                      {category.number}.
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#111317] sm:text-2xl">
                      <Link
                        href={`/diensten/${category.slug}`}
                        className="transition-colors hover:text-[#b91c1c]"
                      >
                        {category.title}
                      </Link>
                    </h3>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#525866]">
                    {category.summary}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 gap-2 border-t border-neutral-100 pt-5 text-sm text-[#111317] sm:grid-cols-2">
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

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
                    <Link
                      href={`/diensten/${category.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111317] transition-colors hover:text-[#b91c1c]"
                    >
                      Meer over {category.shortTitle}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href={category.primaryCta.href}
                      className="inline-flex min-h-[40px] items-center justify-center whitespace-nowrap rounded-md border border-neutral-300 px-4 py-2 text-xs font-semibold text-[#111317] transition-colors hover:border-[#0b0c0e] hover:bg-[#0b0c0e] hover:text-white"
                    >
                      {category.primaryCta.label}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Vehicles Section */}
      <FeaturedVehiclesSection />

      {/* 5. Why Choose Albazar + Sell Your Car CTA */}
      <section
        aria-labelledby="why-albazar-heading"
        className="bg-[#0b0c0e] py-16 text-white lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-start">
            <div>
              <p className="text-sm font-medium text-red-400">
                Waarom kiezen voor Albazar
              </p>
              <h2
                id="why-albazar-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              >
                Flexibiliteit, eerlijkheid en betrouwbaarheid in Breda
              </h2>
              <p className="mt-4 text-base leading-relaxed text-neutral-300">
                Als familiebedrijf aan Hazeldonk 6297 behandelen wij elke auto
                met zorg en vakmanschap. U krijgt eerst eerlijk advies en een
                duidelijke prijsopgave, zodat u nooit voor onverwachte kosten
                komt te staan.
              </p>

              <div className="mt-8 rounded-xl border border-white/10 bg-[#14161a] p-6">
                <p className="font-display text-lg font-semibold text-white">
                  Wilt u uw huidige auto verkopen of inruilen?
                </p>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  Meld uw voertuig vrijblijvend aan met kenteken, gegevens en
                  foto&apos;s. Wij beoordelen uw auto persoonlijk en regelen bij
                  overeenkomst direct de RDW-vrijwaring.
                </p>
                <div className="mt-5">
                  <Link
                    href="/auto-verkopen"
                    className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-md bg-[#b91c1c] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#991b1b]"
                  >
                    Auto verkopen? Meld direct aan
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-[#14161a] p-6">
                <ShieldCheck
                  className="h-6 w-6 text-red-400"
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  Heldere prijsopgave vooraf
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  Wij overleggen elk onderhouds- of reparatieadvies eerst met u.
                  Pas na uw akkoord voeren wij werkzaamheden uit.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#14161a] p-6">
                <Wrench className="h-6 w-6 text-red-400" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  Ervaren allround team
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  Specialisten in mechanisch onderhoud, elektronische diagnose,
                  plaat- en spuitwerk én lakverzorging op één locatie.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#14161a] p-6">
                <Car className="h-6 w-6 text-red-400" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  Totaalpartner voor uw auto
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  Van aankoop en financieringsadvies tot exportdocumenten,
                  RDW-afhandeling en veilig autotransport in Nederland en Europa.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#14161a] p-6">
                <Clock className="h-6 w-6 text-red-400" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  Persoonlijke service, 7 dagen open
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  Geopend van maandag tot en met zondag (10:00 – 18:00), met
                  koffie en Wi-Fi in de wachtruimte en korte communicatielijnen.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Damage Quotation Section */}
      <section
        aria-labelledby="damage-quote-heading"
        className="bg-white py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-8 overflow-hidden rounded-2xl border border-neutral-200 bg-[#f4f5f7] lg:grid-cols-2">
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
              <p className="text-sm font-medium text-[#b91c1c]">
                Schadeherstel zonder omwegen
              </p>
              <h2
                id="damage-quote-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111317] sm:text-4xl"
              >
                Autoschade? Upload foto&apos;s voor een gratis offerte
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#525866]">
                Parkeerdeuk, lakschade, krassen of botsingsschade? U hoeft niet
                eerst langs te rijden voor een eerste inschatting. Stuur ons
                eenvoudig enkele foto&apos;s vanaf uw telefoon.
              </p>

              <ol className="mt-6 space-y-3 text-sm text-[#111317]">
                <li className="flex items-start gap-3">
                  <span className="font-display font-bold text-[#b91c1c] tabular-nums">
                    01.
                  </span>
                  <span>
                    Maak 2 tot 6 duidelijke foto&apos;s van de schade bij daglicht.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-display font-bold text-[#b91c1c] tabular-nums">
                    02.
                  </span>
                  <span>
                    Upload de foto&apos;s via ons formulier met een korte omschrijving.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-display font-bold text-[#b91c1c] tabular-nums">
                    03.
                  </span>
                  <span>
                    Onze schadeherstellers beoordelen de foto&apos;s en nemen contact
                    op met een heldere offerte en planning.
                  </span>
                </li>
              </ol>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/schade-offerte"
                  className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-md bg-[#b91c1c] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#991b1b]"
                >
                  <Camera className="h-4 w-4" aria-hidden="true" />
                  Gratis offerte aanvragen
                </Link>
                <Link
                  href="/diensten/schadeherstel-en-carrosserie"
                  className="inline-flex min-h-[48px] items-center whitespace-nowrap rounded-md border border-neutral-300 bg-white px-5 py-3 text-sm font-semibold text-[#111317] transition-colors hover:bg-neutral-50"
                >
                  Bekijk herstelmethodes
                </Link>
              </div>
            </div>

            <div className="relative min-h-[280px] bg-[#14161a] lg:h-full">
              <img
                src="/images/editorial/schadeherstel-carrosserie.jpg"
                alt="Professionele spuitcabine voor autoschadeherstel bij Albazar Autoservice Breda"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. Google Reviews Section */}
      <GoogleReviewsSection />

      {/* 8. Contact & Location Section */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="border-t border-neutral-200 bg-white py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#b91c1c]">
              Contact &amp; Locatie
            </p>
            <h2
              id="contact-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111317] sm:text-4xl"
            >
              Neem direct contact op of bezoek ons in Breda
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#525866]">
              Bel één van onze directe nummers, stuur een WhatsApp-bericht of
              gebruik het contactformulier. Wij helpen u graag verder.
            </p>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.15fr]">
            {/* Left: Verified Contact Info + Map */}
            <div className="space-y-6">
              <div className="rounded-xl border border-neutral-200 bg-[#f4f5f7] p-6">
                <dl className="space-y-5 text-sm">
                  <div>
                    <dt className="flex items-center gap-2 font-display font-semibold text-[#111317]">
                      <MapPin
                        className="h-4 w-4 text-[#b91c1c]"
                        aria-hidden="true"
                      />
                      Adres
                    </dt>
                    <dd className="mt-1.5 text-[#525866]">
                      <p className="font-medium text-[#111317]">
                        {BUSINESS.address.full}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-4">
                        <a
                          href={BUSINESS.googleMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#b91c1c] hover:underline"
                        >
                          Route in Google Maps
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                        <CopyAddressButton />
                      </div>
                    </dd>
                  </div>

                  <div className="border-t border-neutral-200 pt-5">
                    <dt className="flex items-center gap-2 font-display font-semibold text-[#111317]">
                      <Clock
                        className="h-4 w-4 text-[#b91c1c]"
                        aria-hidden="true"
                      />
                      Openingstijden
                    </dt>
                    <dd className="mt-1.5 text-[#111317] tabular-nums">
                      {BUSINESS.openingHoursDisplay}
                    </dd>
                  </div>

                  <div className="border-t border-neutral-200 pt-5">
                    <dt className="flex items-center gap-2 font-display font-semibold text-[#111317]">
                      <Phone
                        className="h-4 w-4 text-[#b91c1c]"
                        aria-hidden="true"
                      />
                      Telefoonnummers
                    </dt>
                    <dd className="mt-2 flex flex-col gap-2 tabular-nums">
                      {BUSINESS.phones.map((phone) => (
                        <div
                          key={phone.tel}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-neutral-200 bg-white px-3.5 py-2"
                        >
                          <a
                            href={`tel:${phone.tel}`}
                            className="font-semibold text-[#111317] hover:text-[#b91c1c]"
                          >
                            {phone.display}
                          </a>
                          <a
                            href={buildWhatsAppUrl(
                              "Hallo Albazar Autoservice, ik heb een vraag.",
                              phone.whatsapp
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`WhatsApp naar ${phone.display}`}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#525866] hover:text-[#111317]"
                          >
                            <FaWhatsapp
                              className="h-3.5 w-3.5 text-[#25D366]"
                              aria-hidden="true"
                            />
                            WhatsApp
                          </a>
                        </div>
                      ))}
                    </dd>
                  </div>

                  <div className="border-t border-neutral-200 pt-5">
                    <dt className="flex items-center gap-2 font-display font-semibold text-[#111317]">
                      <Mail
                        className="h-4 w-4 text-[#b91c1c]"
                        aria-hidden="true"
                      />
                      E-mail
                    </dt>
                    <dd className="mt-1.5">
                      <a
                        href={`mailto:${BUSINESS.email}`}
                        className="font-medium text-[#111317] underline decoration-neutral-300 underline-offset-4 hover:text-[#b91c1c]"
                      >
                        {BUSINESS.email}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Google Maps Embed */}
              <div className="overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100">
                <iframe
                  title="Locatie Albazar Autoservice Hazeldonk 6297 Breda"
                  src={BUSINESS.googleMapsEmbedUrl}
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-60 w-full border-0"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-neutral-200 bg-[#f4f5f7] px-4 py-2.5 text-xs">
                  <span className="font-medium text-[#111317]">
                    {BUSINESS.address.full} · Direct aan de A16
                  </span>
                  <a
                    href={BUSINESS.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#b91c1c] hover:underline"
                  >
                    Route in Google Maps
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="rounded-xl border border-neutral-200 bg-white p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-[#111317]">
                Stuur ons een bericht
              </h3>
              <p className="mt-1.5 text-sm text-[#525866]">
                Heeft u een vraag over een occasion, onderhoud, schadeherstel of
                export? Vul uw gegevens in en wij reageren snel.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
