import assert from 'node:assert/strict';
import {
  calculateSubscriptionSavings,
  compareCosts,
  EXAMPLE_TCO,
  EXAMPLE_WALLET,
} from '../lib/cost-models.mjs';

const tco = compareCosts(EXAMPLE_TCO);
assert.equal(tco.a.total, 18480);
assert.equal(tco.b.total, 20120);
assert.equal(tco.difference, -1640);
const wallet = compareCosts(EXAMPLE_WALLET);
assert.equal(wallet.a.total, 4380);
assert.equal(wallet.b.total, 7640);
assert.equal(wallet.crossingMonth, 79);
const zero = compareCosts({ months: 24, aSetup: 0, aMonthly: 0, bSetup: 0, bMonthly: 0 });
assert.equal(zero.a.total, 0);
assert.equal(zero.crossingMonth, null);
for (const bad of [-1, Infinity, '', 'not-a-number', null, false]) {
  assert.throws(() => compareCosts({ ...EXAMPLE_TCO, aSetup: bad }), RangeError);
}
for (const months of [0, 1.5, 121]) {
  assert.throws(() => compareCosts({ ...EXAMPLE_TCO, months }), RangeError);
}
// No positive crossing when one option is cheaper both initially and monthly.
assert.equal(
  compareCosts({ months: 12, aSetup: 10, aMonthly: 10, bSetup: 20, bMonthly: 20 }).crossingMonth,
  null
);

// Spec §9.2 fixture: $500/mo replaced + $5,000 build + $150/mo custom at 36 months.
const spec92 = calculateSubscriptionSavings({
  currency: 'USD',
  horizonMonths: 36,
  buildCost: 5000,
  customMonthlyCost: 150,
  subscriptions: [{ name: 'Current SaaS', knownMonthlyTotal: 500, status: 'replace' }],
});
assert.equal(spec92.existingTotal, 18000);
assert.equal(spec92.customTotal, 10400);
assert.equal(spec92.netSavings, 7600);
assert.equal(spec92.monthlySavings, 350);
assert.equal(spec92.breakEvenMonth, 15);
assert.equal(spec92.minorUnits.netSavings, 760000);
assert.equal(spec92.hasIncompleteEstimate, false);

// Negative savings (SaaS cheaper) -> negative netSavings, breakEvenMonth === null.
const saasCheaper = calculateSubscriptionSavings({
  horizonMonths: 24,
  buildCost: 10000,
  customMonthlyCost: 150,
  subscriptions: [{ name: 'Lean SaaS', knownMonthlyTotal: 100, status: 'replace' }],
});
assert.equal(saasCheaper.netSavings, -11200);
assert.equal(saasCheaper.breakEvenMonth, null);

// Zero-upfront / negative upfrontGap -> breakEvenMonth === 1.
const zeroUpfront = calculateSubscriptionSavings({
  horizonMonths: 12,
  existingSetupRemaining: 500,
  buildCost: 0,
  customMonthlyCost: 100,
  subscriptions: [{ name: 'Tool A', knownMonthlyTotal: 200, status: 'replace' }],
});
assert.equal(zeroUpfront.upfrontGap, -500);
assert.equal(zeroUpfront.breakEvenMonth, 1);

// Equal recurring cost (monthlySavings === 0) -> breakEvenMonth === null.
const equalMonthly = calculateSubscriptionSavings({
  horizonMonths: 24,
  buildCost: 4000,
  customMonthlyCost: 250,
  subscriptions: [{ name: 'Tool B', knownMonthlyTotal: 250, status: 'replace' }],
});
assert.equal(equalMonthly.monthlySavings, 0);
assert.equal(equalMonthly.breakEvenMonth, null);

