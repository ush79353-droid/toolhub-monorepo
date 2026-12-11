import assert from 'node:assert/strict';
import { calculateMortgageComparison } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateMortgageComparison(WORKED_EXAMPLE.inputs);
assert.ok(example);
assert.equal(example.loanAmount, WORKED_EXAMPLE.outputs.loanAmount);
assert.equal(example.downPaymentPercent, WORKED_EXAMPLE.outputs.downPaymentPercent);
assert.ok(Math.abs(example.periodicPayment - WORKED_EXAMPLE.outputs.periodicPayment) < 1e-6);
assert.equal(example.paymentCount, WORKED_EXAMPLE.outputs.paymentCount);
assert.ok(Math.abs(example.totalPayments - WORKED_EXAMPLE.outputs.totalPayments) < 1e-6);
assert.ok(Math.abs(example.totalInterest - WORKED_EXAMPLE.outputs.totalInterest) < 1e-6);
assert.ok(Math.abs(example.totalWithCosts - WORKED_EXAMPLE.outputs.totalWithCosts) < 1e-6);
assert.equal(example.payoffDate, WORKED_EXAMPLE.outputs.payoffDate);

console.log('mortgage-comparison/calculation.test.ts: ok');
