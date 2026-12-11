/**
 * Immediate Annuity Calculator — minimal Node assert + worked example lock.
 * Run: npx tsx src/tools/calculators/immediate-annuity/calculation.test.ts
 */

import assert from 'node:assert/strict';
import { calculateImmediateAnnuity } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const result = calculateImmediateAnnuity({
  mode: WORKED_EXAMPLE.inputs.mode,
  paymentFrequency: WORKED_EXAMPLE.inputs.paymentFrequency,
  compoundingFrequency: WORKED_EXAMPLE.inputs.compoundingFrequency,
  annuityType: WORKED_EXAMPLE.inputs.annuityType,
  startDate: WORKED_EXAMPLE.inputs.startDate,
  amountToInvest: WORKED_EXAMPLE.inputs.amountToInvest,
  withdrawalAmount: WORKED_EXAMPLE.inputs.withdrawalAmount,
  termYears: WORKED_EXAMPLE.inputs.termYears,
  annualRatePercent: WORKED_EXAMPLE.inputs.annualRatePercent,
  periodGrowth: WORKED_EXAMPLE.inputs.periodGrowth,
  remainingBalance: WORKED_EXAMPLE.inputs.remainingBalance,
});
assert.ok(result);
assert.ok(
  Math.abs(result.engine.periodicPayment - WORKED_EXAMPLE.outputs.periodicPayment) < 1e-6,
);
assert.equal(result.engine.numberOfPayments, WORKED_EXAMPLE.outputs.numberOfPayments);
assert.ok(
  Math.abs(result.engine.totalPayments - WORKED_EXAMPLE.outputs.totalPayments) < 1e-6,
);
assert.ok(Math.abs(result.engine.totalReturn - WORKED_EXAMPLE.outputs.totalReturn) < 1e-6);
assert.equal(result.lengthYears, WORKED_EXAMPLE.outputs.lengthYears);
assert.ok(Math.abs(result.ratePercent - WORKED_EXAMPLE.outputs.ratePercent) < 1e-6);

console.log('immediate-annuity/calculation.test.ts: ok');
