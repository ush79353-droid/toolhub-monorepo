import assert from 'node:assert/strict';
import { calculateLoanInterestRate } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateLoanInterestRate(WORKED_EXAMPLE.inputs);
assert.ok(example);
assert.ok(
  Math.abs(example.annualNominalPercent - WORKED_EXAMPLE.outputs.annualNominalPercent) <
    1e-6,
);
assert.ok(example.periodicRatePercent != null);
assert.ok(
  Math.abs(example.periodicRatePercent - WORKED_EXAMPLE.outputs.periodicRatePercent) <
    1e-6,
);
assert.ok(Math.abs(example.earPercent - WORKED_EXAMPLE.outputs.earPercent) < 1e-6);
assert.ok(example.aprPercent != null);
assert.ok(Math.abs(example.aprPercent - WORKED_EXAMPLE.outputs.aprPercent) < 1e-6);
assert.equal(example.totalPayments, WORKED_EXAMPLE.outputs.totalPayments);
assert.equal(example.totalInterest, WORKED_EXAMPLE.outputs.totalInterest);
assert.equal(example.additionalFees, WORKED_EXAMPLE.outputs.additionalFees);
assert.equal(
  example.adjustedPeriodicPayment,
  WORKED_EXAMPLE.outputs.adjustedPeriodicPayment,
);
assert.equal(
  example.formattedAnnualNominal,
  WORKED_EXAMPLE.outputs.formattedAnnualNominal,
);
assert.equal(
  example.formattedPeriodicRate,
  WORKED_EXAMPLE.outputs.formattedPeriodicRate,
);
assert.equal(example.formattedEar, WORKED_EXAMPLE.outputs.formattedEar);
assert.equal(example.formattedApr, WORKED_EXAMPLE.outputs.formattedApr);
assert.equal(
  example.formattedTotalPayments,
  WORKED_EXAMPLE.outputs.formattedTotalPayments,
);
assert.equal(
  example.formattedTotalInterest,
  WORKED_EXAMPLE.outputs.formattedTotalInterest,
);

console.log('interest-rate/calculation.test.ts: ok');
