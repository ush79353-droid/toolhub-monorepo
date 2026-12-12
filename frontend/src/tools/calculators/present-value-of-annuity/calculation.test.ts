/**
 * Present Value of Annuity — minimal engine + worked-example lock.
 * Run: npx tsx src/tools/calculators/present-value-of-annuity/calculation.test.ts
 */
import assert from 'node:assert/strict';
import { calculatePresentValueOfAnnuity } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const worked = calculatePresentValueOfAnnuity(WORKED_EXAMPLE.inputs);
assert.ok(worked);
assert.ok(
  Math.abs(worked.presentValue - WORKED_EXAMPLE.outputs.presentValue) < 1e-6,
);
assert.equal(worked.numberOfPeriods, WORKED_EXAMPLE.outputs.numberOfPeriods);
assert.equal(worked.termYears, WORKED_EXAMPLE.outputs.termYears);
assert.ok(
  Math.abs(
    worked.periodicRatePercent - WORKED_EXAMPLE.outputs.periodicRatePercent,
  ) < 1e-6,
);
assert.ok(
  Math.abs(
    worked.equivalentInterestRatePercent -
      WORKED_EXAMPLE.outputs.equivalentInterestRatePercent,
  ) < 1e-6,
);

console.log('present-value-of-annuity/calculation.test.ts: ok');
