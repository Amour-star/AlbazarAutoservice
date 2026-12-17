import { Camera, Check, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Breadcrumbs from "../components/Breadcrumbs";
import DamageQuoteForm from "../components/DamageQuoteForm";
import { BUSINESS, SITE_URL, buildWhatsAppUrl } from "../lib/businessInfo";

export const metadata = {
  title: "Gratis Schade Offerte Aanvragen | Albazar Autoservice Breda",
  description:
    "Autoschade in Breda? Upload eenvoudig foto's van uw kras, deuk of carrosserieschade en ontvang een vrijblijvende prijsopgave van Albazar Autoservice.",
  alternates: { canonical: "/schade-offerte" },
  openGraph: {
    title: "Gratis Schade Offerte Aanvragen | Albazar Autoservice Breda",
    description:
      "Stuur foto's van uw autoschade en ontvang snel een transparante prijsindicatie.",
    url: `${SITE_URL}/schade-offerte`,
  },
};

export default function DamageQuotePage() {
  return (
    <div>
      <section className="bg-[#0b0c0e] py-14 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            dark
            items={[
              { name: "Home", href: "/" },
              { name: "Schade offerte", href: "/schade-offerte" },
            ]}
          />
          <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Gratis schade offerte aanvragen
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-300">
            Upload foto&apos;s van uw lakschade, deuk of botsingsschade. Onze
            carrosseriespecialisten beoordelen uw aanvraag en geven een heldere,
            vrijblijvende prijsindicatie.
          </p>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-start">
            <div className="rounded-xl border border-neutral-200 bg-white p-6 sm:p-8">
              <DamageQuoteForm />
            </div>

            <aside className="space-y-6 rounded-xl border border-neutral-200 bg-[#f4f5f7] p-6 sm:p-7">
              <div>
                <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#111317]">
                  <Camera className="h-5 w-5 text-[#b91c1c]" aria-hidden="true" />
                  Tips voor de beste schadefoto&apos;s
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#525866]">
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#b91c1c]" aria-hidden="true" />
                    <span>Maak foto&apos;s bij daglicht zonder harde reflecties.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#b91c1c]" aria-hidden="true" />
                    <span>
                      Voeg minimaal één overzichtsfoto toe zodat het volledige
                      paneel zichtbaar is.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#b91c1c]" aria-hidden="true" />
                    <span>
                      Maak een close-up vanuit een schuine hoek bij deuken of
                      krassen.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="border-t border-neutral-200 pt-5">
                <p className="font-display text-sm font-semibold text-[#111317]">
                  Foto&apos;s liever via WhatsApp sturen?
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#525866]">
                  U kunt schadefoto&apos;s ook rechtstreeks via WhatsApp naar ons
                  schadeteam sturen.
                </p>
                <a
                  href={buildWhatsAppUrl(
                    "Hallo Albazar Autoservice, ik wil graag foto's sturen voor een schade offerte."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#0b0c0e] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1e2128]"
                >
                  <FaWhatsapp className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                  Stuur foto&apos;s via WhatsApp
                </a>
                <a
                  href={`tel:${BUSINESS.primaryPhoneTel}`}
                  className="mt-2.5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-neutral-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#111317] hover:bg-neutral-50 tabular-nums"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Bel {BUSINESS.primaryPhoneDisplay}
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
