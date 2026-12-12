/**
 * Self-check for standing desk height.
 * Run: npx tsx --test src/tools/calculators/standing-desk-height/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  cmToInches,
  computeSittingDeskCm,
  computeStandingCalories,
  computeStandingDeskCm,
  computeStandingDeskHeight,
  estimateStandingElbowCm,
  heightToCm,
  inchesToCm,
  weightToKg,
} from './calculation';
import { createEmptyInput } from './types';
import {
  evaluateStandingDeskHeight,
  validateStandingDeskHeightInputs,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.ok(Math.abs(cmToInches(254) - 100) < 1e-9);
assert.ok(Math.abs(inchesToCm(100) - 254) < 1e-9);
assert.equal(heightToCm(1.7, 'm'), 170);
assert.equal(Math.round(heightToCm(0, 'ftin', 5, 7)), 170);

assert.equal(estimateStandingElbowCm(170), 107.1);
assert.equal(
  computeStandingDeskCm({
    method: 'estimated',
    statureCm: 170,
    heightIncludesShoes: true,
    shoeHeightCm: 0,
    personalAdjustmentCm: 0,
  }).deskCm,
  107.1
);

{
  const measured = computeStandingDeskCm({
    method: 'measured-elbow',
    statureCm: 170,
    heightIncludesShoes: true,
    shoeHeightCm: 0,
    measuredElbowCm: 108,
    personalAdjustmentCm: 0,
  });
  assert.equal(measured.deskCm, 108);
  assert.equal(measured.isEstimate, false);
}

{
  const shoe = computeStandingDeskCm({
    method: 'estimated',
    statureCm: 170,
    heightIncludesShoes: false,
    shoeHeightCm: 2,
    personalAdjustmentCm: 0,
  });
  assert.equal(shoe.adjustedStatureCm, 172);
  assert.equal(shoe.deskCm, 108.4);
}

{
  const noDouble = computeStandingDeskCm({
    method: 'estimated',
    statureCm: 172,
    heightIncludesShoes: true,
    shoeHeightCm: 2,
    personalAdjustmentCm: 0,
  });
  assert.equal(noDouble.adjustedStatureCm, 172);
}

assert.equal(
  computeSittingDeskCm({
    seatHeightCm: 45,
    seatedElbowAboveSeatCm: 25,
    adjustmentCm: 0,
  }),
  70
);

assert.ok(Math.abs(weightToKg(2.2046226218, 'lb') - 1) < 1e-6);

{
  const c = computeStandingCalories({
    weightKg: 70,
    hoursStanding: 3,
    standingMet: 1.5,
    sittingMet: 1.3,
  });
  assert.equal(c.totalStandingCalories, 315);
  assert.equal(c.additionalStandingCalories, 42);
}

assert.equal(
  computeStandingCalories({ weightKg: 70, hoursStanding: 0 })
    .totalStandingCalories,
  0
);

{
  const bad = { ...createEmptyInput(), heightValue: '0' };
  assert.equal(validateStandingDeskHeightInputs(bad).ok, false);
}

{
  const bad = { ...createEmptyInput(), heightValue: '-10' };
  assert.equal(validateStandingDeskHeightInputs(bad).ok, false);
}

{
  const bad = {
    ...createEmptyInput(),
    focus: 'calories' as const,
    standingDuration: '-1',
  };
  assert.equal(validateStandingDeskHeightInputs(bad).ok, false);
}

{
  const { result } = evaluateStandingDeskHeight(createEmptyInput());
  assert.ok(result);
  assert.equal(result!.standingDeskCm, 107.1);
  assert.ok(Number.isFinite(result!.standingDeskCm));
}

{
  const example = computeStandingDeskHeight(WORKED_EXAMPLE.inputs);
  assert.ok(
    Math.abs(example.standingDeskCm - WORKED_EXAMPLE.outputs.standingDeskCm) < 1e-6,
  );
  assert.ok(
    Math.abs(example.standingDeskIn - WORKED_EXAMPLE.outputs.standingDeskIn) < 1e-6,
  );
  assert.equal(
    example.standingFeetInches.feet,
    WORKED_EXAMPLE.outputs.standingFeetInches.feet,
  );
  assert.ok(
    Math.abs(
      example.standingFeetInches.inches -
        WORKED_EXAMPLE.outputs.standingFeetInches.inches,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(
      example.standingRangeLowCm - WORKED_EXAMPLE.outputs.standingRangeLowCm,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(
      example.standingRangeHighCm - WORKED_EXAMPLE.outputs.standingRangeHighCm,
    ) < 1e-6,
  );
  assert.equal(example.standingMethod, WORKED_EXAMPLE.outputs.standingMethod);
  assert.equal(
    example.standingIsEstimate,
    WORKED_EXAMPLE.outputs.standingIsEstimate,
  );
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('standing-desk-height calculation.test.ts: ok');
