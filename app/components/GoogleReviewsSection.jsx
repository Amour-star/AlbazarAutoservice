"use client";

import { useEffect, useState } from "react";
import { ExternalLink, Star } from "lucide-react";
import { BUSINESS } from "../lib/businessInfo";

export default function GoogleReviewsSection() {
  const [data, setData] = useState({
    loaded: false,
    configured: false,
    rating: null,
    totalReviews: null,
    reviews: [],
  });

  useEffect(() => {
    let active = true;
    fetch("/api/reviews")
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!active || !json) return;
        setData({ loaded: true, ...json });
      })
      .catch(() => {
        if (active) setData((prev) => ({ ...prev, loaded: true }));
      });
    return () => {
      active = false;
    };
  }, []);

  const hasLiveReviews = data.reviews && data.reviews.length > 0;

  return (
    <section
      aria-labelledby="reviews-heading"
      className="border-t border-neutral-200 bg-[#f4f5f7] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#b91c1c]">
              Klantervaringen op Google
            </p>
            <h2
              id="reviews-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111317] sm:text-4xl"
            >
              Wat klanten zeggen over Albazar Autoservice
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#525866]">
              Wij tonen uitsluitend echte, geverifieerde klantervaringen. Lees
              alle actuele beoordelingen rechtstreeks op ons officiële Google
              Bedrijfsprofiel in Breda.
            </p>
          </div>

          <a
            href={BUSINESS.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-neutral-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#111317] transition-colors hover:border-neutral-400 hover:bg-neutral-50"
          >
            Bekijk Google reviews
            <ExternalLink className="h-4 w-4 text-neutral-500" aria-hidden="true" />
          </a>
        </div>

        {hasLiveReviews ? (
          <div className="mt-10 space-y-6">
            {data.rating && (
              <div className="flex flex-wrap items-center gap-3 text-sm text-[#111317]">
                <span className="font-display text-2xl font-bold tabular-nums">
                  {data.rating.toFixed(1)} / 5
                </span>
                <span aria-hidden="true" className="text-neutral-300">
                  ·
                </span>
                <span className="text-[#525866] tabular-nums">
                  Gebaseerd op {data.totalReviews} Google beoordelingen
                </span>
              </div>
            )}

            <div className="grid gap-6 md:grid-cols-3">
              {data.reviews.slice(0, 3).map((review, i) => (
                <article
                  key={`${review.authorName}-${i}`}
                  className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-6"
                >
                  <div>
                    <div
                      className="flex items-center gap-1 text-amber-500"
                      aria-label={`${review.rating} van 5 sterren`}
                    >
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`h-4 w-4 ${
                            idx < Math.round(review.rating)
                              ? "fill-current"
                              : "text-neutral-200"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[#111317]">
                      &ldquo;{review.text}&rdquo;
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-neutral-100 pt-4 text-xs text-[#525866]">
                    <span className="font-semibold text-[#111317]">
                      {review.authorName}
                    </span>
                    <span>{review.relativeTime}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 rounded-xl border border-neutral-200 bg-white p-6 sm:p-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div className="space-y-3">
              <h3 className="font-display text-xl font-semibold text-[#111317]">
                Geverifieerd Google Bedrijfsprofiel — Hazeldonk 6297, Breda
              </h3>
              <p className="text-sm leading-relaxed text-[#525866]">
                Transparantie vinden wij belangrijk: wij plaatsen geen verzonnen
                beoordelingen op onze website. Op Google Maps leest u rechtstreeks
                de ervaringen van klanten die bij ons een auto hebben gekocht,
                laten onderhouden, herstellen of exporteren.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <a
                href={BUSINESS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#0b0c0e] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e2128]"
              >
                Lees echte reviews op Google
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={BUSINESS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-md border border-neutral-300 px-5 py-2.5 text-sm font-semibold text-[#111317] transition-colors hover:bg-neutral-50"
              >
                Review schrijven
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
