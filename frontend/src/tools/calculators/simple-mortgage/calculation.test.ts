import assert from 'node:assert/strict';
import {
  calculateMonthlyPayment,
  formatSimpleMortgageMoney,
  termToPaymentCount,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const n = termToPaymentCount(
    WORKED_EXAMPLE.inputs.term,
    WORKED_EXAMPLE.inputs.termUnit
  );
  assert.equal(n, WORKED_EXAMPLE.outputs.paymentCount);
  const monthly = calculateMonthlyPayment({
    principal: WORKED_EXAMPLE.inputs.principal,
    annualRatePercent: WORKED_EXAMPLE.inputs.annualRatePercent,
    paymentCount: n!,
  });
  assert.ok(monthly != null);
  assert.ok(
    Math.abs(monthly! - WORKED_EXAMPLE.outputs.monthlyPayment) < 1e-6
  );
  assert.equal(
    formatSimpleMortgageMoney(monthly!, 'PKR'),
    WORKED_EXAMPLE.outputs.formattedMonthlyPayment
  );
}

console.log('simple-mortgage calculation.test.ts: ok');
