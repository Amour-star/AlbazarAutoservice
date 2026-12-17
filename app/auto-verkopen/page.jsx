import { Check, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Breadcrumbs from "../components/Breadcrumbs";
import SellCarForm from "../components/SellCarForm";
import { BUSINESS, SITE_URL, buildWhatsAppUrl } from "../lib/businessInfo";

export const metadata = {
  title: "Auto Verkopen? | Direct & Betrouwbaar | Albazar Breda",
  description:
    "Uw auto verkopen in Breda of Nederland? Meld uw auto vrijblijvend aan bij RDW-erkend autobedrijf Albazar Autoservice met kenteken, gegevens en foto's.",
  alternates: { canonical: "/auto-verkopen" },
  openGraph: {
    title: "Auto Verkopen? | Albazar Autoservice Breda",
    description:
      "Vrijblijvende beoordeling, eerlijke afhandeling en direct RDW-vrijwaringsbewijs.",
    url: `${SITE_URL}/auto-verkopen`,
  },
};

export default function SellCarPage() {
  return (
    <div>
      <section className="bg-[#0b0c0e] py-14 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            dark
            items={[
              { name: "Home", href: "/" },
              { name: "Auto verkopen", href: "/auto-verkopen" },
            ]}
          />
          <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Auto verkopen?
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-300">
            Meld uw auto vrijblijvend aan bij RDW-erkend autobedrijf Albazar
            Autoservice in Breda. Wij beoordelen elk voertuig persoonlijk en
            zorgen bij overeenkomst voor snelle afhandeling en directe
            RDW-vrijwaring.
          </p>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.45fr_1fr] lg:items-start">
            <div className="rounded-xl border border-neutral-200 bg-white p-6 sm:p-8">
              <SellCarForm />
            </div>

            <aside className="space-y-6 rounded-xl border border-neutral-200 bg-[#f4f5f7] p-6 sm:p-7">
              <div>
                <h2 className="font-display text-lg font-bold text-[#111317]">
                  Zo werkt verkopen aan Albazar
                </h2>
                <ol className="mt-4 space-y-3 text-sm text-[#525866]">
                  <li className="flex items-start gap-2.5">
                    <span className="font-display font-bold text-[#b91c1c] tabular-nums">
                      01.
                    </span>
                    <span>
                      Vul uw kenteken, voertuiggegevens en eventueel enkele
                      foto&apos;s in.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="font-display font-bold text-[#b91c1c] tabular-nums">
                      02.
                    </span>
                    <span>
                      Onze inkoper bekijkt uw auto persoonlijk en neemt contact
                      op met een eerlijk voorstel.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="font-display font-bold text-[#b91c1c] tabular-nums">
                      03.
                    </span>
                    <span>
                      Bij akkoord regelen wij de overdracht en het officiële
                      RDW-vrijwaringsbewijs direct op locatie in Breda.
                    </span>
                  </li>
                </ol>
              </div>

              <div className="border-t border-neutral-200 pt-5">
                <ul className="space-y-2 text-sm text-[#111317]">
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#b91c1c]" aria-hidden="true" />
                    <span>100% vrijblijvende aanvraag</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#b91c1c]" aria-hidden="true" />
                    <span>Direct RDW-vrijwaringsbewijs</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#b91c1c]" aria-hidden="true" />
                    <span>Ook inruil op onze occasions mogelijk</span>
                  </li>
                </ul>
              </div>

              <div className="border-t border-neutral-200 pt-5">
                <img
                  src={BUSINESS.rdwLogo}
                  alt="RDW Erkend"
                  className="h-10 w-auto object-contain"
                />
                <div className="mt-4 flex flex-col gap-2.5">
                  <a
                    href={buildWhatsAppUrl(
                      "Hallo Albazar Autoservice, ik wil graag mijn auto verkopen en de gegevens doorsturen."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#0b0c0e] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1e2128]"
                  >
                    <FaWhatsapp className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                    Aanbieden via WhatsApp
                  </a>
                  <a
                    href={`tel:${BUSINESS.primaryPhoneTel}`}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-neutral-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#111317] hover:bg-neutral-50 tabular-nums"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Bel {BUSINESS.primaryPhoneDisplay}
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
