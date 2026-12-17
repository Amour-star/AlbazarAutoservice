"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Calculator, Calendar, Info } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import {
  DEFAULT_RATES,
  FINANCING_MODES,
  TERM_OPTIONS,
  buildFinancingWhatsAppMessage,
  calculateFinancing,
  formatEuro,
  getDefaultBalloon,
  getDefaultDownPayment,
  roundToStep,
} from "../lib/financingCalculator";
import { buildWhatsAppUrl } from "../lib/businessInfo";

const DOWN_PAYMENT_PRESETS = [0, 10, 20, 30];

export default function FinancingCalculator({
  vehiclePrice = 0,
  vehicleTitle = "",
  editablePrice = false,
}) {
  const hasFixedPrice = Number(vehiclePrice) > 0 && !editablePrice;
  const initialPrice = Number(vehiclePrice) > 0 ? Math.round(Number(vehiclePrice)) : 15000;

  const [mode, setMode] = useState(FINANCING_MODES.LOAN);
  const [price, setPrice] = useState(initialPrice);
  const [downPayment, setDownPayment] = useState(() =>
    getDefaultDownPayment(initialPrice)
  );
  const [termMonths, setTermMonths] = useState(60);
  const [balloonAmount, setBalloonAmount] = useState(() =>
    getDefaultBalloon(initialPrice, getDefaultDownPayment(initialPrice))
  );
  const [interestRate, setInterestRate] = useState(DEFAULT_RATES.loan);

  const calc = useMemo(
    () =>
      calculateFinancing({
        vehiclePrice: price,
        downPayment,
        termMonths,
        annualInterestRate: interestRate,
        mode,
        balloonAmount: mode === FINANCING_MODES.LEASE ? balloonAmount : 0,
      }),
    [price, downPayment, termMonths, interestRate, mode, balloonAmount]
  );

  const handleModeSwitch = (nextMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    setInterestRate(DEFAULT_RATES[nextMode]);
    if (nextMode === FINANCING_MODES.LEASE && balloonAmount === 0) {
      setBalloonAmount(getDefaultBalloon(price, downPayment));
    }
  };

  const handlePriceChange = (raw) => {
    const cleaned = String(raw).replace(/[^\d]/g, "");
    const nextPrice = Math.min(250000, parseInt(cleaned, 10) || 0);
    setPrice(nextPrice);
    const maxDown = Math.floor(nextPrice * 0.8);
    const nextDown = Math.min(downPayment, maxDown);
    setDownPayment(nextDown);
    const maxBalloon = Math.min(
      Math.floor(nextPrice * 0.3),
      Math.max(0, nextPrice - nextDown)
    );
    if (balloonAmount > maxBalloon) {
      setBalloonAmount(maxBalloon);
    }
  };

  const handleDownPaymentChange = (nextVal) => {
    const numeric = Math.max(0, Math.min(calc.maxDownPayment, Math.round(nextVal)));
    setDownPayment(numeric);
    const remaining = Math.max(0, price - numeric);
    if (balloonAmount > remaining) {
      setBalloonAmount(remaining);
    }
  };

  const handleBalloonChange = (nextVal) => {
    const numeric = Math.max(0, Math.min(calc.maxBalloon, Math.round(nextVal)));
    setBalloonAmount(numeric);
  };

  const handleRateChange = (raw) => {
    const normalized = String(raw).replace(",", ".");
    if (normalized === "") {
      setInterestRate(0);
      return;
    }
    const parsed = parseFloat(normalized);
    if (Number.isFinite(parsed)) {
      setInterestRate(Math.min(20, Math.max(0, parsed)));
    }
  };

  const whatsappUrl = buildWhatsAppUrl(
    buildFinancingWhatsAppMessage(calc, vehicleTitle)
  );

  const appointmentHref = vehicleTitle
    ? `/afspraak?dienst=${encodeURIComponent(
        "Bezichtiging / Proefrit occasion"
      )}&auto=${encodeURIComponent(
        `${vehicleTitle} (${
          mode === FINANCING_MODES.LEASE ? "Financial Lease" : "Financiering"
        } ca. ${formatEuro(calc.monthlyPayment)} p/m)`
      )}`
    : `/afspraak?dienst=${encodeURIComponent("Bezichtiging / Proefrit occasion")}`;

  return (
    <section
      id="financiering"
      aria-labelledby="financing-calculator-heading"
      className="overflow-hidden rounded-xl border border-neutral-200 bg-white"
    >
      {/* Header + Mode Switch */}
      <div className="flex flex-col justify-between gap-4 border-b border-neutral-200 bg-[#f4f5f7] px-5 py-5 sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0b0c0e] text-white">
            <Calculator className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2
              id="financing-calculator-heading"
              className="font-display text-lg font-bold text-[#111317] sm:text-xl"
            >
              Financiering &amp; Lease berekenen
            </h2>
            <p className="mt-0.5 text-xs text-[#525866]">
              Bereken direct uw indicatieve maandbedrag op basis van aanbetaling
              en looptijd.
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Kies financieringsvorm"
          className="grid grid-cols-2 rounded-lg border border-neutral-300 bg-white p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === FINANCING_MODES.LOAN}
            onClick={() => handleModeSwitch(FINANCING_MODES.LOAN)}
            className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              mode === FINANCING_MODES.LOAN
                ? "bg-[#0b0c0e] text-white"
                : "text-[#525866] hover:text-[#111317]"
            }`}
          >
            Particulier (Lening)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === FINANCING_MODES.LEASE}
            onClick={() => handleModeSwitch(FINANCING_MODES.LEASE)}
            className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              mode === FINANCING_MODES.LEASE
                ? "bg-[#0b0c0e] text-white"
                : "text-[#525866] hover:text-[#111317]"
            }`}
          >
            Zakelijk (Lease)
          </button>
        </div>
      </div>

      {/* Main Calculator Body */}
      <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[1.2fr_1fr]">
        {/* Left: Interactive Controls */}
        <div className="space-y-6">
          {/* Vehicle Price (editable when on /autos or Prijs op aanvraag) */}
          {!hasFixedPrice && (
            <div>
              <div className="flex items-center justify-between gap-3">
                <label
                  htmlFor="calc-price"
                  className="text-sm font-semibold text-[#111317]"
                >
                  Aanschafprijs
                </label>
                <div className="relative w-36">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#525866]">
                    €
                  </span>
                  <input
                    id="calc-price"
                    type="text"
                    inputMode="numeric"
                    value={price || ""}
                    onChange={(e) => handlePriceChange(e.target.value)}
                    className="w-full rounded-md border border-neutral-300 bg-white py-2 pl-7 pr-3 text-right text-sm font-semibold text-[#111317] tabular-nums outline-none focus:border-[#0b0c0e]"
                  />
                </div>
              </div>
              <input
                type="range"
                aria-label="Aanschafprijs schuifregelaar"
                min={2500}
                max={75000}
                step={500}
                value={Math.min(75000, Math.max(2500, price))}
                onChange={(e) => handlePriceChange(e.target.value)}
                className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-neutral-200 accent-[#b91c1c]"
              />
            </div>
          )}

          {/* Down payment */}
          <div>
            <div className="flex items-center justify-between gap-3">
              <label
                htmlFor="calc-downpayment"
                className="text-sm font-semibold text-[#111317]"
              >
                Aanbetaling / inruil
              </label>
              <div className="relative w-36">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#525866]">
                  €
                </span>
                <input
                  id="calc-downpayment"
                  type="text"
                  inputMode="numeric"
                  value={calc.downPayment}
                  onChange={(e) => {
                    const digits = e.target.value.replace(/[^\d]/g, "");
                    handleDownPaymentChange(parseInt(digits, 10) || 0);
                  }}
                  className="w-full rounded-md border border-neutral-300 bg-white py-2 pl-7 pr-3 text-right text-sm font-semibold text-[#111317] tabular-nums outline-none focus:border-[#0b0c0e]"
                />
              </div>
            </div>

            <input
              type="range"
              aria-label="Aanbetaling schuifregelaar"
              min={0}
              max={Math.max(250, calc.maxDownPayment)}
              step={250}
              value={calc.downPayment}
              onChange={(e) => handleDownPaymentChange(Number(e.target.value))}
              className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-neutral-200 accent-[#b91c1c]"
            />

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {DOWN_PAYMENT_PRESETS.map((pct) => {
                  const presetVal = Math.min(
                    calc.maxDownPayment,
                    roundToStep((price * pct) / 100, 250)
                  );
                  const active = calc.downPayment === presetVal && price > 0;
                  return (
                    <button
                      key={pct}
                      type="button"
                      onClick={() => handleDownPaymentChange(presetVal)}
                      className={`min-h-[32px] rounded border px-2.5 py-1 text-xs font-medium tabular-nums transition-colors ${
                        active
                          ? "border-[#0b0c0e] bg-[#0b0c0e] text-white"
                          : "border-neutral-300 bg-white text-[#525866] hover:border-neutral-400 hover:text-[#111317]"
                      }`}
                    >
                      {pct}%
                    </button>
                  );
                })}
              </div>
              <span className="text-xs text-[#525866] tabular-nums">
                Max. {formatEuro(calc.maxDownPayment)}
              </span>
            </div>
          </div>

          {/* Term Duration */}
          <div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[#111317]">
                Looptijd
              </span>
              <span className="text-xs font-medium text-[#525866] tabular-nums">
                {calc.termMonths} maanden ({(calc.termMonths / 12).toFixed(0)}{" "}
                {calc.termMonths === 12 ? "jaar" : "jaar"})
              </span>
            </div>
            <div
              role="group"
              aria-label="Kies looptijd in maanden"
              className="mt-2.5 grid grid-cols-3 gap-2 sm:grid-cols-6"
            >
              {TERM_OPTIONS.map((months) => {
                const active = calc.termMonths === months;
                return (
                  <button
                    key={months}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setTermMonths(months)}
                    className={`min-h-[42px] rounded-md border px-2 py-2 text-xs font-semibold tabular-nums transition-colors ${
                      active
                        ? "border-[#b91c1c] bg-[#b91c1c] text-white"
                        : "border-neutral-300 bg-white text-[#111317] hover:border-neutral-400 hover:bg-neutral-50"
                    }`}
                  >
                    {months} mnd
                  </button>
                );
              })}
            </div>
          </div>

          {/* Balloon / Slottermijn (Lease mode only) */}
          {mode === FINANCING_MODES.LEASE && (
            <div>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <label
                    htmlFor="calc-balloon"
                    className="text-sm font-semibold text-[#111317]"
                  >
                    Slottermijn
                  </label>
                  <p className="text-xs text-[#525866]">
                    Verlaagt het maandbedrag; betaalt u aan het einde van de
                    looptijd.
                  </p>
                </div>
                <div className="relative w-36 shrink-0">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#525866]">
                    €
                  </span>
                  <input
                    id="calc-balloon"
                    type="text"
                    inputMode="numeric"
                    value={calc.balloonAmount}
                    onChange={(e) => {
                      const digits = e.target.value.replace(/[^\d]/g, "");
                      handleBalloonChange(parseInt(digits, 10) || 0);
                    }}
                    className="w-full rounded-md border border-neutral-300 bg-white py-2 pl-7 pr-3 text-right text-sm font-semibold text-[#111317] tabular-nums outline-none focus:border-[#0b0c0e]"
                  />
                </div>
              </div>

              <input
                type="range"
                aria-label="Slottermijn schuifregelaar"
                min={0}
                max={Math.max(250, calc.maxBalloon)}
                step={250}
                value={calc.balloonAmount}
                onChange={(e) => handleBalloonChange(Number(e.target.value))}
                className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-neutral-200 accent-[#b91c1c]"
              />
              <div className="mt-1 flex justify-between text-xs text-[#525866] tabular-nums">
                <span>€ 0</span>
                <span>Max. {formatEuro(calc.maxBalloon)} (30%)</span>
              </div>
            </div>
          )}

          {/* Indicative Annual Interest Rate */}
          <div className="flex items-center justify-between gap-4 border-t border-neutral-100 pt-4">
            <div>
              <label
                htmlFor="calc-rate"
                className="text-sm font-semibold text-[#111317]"
              >
                Indicatieve rente (p.j.)
              </label>
              <p className="text-xs text-[#525866]">
                Standaard{" "}
                {DEFAULT_RATES[mode].toLocaleString("nl-NL", {
                  minimumFractionDigits: 1,
                })}
                % — pas aan om te vergelijken.
              </p>
            </div>
            <div className="relative w-24 shrink-0">
              <input
                id="calc-rate"
                type="number"
                step="0.1"
                min="0"
                max="20"
                value={interestRate}
                onChange={(e) => handleRateChange(e.target.value)}
                className="w-full rounded-md border border-neutral-300 bg-white py-2 pl-3 pr-7 text-right text-sm font-semibold text-[#111317] tabular-nums outline-none focus:border-[#0b0c0e]"
              />
              <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#525866]">
                %
              </span>
            </div>
          </div>
        </div>

        {/* Right: Dark Output Summary Card */}
        <div className="flex flex-col justify-between rounded-xl bg-[#0b0c0e] p-5 text-white sm:p-6">
          <div>
            <p className="text-xs font-medium text-neutral-400">
              {mode === FINANCING_MODES.LEASE
                ? "Indicatief zakelijk leasebedrag"
                : "Indicatief maandbedrag lening"}
            </p>
            <div className="mt-2 flex items-baseline gap-2">
              <span
                data-testid="monthly-payment"
                className="font-display text-4xl font-bold tracking-tight text-white tabular-nums"
              >
                {formatEuro(calc.monthlyPayment)}
              </span>
              <span className="text-sm text-neutral-400">/ maand</span>
            </div>

            <dl className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-xs">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-neutral-400">Aanschafprijs</dt>
                <dd className="font-semibold text-white tabular-nums">
                  {formatEuro(calc.vehiclePrice)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-neutral-400">Aanbetaling / inruil</dt>
                <dd className="font-semibold text-white tabular-nums">
                  - {formatEuro(calc.downPayment)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-neutral-400">Te financieren bedrag</dt>
                <dd className="font-semibold text-white tabular-nums">
                  {formatEuro(calc.financedAmount)}
                </dd>
              </div>
              {mode === FINANCING_MODES.LEASE && (
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-neutral-400">Slottermijn</dt>
                  <dd className="font-semibold text-white tabular-nums">
                    {formatEuro(calc.balloonAmount)}
                  </dd>
                </div>
              )}
              <div className="flex items-center justify-between gap-4">
                <dt className="text-neutral-400">Looptijd &amp; rente</dt>
                <dd className="font-semibold text-white tabular-nums">
                  {calc.termMonths} mnd ·{" "}
                  {calc.annualInterestRate.toLocaleString("nl-NL", {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1,
                  })}
                  %
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-2.5">
                <dt className="text-neutral-300">Totaal indicatief</dt>
                <dd className="font-semibold text-white tabular-nums">
                  {formatEuro(calc.totalPayable)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 space-y-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#b91c1c] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#991b1b] sm:text-sm"
            >
              <FaWhatsapp className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
              Vraag voorstel via WhatsApp
            </a>
            <Link
              href={appointmentHref}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/15"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Bespreek tijdens afspraak
            </Link>
          </div>
        </div>
      </div>

      {/* Honest Disclaimer */}
      <div className="flex items-start gap-2 border-t border-neutral-200 bg-[#f4f5f7] px-5 py-3.5 text-[11px] leading-relaxed text-[#525866] sm:px-6">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-neutral-500" aria-hidden="true" />
        <p>
          Dit is een vrijblijvende, indicatieve berekening. Definitieve rente,
          maandbedrag en acceptatie zijn afhankelijk van de
          financieringspartner en uw persoonlijke of zakelijke gegevens. Let op!
          Geld lenen kost geld.
        </p>
      </div>
    </section>
  );
}