// Annual normalization, knownMonthlyTotal precedence, partial replacement (replace + keep), unknown, and payment processing isolation.
const mixed = calculateSubscriptionSavings({
  currency: 'USD',
  horizonMonths: 24,
  existingSetupRemaining: 400,
  buildCost: 4000,
  migrationCost: 500,
  trainingCost: 300,
  customMonthlyCost: 120,
  subscriptions: [
    // Annual baseFee 1200 + 12*20*12? No: annual total (1200 base + 12*10 seats + 0 usage = 1320/yr -> 110/mo).
    {
      name: 'Annual Ops',
      billingCycle: 'annual',
      baseFee: 1200,
      seats: 12,
      perSeatFee: 10,
      status: 'replace',
    },
    // knownMonthlyTotal > 0 overrides billingCycle annual normalization and seat inputs.
    {
      name: 'Known Override',
      billingCycle: 'annual',
      baseFee: 9999,
      knownMonthlyTotal: 300,
      status: 'replace',
    },
    // Kept tool appears on both existing and custom side without inflating savings.
    { name: 'Payroll', knownMonthlyTotal: 90, status: 'keep' },
    // Unknown tool increments unknownCount and is excluded from savings.
    { name: 'Mystery Legacy Tool', knownMonthlyTotal: 450, status: 'unknown' },
    // Card-processing fees stay isolated and never count as replaceable software savings.
    {
      name: 'Stripe Card Fees',
      knownMonthlyTotal: 250,
      status: 'replace',
      isPaymentProcessing: true,
    },
  ],
});
assert.equal(mixed.replacedMonthly, 410);
assert.equal(mixed.retainedMonthly, 90);
assert.equal(mixed.unknownCount, 1);
assert.equal(mixed.hasIncompleteEstimate, true);
assert.equal(mixed.paymentProcessingMonthly, 250);
assert.equal(mixed.paymentProcessingTotal, 6000);
assert.equal(mixed.existingTotal, 400 + (410 + 90) * 24);
assert.equal(mixed.upfrontTotal, 4800);
assert.equal(mixed.customTotal, 4800 + (90 + 120) * 24);
assert.equal(mixed.netSavings, 12400 - 9840);
assert.equal(mixed.rows[3].monthlyCost, 0);

// Integer minor-unit precision: OMR 3-decimal (0.001) and USD floating-point edge (0.1 + 0.2).
const omr = calculateSubscriptionSavings({
  currency: 'OMR',
  horizonMonths: 12,
  buildCost: 0,
  customMonthlyCost: 0,
  subscriptions: [
    { name: 'Tool 1', knownMonthlyTotal: 3.333, status: 'replace' },
    { name: 'Tool 2', knownMonthlyTotal: 6.667, status: 'replace' },
  ],
});
assert.equal(omr.scale, 1000);
assert.equal(omr.replacedMonthly, 10);
assert.equal(omr.minorUnits.replacedMonthly, 10000);
assert.equal(omr.netSavings, 120);

const usdFloat = calculateSubscriptionSavings({
  currency: 'USD',
  horizonMonths: 10,
  customMonthlyCost: 0,
  subscriptions: [
    { name: 'A', knownMonthlyTotal: 0.1, status: 'replace' },
    { name: 'B', knownMonthlyTotal: 0.2, status: 'replace' },
  ],
});
assert.equal(usdFloat.replacedMonthly, 0.3);
assert.equal(usdFloat.netSavings, 3);

// Overflow / huge numbers and invalid / negative / NaN rejection.
for (const bad of [-1, -0.01, NaN, Infinity, -Infinity, '', 'abc', null, false, {}]) {
  assert.throws(
    () =>
      calculateSubscriptionSavings({
        horizonMonths: 24,
        buildCost: bad,
        subscriptions: [],
      }),
    RangeError
  );
  assert.throws(
    () =>
      calculateSubscriptionSavings({
        horizonMonths: 24,
        subscriptions: [{ name: 'Bad row', knownMonthlyTotal: bad }],
      }),
    RangeError
  );
}
for (const badMonths of [0, -1, 1.5, 121, NaN, Infinity, '', null, false]) {
  assert.throws(
    () => calculateSubscriptionSavings({ horizonMonths: badMonths, subscriptions: [] }),
    RangeError
  );
}
assert.throws(
  () => calculateSubscriptionSavings({ horizonMonths: 12, buildCost: 1e12, subscriptions: [] }),
  RangeError
);
assert.throws(
  () =>
    calculateSubscriptionSavings({
      currency: 'OMR',
      horizonMonths: 120,
      subscriptions: Array.from({ length: 100 }, (_, i) => ({
        name: `Overflow ${i}`,
        knownMonthlyTotal: 1e9,
        status: 'replace',
      })),
    }),
  RangeError
);
assert.throws(
  () =>
    calculateSubscriptionSavings({
      horizonMonths: 12,
      subscriptions: [{ name: 'Bad status', status: 'maybe' }],
    }),
  RangeError
);
assert.throws(
  () =>
    calculateSubscriptionSavings({
      horizonMonths: 12,
      subscriptions: [{ name: 'Bad cycle', billingCycle: 'weekly' }],
    }),
  RangeError
);

console.log('Cost models passed independent examples, multi-subscription TCO, OMR precision, validation, overflow, and crossing cases.');
