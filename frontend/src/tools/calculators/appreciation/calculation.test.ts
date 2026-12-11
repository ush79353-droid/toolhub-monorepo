/**
 * Appreciation Calculator — assert-based self-check + worked example lock.
 * Run: npx tsx src/tools/calculators/appreciation/calculation.test.ts
 */

import assert from 'node:assert/strict';
import { calculateAppreciation } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const example = calculateAppreciation(
    WORKED_EXAMPLE.inputs.startingValue,
    WORKED_EXAMPLE.inputs.appreciationRatePercent,
    WORKED_EXAMPLE.inputs.years,
    WORKED_EXAMPLE.inputs.months,
    WORKED_EXAMPLE.inputs.ratePeriod,
    WORKED_EXAMPLE.inputs.currency,
  );
  assert.ok(example);
  assert.equal(example.periods, WORKED_EXAMPLE.outputs.periods);
  assert.ok(
    Math.abs(example.finalValue - WORKED_EXAMPLE.outputs.finalValue) < 1e-6,
  );
  assert.equal(
    example.formattedFinalValue,
    WORKED_EXAMPLE.outputs.formattedFinalValue,
  );
}

console.log('appreciation/calculation.test.ts: ok');
