import { Clock, MapPin, Phone, ShieldCheck } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Breadcrumbs from "../components/Breadcrumbs";
import AppointmentForm from "../components/AppointmentForm";
import { BUSINESS, SITE_URL, buildWhatsAppUrl } from "../lib/businessInfo";

export const metadata = {
  title: "Afspraak Aanvragen | Werkplaats & Showroom | Albazar Breda",
  description:
    "Vraag eenvoudig online een afspraak aan bij Albazar Autoservice in Breda voor onderhoud, reparatie, airco, banden, export of een proefrit.",
  alternates: { canonical: "/afspraak" },
  openGraph: {
    title: "Online Afspraak Aanvragen | Albazar Autoservice Breda",
    description:
      "Plan eenvoudig uw werkplaatsbezoek of bezichtiging aan Hazeldonk 6297 in Breda.",
    url: `${SITE_URL}/afspraak`,
  },
};

export default async function AppointmentPage({ searchParams }) {
  const sp = (await searchParams) || {};
  const defaultService = typeof sp.dienst === "string" ? sp.dienst : "";
  const defaultVehicle = typeof sp.auto === "string" ? sp.auto : "";

  return (
    <div>
      <section className="bg-[#0b0c0e] py-14 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            dark
            items={[
              { name: "Home", href: "/" },
              { name: "Afspraak aanvragen", href: "/afspraak" },
            ]}
          />
          <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Online afspraak aanvragen
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-300">
            Geef uw voorkeursdatum, tijdstip en gewenste dienst door. Wij nemen
            persoonlijk contact met u op om uw afspraak definitief te bevestigen.
          </p>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-start">
            <div className="rounded-xl border border-neutral-200 bg-white p-6 sm:p-8">
              <AppointmentForm
                defaultService={defaultService}
                defaultVehicle={defaultVehicle}
              />
            </div>

            <aside className="space-y-6 rounded-xl border border-neutral-200 bg-[#f4f5f7] p-6 sm:p-7">
              <div>
                <h2 className="font-display text-lg font-bold text-[#111317]">
                  Goed om te weten
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-[#525866]">
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#b91c1c]"
                      aria-hidden="true"
                    />
                    <span>
                      U krijgt vooraf een duidelijke prijsopgave voordat wij
                      reparaties uitvoeren.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#b91c1c]"
                      aria-hidden="true"
                    />
                    <span className="tabular-nums">
                      Openingstijden: {BUSINESS.openingHoursDisplay}.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#b91c1c]"
                      aria-hidden="true"
                    />
                    <span>Locatie: {BUSINESS.address.full}.</span>
                  </li>
                </ul>
              </div>

              <div className="border-t border-neutral-200 pt-5">
                <p className="font-display text-sm font-semibold text-[#111317]">
                  Liever direct iemand spreken?
                </p>
                <div className="mt-3 space-y-2 text-sm tabular-nums">
                  {BUSINESS.phones.map((phone) => (
                    <a
                      key={phone.tel}
                      href={`tel:${phone.tel}`}
                      className="flex items-center gap-2 font-medium text-[#111317] hover:text-[#b91c1c]"
                    >
                      <Phone className="h-4 w-4 text-neutral-500" aria-hidden="true" />
                      {phone.display}
                    </a>
                  ))}
                </div>
                <a
                  href={buildWhatsAppUrl(
                    "Hallo Albazar Autoservice, ik wil graag een afspraak inplannen."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#0b0c0e] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1e2128]"
                >
                  <FaWhatsapp className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                  Plan via WhatsApp
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
