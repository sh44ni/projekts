import assert from 'node:assert/strict';
import { compareCosts, EXAMPLE_TCO, EXAMPLE_WALLET } from '../lib/cost-models.mjs';
const tco = compareCosts(EXAMPLE_TCO);
assert.equal(tco.a.total, 18480);
assert.equal(tco.b.total, 20120);
assert.equal(tco.difference, -1640);
const wallet = compareCosts(EXAMPLE_WALLET);
assert.equal(wallet.a.total, 4380);
assert.equal(wallet.b.total, 7640);
assert.equal(wallet.crossingMonth, 79);
const zero = compareCosts({ months: 24, aSetup: 0, aMonthly: 0, bSetup: 0, bMonthly: 0 });
assert.equal(zero.a.total, 0); assert.equal(zero.crossingMonth, null);
for (const bad of [-1, Infinity, '', 'not-a-number', null, false]) assert.throws(() => compareCosts({ ...EXAMPLE_TCO, aSetup: bad }), RangeError);
for (const months of [0, 1.5, 121]) assert.throws(() => compareCosts({ ...EXAMPLE_TCO, months }), RangeError);
// No positive crossing when one option is cheaper both initially and monthly.
assert.equal(compareCosts({ months: 12, aSetup: 10, aMonthly: 10, bSetup: 20, bMonthly: 20 }).crossingMonth, null);
console.log('Cost models passed independent examples, validation, zero and crossing cases.');
