import assert from 'node:assert/strict';
import { calculateAnnuity } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateAnnuity({ ...WORKED_EXAMPLE.inputs });
assert.ok(example);
assert.equal(example.openingBalance, WORKED_EXAMPLE.outputs.openingBalance);
assert.ok(
  Math.abs(example.finalBalance - WORKED_EXAMPLE.outputs.finalBalance) < 1e-6,
);
assert.equal(example.periodicPayment, WORKED_EXAMPLE.outputs.periodicPayment);
assert.equal(example.totalPayments, WORKED_EXAMPLE.outputs.totalPayments);
assert.ok(
  Math.abs(example.totalReturn - WORKED_EXAMPLE.outputs.totalReturn) < 1e-6,
);
assert.equal(example.numberOfPayments, WORKED_EXAMPLE.outputs.numberOfPayments);
assert.equal(example.lastPaymentDate, WORKED_EXAMPLE.outputs.lastPaymentDate);
assert.ok(
  Math.abs(example.solvedValue - WORKED_EXAMPLE.outputs.solvedValue) < 1e-6,
);
assert.equal(example.direction, WORKED_EXAMPLE.outputs.direction);

console.log('annuity/calculation.test.ts: ok');
