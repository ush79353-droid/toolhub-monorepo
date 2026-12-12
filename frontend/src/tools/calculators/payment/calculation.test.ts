import assert from 'node:assert/strict';
import { calculatePayment } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const result = calculatePayment({ ...WORKED_EXAMPLE.inputs });
assert.ok(result);
assert.ok(
  Math.abs(result.monthlyPayment - WORKED_EXAMPLE.outputs.monthlyPayment) < 1e-6,
);
assert.equal(result.numberOfPayments, WORKED_EXAMPLE.outputs.numberOfPayments);
assert.ok(
  Math.abs(result.totalRepayment - WORKED_EXAMPLE.outputs.totalRepayment) < 1e-6,
);
assert.ok(
  Math.abs(result.totalInterest - WORKED_EXAMPLE.outputs.totalInterest) < 1e-6,
);
assert.equal(result.termYearsDisplay, WORKED_EXAMPLE.outputs.termYearsDisplay);

console.log('payment/calculation.test.ts: ok');
