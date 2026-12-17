import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Breadcrumbs from "../components/Breadcrumbs";
import ContactForm from "../components/ContactForm";
import CopyAddressButton from "../components/CopyAddressButton";
import { BUSINESS, SITE_URL, buildWhatsAppUrl } from "../lib/businessInfo";

export const metadata = {
  title: "Contact & Route | Hazeldonk 6297 Breda | Albazar Autoservice",
  description:
    "Neem contact op met Albazar Autoservice aan Hazeldonk 6297, 4836LG Breda. Bekijk openingstijden (Ma–Zo 10:00–18:00), telefoonnummers, WhatsApp en route.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact & Route | Albazar Autoservice Breda",
    description:
      "Hazeldonk 6297, 4836LG Breda. Dagelijks geopend van 10:00 tot 18:00.",
    url: `${SITE_URL}/contact`,
  },
};

export default function ContactPage() {
  return (
    <div>
      <section className="bg-[#0b0c0e] py-14 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            dark
            items={[
              { name: "Home", href: "/" },
              { name: "Contact", href: "/contact" },
            ]}
          />
          <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Contact &amp; Locatie in Breda
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-300">
            Heeft u vragen over een occasion, onderhoud, schadeherstel, export of
            transport? U bereikt ons rechtstreeks per telefoon, WhatsApp, e-mail
            of op locatie aan Hazeldonk 6297.
          </p>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr]">
            <div className="space-y-6">
              <div className="rounded-xl border border-neutral-200 bg-[#f4f5f7] p-6 sm:p-7">
                <dl className="space-y-5 text-sm">
                  <div>
                    <dt className="flex items-center gap-2 font-display font-semibold text-[#111317]">
                      <MapPin className="h-4 w-4 text-[#b91c1c]" aria-hidden="true" />
                      Bezoekadres
                    </dt>
                    <dd className="mt-1.5">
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
                          Open in Google Maps
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                        <CopyAddressButton />
                      </div>
                    </dd>
                  </div>

                  <div className="border-t border-neutral-200 pt-5">
                    <dt className="flex items-center gap-2 font-display font-semibold text-[#111317]">
                      <Clock className="h-4 w-4 text-[#b91c1c]" aria-hidden="true" />
                      Openingstijden
                    </dt>
                    <dd className="mt-1.5 font-medium text-[#111317] tabular-nums">
                      {BUSINESS.openingHoursDisplay}
                    </dd>
                  </div>

                  <div className="border-t border-neutral-200 pt-5">
                    <dt className="flex items-center gap-2 font-display font-semibold text-[#111317]">
                      <Phone className="h-4 w-4 text-[#b91c1c]" aria-hidden="true" />
                      Telefoon &amp; WhatsApp
                    </dt>
                    <dd className="mt-2 space-y-2 tabular-nums">
                      {BUSINESS.phones.map((phone) => (
                        <div
                          key={phone.tel}
                          className="flex items-center justify-between rounded-md border border-neutral-200 bg-white px-3.5 py-2.5"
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
                      <Mail className="h-4 w-4 text-[#b91c1c]" aria-hidden="true" />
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

              <div className="overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100">
                <iframe
                  title="Google Maps locatie Albazar Autoservice Hazeldonk 6297 Breda"
                  src={BUSINESS.googleMapsEmbedUrl}
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-64 w-full border-0"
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

            <div className="rounded-xl border border-neutral-200 bg-white p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-[#111317]">
                Stuur een bericht
              </h2>
              <p className="mt-2 text-sm text-[#525866]">
                Vul het formulier in en wij nemen zo spoedig mogelijk contact met
                u op.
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
