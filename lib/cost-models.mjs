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
