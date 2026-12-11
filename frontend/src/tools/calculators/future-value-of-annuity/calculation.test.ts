/**
 * Runnable self-check for Future Value of Annuity Calculator.
 * Run: npx tsx src/tools/calculators/future-value-of-annuity/calculation.test.ts
 */
import assert from 'node:assert/strict';
import { calculateFutureValueOfAnnuity } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateFutureValueOfAnnuity({ ...WORKED_EXAMPLE.inputs });
assert.ok(example);
assert.ok(Math.abs(example.futureValue - WORKED_EXAMPLE.outputs.futureValue) < 1e-6);
assert.equal(example.numberOfPeriods, WORKED_EXAMPLE.outputs.numberOfPeriods);
assert.ok(
  Math.abs(example.periodicRatePercent - WORKED_EXAMPLE.outputs.periodicRatePercent) < 1e-6
);
assert.ok(
  Math.abs(
    example.equivalentInterestRatePercent -
      WORKED_EXAMPLE.outputs.equivalentInterestRatePercent
  ) < 1e-6
);

console.log('future-value-of-annuity/calculation.test.ts: ok');
