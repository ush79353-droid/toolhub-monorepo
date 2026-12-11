import assert from 'node:assert/strict';
import { calculateMortgageInterest } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateMortgageInterest(WORKED_EXAMPLE.inputs);
assert.ok(example);
assert.ok(
  Math.abs(example.baseMonthlyPayment - WORKED_EXAMPLE.outputs.baseMonthlyPayment) < 1e-6,
);
assert.ok(Math.abs(example.monthlyPayment - WORKED_EXAMPLE.outputs.monthlyPayment) < 1e-6);
assert.ok(Math.abs(example.aprPercent - WORKED_EXAMPLE.outputs.aprPercent) < 1e-6);
assert.ok(Math.abs(example.mortgageInterest - WORKED_EXAMPLE.outputs.mortgageInterest) < 1e-6);
assert.ok(Math.abs(example.totalPayments - WORKED_EXAMPLE.outputs.totalPayments) < 1e-6);
assert.equal(example.pointsCost, WORKED_EXAMPLE.outputs.pointsCost);

console.log('mortgage-interest/calculation.test.ts: ok');
