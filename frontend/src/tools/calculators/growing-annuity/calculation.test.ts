import assert from 'node:assert/strict';
import { calculateGrowingAnnuity } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateGrowingAnnuity({
  solveFor: WORKED_EXAMPLE.inputs.solveFor,
  direction: WORKED_EXAMPLE.inputs.direction,
  paymentFrequency: WORKED_EXAMPLE.inputs.paymentFrequency,
  compoundingFrequency: WORKED_EXAMPLE.inputs.compoundingFrequency,
  annuityType: WORKED_EXAMPLE.inputs.annuityType,
  startDate: WORKED_EXAMPLE.inputs.startDate,
  openingBalance: WORKED_EXAMPLE.inputs.openingBalance,
  firstPaymentAbs: WORKED_EXAMPLE.inputs.firstPaymentAbs,
  termYears: WORKED_EXAMPLE.inputs.termYears,
  annualRatePercent: WORKED_EXAMPLE.inputs.annualRatePercent,
  periodGrowth: WORKED_EXAMPLE.inputs.periodGrowth,
  targetFinalBalance: WORKED_EXAMPLE.inputs.targetFinalBalance,
});
assert.ok(example);
assert.equal(example.openingBalance, WORKED_EXAMPLE.outputs.openingBalance);
assert.ok(Math.abs(example.finalBalance - WORKED_EXAMPLE.outputs.finalBalance) < 1e-6);
assert.equal(example.periodicPayment, WORKED_EXAMPLE.outputs.periodicPayment);
assert.ok(Math.abs(example.totalPayments - WORKED_EXAMPLE.outputs.totalPayments) < 1e-6);
assert.ok(Math.abs(example.totalReturn - WORKED_EXAMPLE.outputs.totalReturn) < 1e-6);
assert.equal(example.numberOfPayments, WORKED_EXAMPLE.outputs.numberOfPayments);
assert.equal(example.lastPaymentDate, WORKED_EXAMPLE.outputs.lastPaymentDate);
assert.ok(Math.abs(example.solvedValue - WORKED_EXAMPLE.outputs.solvedValue) < 1e-6);
assert.equal(example.direction, WORKED_EXAMPLE.outputs.direction);

console.log('growing-annuity/calculation.test.ts: ok');
