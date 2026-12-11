import assert from 'node:assert/strict';
import { calculateLoanInterest } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const result = calculateLoanInterest({ ...WORKED_EXAMPLE.inputs });
assert.ok(result);
assert.equal(result.principal, WORKED_EXAMPLE.outputs.principal);
assert.ok(
  Math.abs(result.periodicPayment - WORKED_EXAMPLE.outputs.periodicPayment) < 1e-6,
);
assert.equal(result.paymentCount, WORKED_EXAMPLE.outputs.paymentCount);
assert.ok(
  Math.abs(result.totalPayment - WORKED_EXAMPLE.outputs.totalPayment) < 1e-6,
);
assert.ok(
  Math.abs(result.totalInterest - WORKED_EXAMPLE.outputs.totalInterest) < 1e-6,
);
assert.equal(result.paymentLabel, WORKED_EXAMPLE.outputs.paymentLabel);
assert.equal(result.paymentsPerYear, WORKED_EXAMPLE.outputs.paymentsPerYear);

console.log('loan-interest/calculation.test.ts: ok');
