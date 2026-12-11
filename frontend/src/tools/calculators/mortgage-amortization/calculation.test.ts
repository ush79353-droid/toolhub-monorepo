import assert from 'node:assert/strict';
import { calculateMortgageAmortization } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateMortgageAmortization(WORKED_EXAMPLE.inputs);
assert.ok(example);
assert.equal(example.downPayment, WORKED_EXAMPLE.outputs.downPayment);
assert.equal(example.loanAmount, WORKED_EXAMPLE.outputs.loanAmount);
assert.ok(Math.abs(example.monthlyMortgage - WORKED_EXAMPLE.outputs.monthlyMortgage) < 1e-6);
assert.ok(
  Math.abs(example.totalMortgagePayments - WORKED_EXAMPLE.outputs.totalMortgagePayments) < 1e-6,
);
assert.ok(Math.abs(example.totalInterest - WORKED_EXAMPLE.outputs.totalInterest) < 1e-6);
assert.equal(example.paymentCount, WORKED_EXAMPLE.outputs.paymentCount);
assert.ok(
  Math.abs(example.monthlyOutOfPocket - WORKED_EXAMPLE.outputs.monthlyOutOfPocket) < 1e-6,
);
assert.ok(Math.abs(example.totalOutOfPocket - WORKED_EXAMPLE.outputs.totalOutOfPocket) < 1e-6);
assert.equal(example.payoffLabel, WORKED_EXAMPLE.outputs.payoffLabel);

console.log('mortgage-amortization/calculation.test.ts: ok');
