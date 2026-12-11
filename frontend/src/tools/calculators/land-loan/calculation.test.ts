import assert from 'node:assert/strict';
import { calculateLandLoanAmortization } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateLandLoanAmortization(WORKED_EXAMPLE.inputs);
assert.ok(example);
assert.equal(example.downPayment, WORKED_EXAMPLE.outputs.downPayment);
assert.equal(example.loanValue, WORKED_EXAMPLE.outputs.loanValue);
assert.equal(example.numberOfPayments, WORKED_EXAMPLE.outputs.numberOfPayments);
assert.ok(
  Math.abs(example.periodicRatePercent - WORKED_EXAMPLE.outputs.periodicRatePercent) < 1e-6,
);
assert.ok(
  Math.abs(example.periodicPayment - WORKED_EXAMPLE.outputs.periodicPayment) < 1e-6,
);
assert.ok(Math.abs(example.totalPayment - WORKED_EXAMPLE.outputs.totalPayment) < 1e-6);
assert.ok(Math.abs(example.totalInterest - WORKED_EXAMPLE.outputs.totalInterest) < 1e-6);

console.log('land-loan calculation.test.ts: ok');
