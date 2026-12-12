import assert from 'node:assert/strict';
import {
  calculateMonthlyPayment,
  termToPaymentCount,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(termToPaymentCount(0, 0), null);
assert.equal(
  calculateMonthlyPayment({
    principal: 0,
    annualRatePercent: 5,
    paymentCount: 12,
  }),
  null
);

const paymentCount = termToPaymentCount(
  WORKED_EXAMPLE.inputs.termYears,
  WORKED_EXAMPLE.inputs.termMonths
);
assert.equal(paymentCount, WORKED_EXAMPLE.outputs.paymentCount);

const monthlyPayment = calculateMonthlyPayment({
  principal: WORKED_EXAMPLE.inputs.principal,
  annualRatePercent: WORKED_EXAMPLE.inputs.annualRatePercent,
  paymentCount: paymentCount!,
});
assert.ok(monthlyPayment != null);
assert.ok(
  Math.abs(monthlyPayment! - WORKED_EXAMPLE.outputs.monthlyPayment) < 1e-6
);

console.log('student-loan calculation.test.ts: ok');
