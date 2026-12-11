/**
 * Deferred annuity fixtures + worked-example lock.
 * Run: npx tsx src/tools/calculators/deferred-annuity/calculation.test.ts
 */

import assert from 'node:assert/strict';
import { calculateDeferredAnnuity } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const result = calculateDeferredAnnuity(WORKED_EXAMPLE.inputs);
  assert.ok(result);
  assert.ok(
    Math.abs(
      result!.balanceAtFirstWithdrawal - WORKED_EXAMPLE.outputs.balanceAtFirstWithdrawal,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(result!.monthlyWithdrawal - WORKED_EXAMPLE.outputs.monthlyWithdrawal) < 1e-6,
  );
  assert.ok(
    Math.abs(result!.totalWithdrawal - WORKED_EXAMPLE.outputs.totalWithdrawal) < 1e-6,
  );
  assert.equal(result!.totalContribution, WORKED_EXAMPLE.outputs.totalContribution);
  assert.ok(Math.abs(result!.totalReturn - WORKED_EXAMPLE.outputs.totalReturn) < 1e-6);
  assert.equal(result!.numberOfWithdrawals, WORKED_EXAMPLE.outputs.numberOfWithdrawals);
  assert.equal(result!.lastWithdrawalDateIso, WORKED_EXAMPLE.outputs.lastWithdrawalDateIso);
  assert.equal(result!.deferralMonths, WORKED_EXAMPLE.outputs.deferralMonths);
}

console.log('deferred-annuity calculation.test.ts: ok');
