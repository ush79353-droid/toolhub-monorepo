import assert from 'node:assert/strict';
import { calculateAnnuityPayout } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateAnnuityPayout({ ...WORKED_EXAMPLE.inputs });
assert.ok(example);
assert.equal(example.mode, WORKED_EXAMPLE.outputs.mode);
assert.equal(example.currency, WORKED_EXAMPLE.outputs.currency);
assert.ok(
  Math.abs(example.periodicPayment - WORKED_EXAMPLE.outputs.periodicPayment) <
    1e-6,
);
assert.equal(example.paymentCount, WORKED_EXAMPLE.outputs.paymentCount);
assert.equal(example.durationYears, WORKED_EXAMPLE.outputs.durationYears);
assert.equal(example.durationMonths, WORKED_EXAMPLE.outputs.durationMonths);
assert.ok(
  Math.abs(example.totalInterest - WORKED_EXAMPLE.outputs.totalInterest) < 1e-6,
);
assert.equal(example.finalBalance, WORKED_EXAMPLE.outputs.finalBalance);
assert.ok(
  Math.abs(example.totalWithdrawn - WORKED_EXAMPLE.outputs.totalWithdrawn) <
    1e-6,
);
assert.equal(example.payoutFrequency, WORKED_EXAMPLE.outputs.payoutFrequency);
assert.equal(example.annuityType, WORKED_EXAMPLE.outputs.annuityType);
assert.equal(example.formattedPayment, WORKED_EXAMPLE.outputs.formattedPayment);
assert.equal(
  example.formattedTotalInterest,
  WORKED_EXAMPLE.outputs.formattedTotalInterest,
);
assert.equal(
  example.formattedFinalBalance,
  WORKED_EXAMPLE.outputs.formattedFinalBalance,
);
assert.equal(example.summaryPrimary, WORKED_EXAMPLE.outputs.summaryPrimary);
assert.equal(example.summaryInterest, WORKED_EXAMPLE.outputs.summaryInterest);

console.log('annuity-payout/calculation.test.ts: ok');
