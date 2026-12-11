/**
 * Deferred payment loan fixtures + worked-example lock.
 * Run: npx tsx src/tools/calculators/deferred-payment-loan/calculation.test.ts
 */

import assert from 'node:assert/strict';
import { calculateDeferredPaymentLoan } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const result = calculateDeferredPaymentLoan(WORKED_EXAMPLE.inputs);
  assert.ok(result);
  assert.ok(
    Math.abs(
      result!.originalMonthlyPayment - WORKED_EXAMPLE.outputs.originalMonthlyPayment,
    ) < 1e-6,
  );
  assert.equal(result!.originalTermMonths, WORKED_EXAMPLE.outputs.originalTermMonths);
  assert.equal(
    result!.balanceAtDefermentStart,
    WORKED_EXAMPLE.outputs.balanceAtDefermentStart,
  );
  assert.ok(
    Math.abs(
      result!.balanceAfterDeferment - WORKED_EXAMPLE.outputs.balanceAfterDeferment,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(result!.deferredInterest - WORKED_EXAMPLE.outputs.deferredInterest) < 1e-6,
  );
  assert.equal(result!.cashDuringDeferment, WORKED_EXAMPLE.outputs.cashDuringDeferment);
  assert.ok(
    Math.abs(
      result!.without.monthlyPayment - WORKED_EXAMPLE.outputs.without.monthlyPayment,
    ) < 1e-6,
  );
  assert.equal(result!.without.payoffDate, WORKED_EXAMPLE.outputs.without.payoffDate);
  assert.ok(
    Math.abs(
      result!.withDefer.monthlyPayment - WORKED_EXAMPLE.outputs.withDefer.monthlyPayment,
    ) < 1e-6,
  );
  assert.equal(result!.withDefer.payoffDate, WORKED_EXAMPLE.outputs.withDefer.payoffDate);
  assert.equal(result!.withDefer.termMonths, WORKED_EXAMPLE.outputs.withDefer.termMonths);
}

console.log('deferred-payment-loan calculation.test.ts: ok');
