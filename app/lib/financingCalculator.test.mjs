import test from "node:test";
import assert from "node:assert/strict";
import {
  FINANCING_MODES,
  calculateFinancing,
  getDefaultDownPayment,
  getDefaultBalloon,
  buildFinancingWhatsAppMessage,
  formatEuro,
} from "./financingCalculator.js";

test("consumer loan calculates standard monthly annuity accurately", () => {
  // €20,000 vehicle, €4,000 down => €16,000 financed over 60 months at 7.9% APR
  // Monthly rate = 0.079 / 12 = 0.006583333...
  // Expected exact monthly payment ≈ €323.64 => €324 rounded
  const result = calculateFinancing({
    vehiclePrice: 20000,
    downPayment: 4000,
    termMonths: 60,
    annualInterestRate: 7.9,
    mode: FINANCING_MODES.LOAN,
  });

  assert.equal(result.financedAmount, 16000);
  assert.equal(result.balloonAmount, 0);
  assert.equal(result.monthlyPayment, 324);
  assert.ok(result.totalInterest > 3000 && result.totalInterest < 4000);
  assert.equal(
    result.totalPayable,
    result.downPayment + result.financedAmount + result.totalInterest
  );
});

test("zero interest rate divides principal evenly without NaN", () => {
  const loan = calculateFinancing({
    vehiclePrice: 15000,
    downPayment: 3000,
    termMonths: 48,
    annualInterestRate: 0,
    mode: FINANCING_MODES.LOAN,
  });

  assert.equal(loan.financedAmount, 12000);
  assert.equal(loan.monthlyPayment, 250);
  assert.equal(loan.totalInterest, 0);
  assert.equal(loan.totalPayable, 15000);

  const lease = calculateFinancing({
    vehiclePrice: 20000,
    downPayment: 2000,
    balloonAmount: 3600,
    termMonths: 48,
    annualInterestRate: 0,
    mode: FINANCING_MODES.LEASE,
  });

  // (18,000 - 3,600) / 48 = 300
  assert.equal(lease.monthlyPayment, 300);
  assert.equal(lease.totalInterest, 0);
  assert.equal(lease.totalPayable, 20000);
});

test("financial lease with balloon lowers monthly payment compared to equivalent loan", () => {
  const loan = calculateFinancing({
    vehiclePrice: 25000,
    downPayment: 5000,
    termMonths: 60,
    annualInterestRate: 7.4,
    mode: FINANCING_MODES.LOAN,
  });

  const lease = calculateFinancing({
    vehiclePrice: 25000,
    downPayment: 5000,
    balloonAmount: 5000,
    termMonths: 60,
    annualInterestRate: 7.4,
    mode: FINANCING_MODES.LEASE,
  });

  assert.equal(lease.financedAmount, 20000);
  assert.equal(lease.balloonAmount, 5000);
  assert.ok(lease.monthlyPayment < loan.monthlyPayment);
  // Balloon stays financed for the full term, so total interest is higher than pure amortizing loan
  assert.ok(lease.totalInterest > loan.totalInterest);
});

test("clamps out-of-range down payments, balloons, and negative values safely", () => {
  const result = calculateFinancing({
    vehiclePrice: 10000,
    downPayment: 999999, // exceeds 80% cap (€8,000)
    balloonAmount: 50000, // exceeds 30% cap (€3,000) and remaining financed (€2,000)
    termMonths: 36,
    annualInterestRate: 7.4,
    mode: FINANCING_MODES.LEASE,
  });

  assert.equal(result.downPayment, 8000);
  assert.equal(result.financedAmount, 2000);
  assert.equal(result.balloonAmount, 2000); // capped to remaining financedAmount
  // Pure interest-only on €2,000 at 7.4% APR => 2000 * 0.074 / 12 ≈ €12.33 => €12
  assert.equal(result.monthlyPayment, 12);

  const zeroPrice = calculateFinancing({
    vehiclePrice: -500,
    downPayment: -100,
    termMonths: 60,
  });
  assert.equal(zeroPrice.vehiclePrice, 0);
  assert.equal(zeroPrice.monthlyPayment, 0);
  assert.equal(zeroPrice.totalPayable, 0);
});

test("default helpers and WhatsApp message formatting work cleanly", () => {
  const defaultDown = getDefaultDownPayment(20000);
  assert.equal(defaultDown, 3000);

  const defaultBalloon = getDefaultBalloon(20000, defaultDown);
  assert.equal(defaultBalloon, 4000);

  const calc = calculateFinancing({
    vehiclePrice: 20000,
    downPayment: defaultDown,
    balloonAmount: defaultBalloon,
    termMonths: 60,
    mode: FINANCING_MODES.LEASE,
  });

  const msg = buildFinancingWhatsAppMessage(calc, "Volkswagen Golf 8");
  assert.match(msg, /Zakelijke Financial Lease/);
  assert.match(msg, /Volkswagen Golf 8/);
  assert.match(msg, /Slottermijn:/);
  assert.match(msg, /60 maanden/);
  assert.equal(formatEuro(18950).replace(/\u00a0/g, " "), "€ 18.950");
});
