/**
 * Run: cd frontend && npx tsx src/tools/calculators/va-mortgage/calculation.test.ts
 */
import assert from 'node:assert/strict';
import { calculateVaMortgage } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const worked = calculateVaMortgage({ ...WORKED_EXAMPLE.inputs });
  assert.ok(worked);
  assert.equal(worked!.baseLoanAmount, WORKED_EXAMPLE.outputs.baseLoanAmount);
  assert.equal(worked!.fundingFeeRatePercent, WORKED_EXAMPLE.outputs.fundingFeeRatePercent);
  assert.equal(worked!.fundingFee, WORKED_EXAMPLE.outputs.fundingFee);
  assert.equal(worked!.loanAmount, WORKED_EXAMPLE.outputs.loanAmount);
  assert.equal(worked!.paymentCount, WORKED_EXAMPLE.outputs.paymentCount);
  assert.ok(
    Math.abs(worked!.monthlyPayment - WORKED_EXAMPLE.outputs.monthlyPayment) < 1e-6,
  );
}

console.log('va-mortgage calculation.test.ts: ok');