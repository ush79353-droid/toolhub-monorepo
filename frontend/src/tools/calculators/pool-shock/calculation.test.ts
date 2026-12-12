/**
 * Self-check for pool shock chlorine formulas.
 * Run: npx tsx --test src/tools/calculators/pool-shock/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  calculateAvailableChlorineMassG,
  calculateBreakpointDemandPpm,
  calculateCombinedChlorine,
  calculateGranularProductMassG,
  calculateLiquidProductVolumeL,
  calculatePoolShock,
  convertVolumeToLiters,
  roundN,
} from './calculation';
import { validatePoolShockInputs } from './validation';
import { createEmptyInput, L_PER_US_GAL } from './types';
import { WORKED_EXAMPLE } from './worked-example';

// Test 1 — Combined chlorine
assert.equal(calculateCombinedChlorine(3, 1), 2);

// Test 2 — Zero combined
assert.equal(calculateCombinedChlorine(2, 2), 0);

// Test 3 — Invalid TAC < FAC
{
  const input = createEmptyInput();
  input.tac = '1';
  input.fac = '3';
  const { ok, errors } = validatePoolShockInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.tac);
}

// Test 4 — Pure available chlorine
assert.equal(calculateAvailableChlorineMassG(10000, 5), 50);

// Test 5 — Granular product
assert.ok(
  Math.abs(calculateGranularProductMassG(50, 65) - 76.9230769) < 1e-6
);

// Test 6 — Liquid shock
assert.equal(calculateLiquidProductVolumeL(50, 100), 0.5);

// Test 7 — Breakpoint estimate
assert.equal(calculateBreakpointDemandPpm(1, 10), 10);

// Test 8 — Invalid volume
{
  const input = createEmptyInput();
  input.volume = '-500';
  const { ok, errors } = validatePoolShockInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.volume);
}

// Test 9 — Invalid strength 0%
{
  const input = createEmptyInput();
  input.shockType = 'cal-hypo';
  input.granularPercent = '0';
  const { ok, errors } = validatePoolShockInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.granularPercent);
}

// Test 10 — Invalid strength 110%
{
  const input = createEmptyInput();
  input.granularPercent = '110';
  const { ok, errors } = validatePoolShockInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.granularPercent);
}

// Test 11 — US gallon conversion
{
  const liters = convertVolumeToLiters(1000, 'gal-us');
  assert.equal(liters, 1000 * L_PER_US_GAL);
  assert.equal(roundN(liters, 2), 3785.41);
}

{
  const example = calculatePoolShock(WORKED_EXAMPLE.inputs);
  assert.equal(example.breakdown.cacPpm, WORKED_EXAMPLE.outputs.cacPpm);
  assert.equal(
    example.breakdown.availableChlorineG,
    WORKED_EXAMPLE.outputs.availableChlorineG,
  );
  assert.ok(
    Math.abs(
      (example.breakdown.productMassG ?? NaN) -
        WORKED_EXAMPLE.outputs.productMassG,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(
      (example.breakdown.productMassKg ?? NaN) -
        WORKED_EXAMPLE.outputs.productMassKg,
    ) < 1e-6,
  );
  assert.equal(
    example.breakdown.chlorineIncreasePpm,
    WORKED_EXAMPLE.outputs.chlorineIncreasePpm,
  );
}

console.log('pool-shock calculation.test.ts: ok');
