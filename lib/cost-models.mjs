const finite = (value, label, max = 1e9) => {
  if (typeof value !== 'number' && typeof value !== 'string') throw new RangeError(`${label} must be a number.`);
  const n = Number(value);
  if (String(value).trim() === '' || !Number.isFinite(n) || n < 0 || n > max) {
    throw new RangeError(`${label} must be a number between 0 and ${max.toLocaleString('en-US')}.`);
  }
  return n;
};

export function compareCosts(input) {
  const months = finite(input.months, 'Months', 120);
  if (!Number.isInteger(months) || months < 1) throw new RangeError('Choose a whole number of months from 1 to 120.');
  const option = (key) => {
    const setup = finite(input[`${key}Setup`], 'Setup cost');
    const monthly = finite(input[`${key}Monthly`], 'Monthly cost');
    const people = finite(input[`${key}People`] ?? 0, 'People', 1000000);
    const perPerson = finite(input[`${key}PerPerson`] ?? 0, 'Cost per person');
    const adminHours = finite(input[`${key}AdminHours`] ?? 0, 'Monthly administration hours', 1000000);
    const adminRate = finite(input.adminRate ?? 0, 'Internal administration cost per hour');
    const recurring = monthly + people * perPerson + adminHours * adminRate;
    const total = setup + recurring * months;
    if (total > Number.MAX_SAFE_INTEGER) throw new RangeError('The combined cost is too large for a reliable calculation. Reduce the inputs.');
    return { setup, recurring, total };
  };
  const a = option('a'), b = option('b');
  const monthlyDifference = a.recurring - b.recurring;
  const crossing = monthlyDifference ? (b.setup - a.setup) / monthlyDifference : null;
  return { months, a, b, difference: a.total - b.total,
    crossingMonth: crossing !== null && crossing > 0 && Number.isFinite(crossing) ? Math.ceil(crossing) : null };
}

export const EXAMPLE_TCO = Object.freeze({ months: 24, aSetup: 1200, aMonthly: 100, aPeople: 12, aPerPerson: 35, aAdminHours: 8, bSetup: 14000, bMonthly: 180, bPeople: 0, bPerPerson: 0, bAdminHours: 3, adminRate: 25 });
export const EXAMPLE_WALLET = Object.freeze({ months: 24, aSetup: 300, aMonthly: 120, aPeople: 0, aPerPerson: 0, aAdminHours: 2, bSetup: 5000, bMonthly: 60, bPeople: 0, bPerPerson: 0, bAdminHours: 2, adminRate: 25 });

const OVERFLOW_MSG = 'The combined cost is too large for a reliable calculation. Reduce the inputs.';

function assertSafeInt(n) {
  if (!Number.isSafeInteger(n)) throw new RangeError(OVERFLOW_MSG);
  return n;
}

function safeAdd(...values) {
  let sum = 0;
  for (const v of values) {
    assertSafeInt(v);
    sum += v;
    assertSafeInt(sum);
  }
  return sum;
}

function safeMul(a, b) {
  const product = Math.round(a * b);
  return assertSafeInt(product);
}

function toMinorUnits(value, label, decimals, max = 1e9) {
  const n = finite(value, label, max);
  const raw = typeof value === 'string' ? value.trim() : String(n);
  if (/^\d+(?:\.\d+)?$/.test(raw)) {
    const [whole, frac = ''] = raw.split('.');
    const padded = frac.padEnd(decimals + 1, '0');
    const shifted = `${whole}${padded.slice(0, decimals)}.${padded.slice(decimals)}`;
    return assertSafeInt(Math.round(Number(shifted)));
  }
  const scale = decimals === 3 ? 1000 : 100;
  return assertSafeInt(Math.round(n * scale));
}

function fromMinorUnits(minor, decimals) {
  const scale = decimals === 3 ? 1000 : 100;
  return Number((minor / scale).toFixed(decimals));
}

/**
 * Compute multi-subscription TCO and custom-build savings using integer minor-unit math.
 */
