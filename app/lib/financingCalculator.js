export const FINANCING_MODES = {
  LOAN: "loan",
  LEASE: "lease",
};

export const TERM_OPTIONS = [12, 24, 36, 48, 60, 72];

export const DEFAULT_RATES = {
  loan: 7.9,
  lease: 7.4,
};

export const MAX_DOWN_PAYMENT_RATIO = 0.8;
export const MAX_BALLOON_RATIO = 0.3;

export function roundToStep(value, step = 250) {
  const num = Number(value);
  if (!Number.isFinite(num) || num <= 0) return 0;
  return Math.round(num / step) * step;
}

export function getDefaultDownPayment(vehiclePrice) {
  const price = Math.max(0, Number(vehiclePrice) || 0);
  if (price === 0) return 0;
  const maxDown = Math.floor(price * MAX_DOWN_PAYMENT_RATIO);
  return Math.min(maxDown, roundToStep(price * 0.15, 250));
}

export function getDefaultBalloon(vehiclePrice, downPayment = 0) {
  const price = Math.max(0, Number(vehiclePrice) || 0);
  if (price === 0) return 0;
  const financed = Math.max(0, price - Math.max(0, Number(downPayment) || 0));
  const maxAllowed = Math.min(Math.floor(price * MAX_BALLOON_RATIO), financed);
  return Math.min(maxAllowed, roundToStep(price * 0.2, 250));
}

/**
 * Pure financing calculator supporting Dutch consumer auto loans (annuity)
 * and business Financial Lease (annuity + optional final balloon/slottermijn).
 */
export function calculateFinancing({
  vehiclePrice = 0,
  downPayment = 0,
  termMonths = 60,
  annualInterestRate,
  mode = FINANCING_MODES.LOAN,
  balloonAmount = 0,
} = {}) {
  const safeMode =
    mode === FINANCING_MODES.LEASE ? FINANCING_MODES.LEASE : FINANCING_MODES.LOAN;

  const price = Math.max(0, Math.round(Number(vehiclePrice) || 0));
  const months = TERM_OPTIONS.includes(Number(termMonths))
    ? Number(termMonths)
    : Math.min(84, Math.max(12, Math.round(Number(termMonths) || 60)));

  const rawRate =
    annualInterestRate === undefined || annualInterestRate === null
      ? DEFAULT_RATES[safeMode]
      : Number(annualInterestRate);
  const ratePct = Number.isFinite(rawRate)
    ? Math.min(20, Math.max(0, Math.round(rawRate * 10) / 10))
    : DEFAULT_RATES[safeMode];

  const maxDownPayment = Math.floor(price * MAX_DOWN_PAYMENT_RATIO);
  const clampedDownPayment = Math.min(
    maxDownPayment,
    Math.max(0, Math.round(Number(downPayment) || 0))
  );

  const financedAmount = Math.max(0, price - clampedDownPayment);

  const maxBalloon =
    safeMode === FINANCING_MODES.LEASE
      ? Math.min(Math.floor(price * MAX_BALLOON_RATIO), financedAmount)
      : 0;
  const clampedBalloon =
    safeMode === FINANCING_MODES.LEASE
      ? Math.min(maxBalloon, Math.max(0, Math.round(Number(balloonAmount) || 0)))
      : 0;

  let monthlyPaymentExact = 0;

  if (financedAmount > 0) {
    const monthlyRate = ratePct / 100 / 12;
    const amortizingPrincipal = Math.max(0, financedAmount - clampedBalloon);

    if (monthlyRate === 0) {
      monthlyPaymentExact = amortizingPrincipal / months;
    } else {
      const factor = Math.pow(1 + monthlyRate, months);
      const annuity =
        (amortizingPrincipal * (monthlyRate * factor)) / (factor - 1);
      const balloonInterest = clampedBalloon * monthlyRate;
      monthlyPaymentExact = annuity + balloonInterest;
    }
  }

  const monthlyPayment = Math.round(monthlyPaymentExact);
  const totalMonthlyPayments = Math.round(monthlyPaymentExact * months);
  const totalCreditCost = totalMonthlyPayments + clampedBalloon;
  const totalInterest = Math.max(0, totalCreditCost - financedAmount);
  const totalPayable = clampedDownPayment + totalCreditCost;

  return {
    mode: safeMode,
    vehiclePrice: price,
    downPayment: clampedDownPayment,
    maxDownPayment,
    financedAmount,
    balloonAmount: clampedBalloon,
    maxBalloon,
    termMonths: months,
    annualInterestRate: ratePct,
    monthlyPayment,
    totalInterest,
    totalCreditCost,
    totalPayable,
  };
}

export function formatEuro(amount) {
  const num = Math.round(Number(amount) || 0);
  return `€ ${num.toLocaleString("nl-NL")}`;
}

export function buildFinancingWhatsAppMessage(calc, vehicleTitle = "") {
  const modeLabel =
    calc.mode === FINANCING_MODES.LEASE
      ? "Zakelijke Financial Lease"
      : "Particuliere autofinanciering";

  const subject = vehicleTitle
    ? `voor de ${vehicleTitle} (${formatEuro(calc.vehiclePrice)})`
    : `voor een auto van ${formatEuro(calc.vehiclePrice)}`;

  const parts = [
    `Hallo Albazar Autoservice, ik wil graag een vrijblijvend financieringsvoorstel (${modeLabel}) ${subject}.`,
    `Aanbetaling: ${formatEuro(calc.downPayment)}`,
    `Looptijd: ${calc.termMonths} maanden`,
  ];

  if (calc.mode === FINANCING_MODES.LEASE && calc.balloonAmount > 0) {
    parts.push(`Slottermijn: ${formatEuro(calc.balloonAmount)}`);
  }

  parts.push(`Indicatief maandbedrag: ca. ${formatEuro(calc.monthlyPayment)} p/m.`);
  return parts.join(" · ");
}
