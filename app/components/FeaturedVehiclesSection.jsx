"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import VehicleCard from "./VehicleCard";
import { BUSINESS, buildWhatsAppUrl } from "../lib/businessInfo";

export default function FeaturedVehiclesSection() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/cars")
      .then((res) => {
        if (!res.ok) throw new Error("fetch failed");
        return res.json();
      })
      .then((data) => {
        if (!active) return;
        setCars(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const featured = cars.slice(0, 6);

  return (
    <section
      id="autos"
      aria-labelledby="featured-vehicles-heading"
      className="bg-white py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#b91c1c]">
              Actueel aanbod in Breda
            </p>
            <h2
              id="featured-vehicles-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111317] sm:text-4xl"
            >
              Onze beschikbare auto&apos;s
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#525866]">
              Elke occasion wordt persoonlijk gecontroleerd en met eerlijke
              informatie aangeboden. Bezichtiging en proefrit op afspraak aan
              Hazeldonk 6297 in Breda.
            </p>
          </div>

          <Link
            href="/autos"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-neutral-300 px-5 py-2.5 text-sm font-semibold text-[#111317] transition-colors hover:border-neutral-400 hover:bg-neutral-50"
          >
            Bekijk alle auto&apos;s
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {loading && (
          <div
            className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            aria-busy="true"
          >
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="overflow-hidden rounded-xl border border-neutral-200 bg-white"
              >
                <div className="aspect-[4/3] animate-pulse bg-neutral-100" />
                <div className="space-y-3 p-5">
                  <div className="h-4 w-1/3 animate-pulse rounded bg-neutral-100" />
                  <div className="h-5 w-3/4 animate-pulse rounded bg-neutral-100" />
                  <div className="h-4 w-2/3 animate-pulse rounded bg-neutral-100" />
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && featured.length > 0 && (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((car) => (
              <VehicleCard key={car.id} car={car} />
            ))}
          </div>
        )}

        {!loading && featured.length === 0 && (
          <div className="mt-10 rounded-xl border border-neutral-200 bg-[#f4f5f7] p-8 sm:p-10">
            <div className="max-w-2xl space-y-3">
              <h3 className="font-display text-xl font-semibold text-[#111317]">
                {error
                  ? "Voorraad tijdelijk niet beschikbaar"
                  : "Op dit moment worden nieuwe occasions voorbereid"}
              </h3>
              <p className="text-sm leading-relaxed text-[#525866]">
                Onze actuele voorraad wisselt regelmatig en nieuwe auto&apos;s staan
                vaak eerst op locatie voordat ze online komen. Neem direct contact
                op via WhatsApp of telefoon om te horen welke auto&apos;s vandaag
                beschikbaar zijn, of geef uw zoekwens door.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={buildWhatsAppUrl(
                    "Hallo Albazar Autoservice, welke auto's hebben jullie op dit moment beschikbaar in Breda?"
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0b0c0e] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e2128]"
                >
                  <FaWhatsapp
                    className="h-4 w-4 text-[#25D366]"
                    aria-hidden="true"
                  />
                  Vraag actuele voorraad via WhatsApp
                </a>
                <a
                  href={`tel:${BUSINESS.primaryPhoneTel}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-neutral-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#111317] transition-colors hover:bg-neutral-50"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Bel {BUSINESS.primaryPhoneDisplay}
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