export function calculateSubscriptionSavings(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new RangeError('Calculator input must be an object.');
  }

  const rawCurrency = input.currency === undefined ? 'USD' : input.currency;
  if (typeof rawCurrency !== 'string' || !rawCurrency.trim()) {
    throw new RangeError('Currency must be a non-empty currency code.');
  }
  const currency = rawCurrency.trim().toUpperCase();
  const decimals = currency === 'OMR' ? 3 : 2;
  const scale = decimals === 3 ? 1000 : 100;

  const rawMonths =
    input.horizonMonths !== undefined
      ? input.horizonMonths
      : input.months !== undefined
        ? input.months
        : 36;
  const horizonMonths = finite(rawMonths, 'Horizon months', 120);
  if (!Number.isInteger(horizonMonths) || horizonMonths < 1) {
    throw new RangeError('Choose a whole number of months from 1 to 120.');
  }

  if (input.subscriptions !== undefined && !Array.isArray(input.subscriptions)) {
    throw new RangeError('Subscriptions must be an array.');
  }
  const subscriptions = input.subscriptions ?? [];

  const opt = (v, fallback = 0) => (v === undefined ? fallback : v);

  const existingSetupRemainingMinor = toMinorUnits(
    opt(input.existingSetupRemaining),
    'Existing setup remaining',
    decimals
  );
  const buildCostMinor = toMinorUnits(opt(input.buildCost), 'Build cost', decimals);
  const migrationCostMinor = toMinorUnits(opt(input.migrationCost), 'Migration cost', decimals);
  const trainingCostMinor = toMinorUnits(opt(input.trainingCost), 'Training cost', decimals);
  const customMonthlyCostMinor = toMinorUnits(
    opt(input.customMonthlyCost),
    'Custom monthly cost',
    decimals
  );

  let replacedMonthlyMinor = 0;
  let retainedMonthlyMinor = 0;
  let paymentProcessingMonthlyMinor = 0;
  let unknownCount = 0;

  const rows = subscriptions.map((sub, idx) => {
    if (!sub || typeof sub !== 'object' || Array.isArray(sub)) {
      throw new RangeError('Each subscription row must be an object.');
    }

    const billingCycle = opt(sub.billingCycle, 'monthly');
    if (billingCycle !== 'monthly' && billingCycle !== 'annual') {
      throw new RangeError('Billing cycle must be "monthly" or "annual".');
    }

    const status = opt(sub.status, 'replace');
    if (status !== 'replace' && status !== 'keep' && status !== 'unknown') {
      throw new RangeError('Subscription status must be "replace", "keep", or "unknown".');
    }

    const isPaymentProcessing = opt(sub.isPaymentProcessing, false);
    if (typeof isPaymentProcessing !== 'boolean') {
      throw new RangeError('isPaymentProcessing must be a boolean.');
    }

    const knownMonthlyMinor =
      sub.knownMonthlyTotal !== undefined
        ? toMinorUnits(sub.knownMonthlyTotal, 'Known monthly total', decimals)
        : 0;
    const baseFeeMinor =
      sub.baseFee !== undefined ? toMinorUnits(sub.baseFee, 'Base fee', decimals) : 0;
    const seats = sub.seats !== undefined ? finite(sub.seats, 'Seats', 1000000) : 0;
    const perSeatFeeMinor =
      sub.perSeatFee !== undefined ? toMinorUnits(sub.perSeatFee, 'Per-seat fee', decimals) : 0;
    const usageFeeMinor =
      sub.usageFee !== undefined ? toMinorUnits(sub.usageFee, 'Usage fee', decimals) : 0;

    let rawMonthlyMinor;
    if (knownMonthlyMinor > 0) {
      rawMonthlyMinor = knownMonthlyMinor;
    } else {
      const seatMinor = safeMul(seats, perSeatFeeMinor);
      const cycleMinor = safeAdd(baseFeeMinor, seatMinor, usageFeeMinor);
      rawMonthlyMinor = billingCycle === 'annual' ? Math.round(cycleMinor / 12) : cycleMinor;
    }

    let countedMonthlyMinor = 0;
    if (status === 'unknown') {
      unknownCount += 1;
    } else if (isPaymentProcessing) {
      paymentProcessingMonthlyMinor = safeAdd(paymentProcessingMonthlyMinor, rawMonthlyMinor);
      countedMonthlyMinor = rawMonthlyMinor;
    } else if (status === 'keep') {
      retainedMonthlyMinor = safeAdd(retainedMonthlyMinor, rawMonthlyMinor);
      countedMonthlyMinor = rawMonthlyMinor;
    } else {
      replacedMonthlyMinor = safeAdd(replacedMonthlyMinor, rawMonthlyMinor);
      countedMonthlyMinor = rawMonthlyMinor;
    }

    const rowTotalMinor = safeMul(countedMonthlyMinor, horizonMonths);
    const name =
      typeof sub.name === 'string' && sub.name.trim()
        ? sub.name.trim()
        : `Subscription ${idx + 1}`;

    return {
      id: String(sub.id ?? `sub-${idx + 1}`),
      name,
      billingCycle,
      status,
      isPaymentProcessing,
      monthlyCost: fromMinorUnits(countedMonthlyMinor, decimals),
      totalCost: fromMinorUnits(rowTotalMinor, decimals),
      minorUnits: {
        monthlyCost: countedMonthlyMinor,
        totalCost: rowTotalMinor,
      },
    };
  });

  const existingMonthlyTotalMinor = safeAdd(replacedMonthlyMinor, retainedMonthlyMinor);
  const existingTotalMinor = safeAdd(
    existingSetupRemainingMinor,
    safeMul(existingMonthlyTotalMinor, horizonMonths)
  );
  const upfrontTotalMinor = safeAdd(buildCostMinor, migrationCostMinor, trainingCostMinor);
  const customMonthlyTotalMinor = safeAdd(retainedMonthlyMinor, customMonthlyCostMinor);
  const customTotalMinor = safeAdd(
    upfrontTotalMinor,
    safeMul(customMonthlyTotalMinor, horizonMonths)
  );
  const netSavingsMinor = assertSafeInt(existingTotalMinor - customTotalMinor);
  const monthlySavingsMinor = assertSafeInt(replacedMonthlyMinor - customMonthlyCostMinor);
  const upfrontGapMinor = assertSafeInt(upfrontTotalMinor - existingSetupRemainingMinor);
  const paymentProcessingTotalMinor = safeMul(paymentProcessingMonthlyMinor, horizonMonths);

  const breakEvenMonth =
    upfrontGapMinor <= 0
      ? 1
      : monthlySavingsMinor > 0
        ? Math.ceil(upfrontGapMinor / monthlySavingsMinor)
        : null;

  return {
    currency,
    scale,
    horizonMonths,
    unknownCount,
    hasIncompleteEstimate: unknownCount > 0,
    existingSetupRemaining: fromMinorUnits(existingSetupRemainingMinor, decimals),
    replacedMonthly: fromMinorUnits(replacedMonthlyMinor, decimals),
    retainedMonthly: fromMinorUnits(retainedMonthlyMinor, decimals),
    existingMonthlyTotal: fromMinorUnits(existingMonthlyTotalMinor, decimals),
    existingTotal: fromMinorUnits(existingTotalMinor, decimals),
    buildCost: fromMinorUnits(buildCostMinor, decimals),
    migrationCost: fromMinorUnits(migrationCostMinor, decimals),
    trainingCost: fromMinorUnits(trainingCostMinor, decimals),
    upfrontTotal: fromMinorUnits(upfrontTotalMinor, decimals),
    customMonthlyCost: fromMinorUnits(customMonthlyCostMinor, decimals),
    customMonthlyTotal: fromMinorUnits(customMonthlyTotalMinor, decimals),
    customTotal: fromMinorUnits(customTotalMinor, decimals),
    netSavings: fromMinorUnits(netSavingsMinor, decimals),
    monthlySavings: fromMinorUnits(monthlySavingsMinor, decimals),
    upfrontGap: fromMinorUnits(upfrontGapMinor, decimals),
    breakEvenMonth,
    paymentProcessingMonthly: fromMinorUnits(paymentProcessingMonthlyMinor, decimals),
    paymentProcessingTotal: fromMinorUnits(paymentProcessingTotalMinor, decimals),
    rows,
    minorUnits: {
      existingSetupRemaining: existingSetupRemainingMinor,
      replacedMonthly: replacedMonthlyMinor,
      retainedMonthly: retainedMonthlyMinor,
      existingMonthlyTotal: existingMonthlyTotalMinor,
      existingTotal: existingTotalMinor,
      buildCost: buildCostMinor,
      migrationCost: migrationCostMinor,
      trainingCost: trainingCostMinor,
      upfrontTotal: upfrontTotalMinor,
      customMonthlyCost: customMonthlyCostMinor,
      customMonthlyTotal: customMonthlyTotalMinor,
      customTotal: customTotalMinor,
      netSavings: netSavingsMinor,
      monthlySavings: monthlySavingsMinor,
      upfrontGap: upfrontGapMinor,
      paymentProcessingMonthly: paymentProcessingMonthlyMinor,
      paymentProcessingTotal: paymentProcessingTotalMinor,
    },
  };
}
