import assert from 'node:assert/strict';
import { calculateMortgageRate } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateMortgageRate(WORKED_EXAMPLE.inputs);
assert.ok(example);
assert.ok(
  Math.abs(example.baseMonthlyPayment - WORKED_EXAMPLE.outputs.baseMonthlyPayment) < 1e-6,
);
assert.ok(Math.abs(example.monthlyPayment - WORKED_EXAMPLE.outputs.monthlyPayment) < 1e-6);
assert.ok(Math.abs(example.aprPercent - WORKED_EXAMPLE.outputs.aprPercent) < 1e-6);
assert.ok(Math.abs(example.paidInterest - WORKED_EXAMPLE.outputs.paidInterest) < 1e-6);
assert.ok(Math.abs(example.totalPayments - WORKED_EXAMPLE.outputs.totalPayments) < 1e-6);
assert.equal(example.pointsCost, WORKED_EXAMPLE.outputs.pointsCost);

console.log('mortgage-rate/calculation.test.ts: ok');
