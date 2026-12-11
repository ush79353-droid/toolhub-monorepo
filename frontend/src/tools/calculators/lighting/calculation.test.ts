/**
 * Lighting Calculator — assert self-check.
 * Run: npx tsx src/tools/calculators/lighting/calculation.test.ts
 */

import assertStrict from 'node:assert/strict';
import {
  calculateAdjustedLampLumens,
  calculateAnnualElectricityCost,
  calculateBulbLumens,
  calculateDailyElectricityCost,
  calculateDailyEnergyConsumption,
  calculateEstimatedIlluminance,
  calculateLightingGrid,
  calculateLuminousEfficacy,
  calculateRequiredBulbs,
  calculateRequiredLumens,
  calculateRoomArea,
  calculateTotalLightingPower,
  convertAreaUnits,
  convertFootCandlesToLux,
  convertLuxToFootCandles,
  roundN,
} from './calculation';
import { createBlankInput, createEmptyInput, LUX_PER_FC } from './types';
import {
  evaluateLighting,
  validateLightingInputs,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(a: number, b: number, eps = 1e-6): boolean {
  return Math.abs(a - b) <= eps * Math.max(1, Math.abs(b));
}

// Test 1
assert(approx(calculateRoomArea(5, 4, 'm', 'm'), 20), 'T1');

// Test 2
assert(approx(calculateRequiredLumens(300, 20), 6000), 'T2');

// Test 3
assert(calculateRequiredBulbs(6000, 800) === 8, 'T3');

// Test 4
assert(approx(convertLuxToFootCandles(500), 500 / LUX_PER_FC, 1e-6), 'T4');
assert(approx(convertLuxToFootCandles(500), 46.4515, 1e-3), 'T4b');

// Test 5
assert(approx(convertFootCandlesToLux(100), 100 * LUX_PER_FC, 1e-6), 'T5');

// Test 6
assert(approx(calculateLuminousEfficacy(1000, 10)!, 100), 'T6');

// Test 7
assert(approx(calculateBulbLumens(10, 100), 1000), 'T7');

// Test 8
assert(approx(calculateAdjustedLampLumens(300, 20, 0.8, 0.8), 9375), 'T8');

// Test 9
assert(
  approx(calculateEstimatedIlluminance(6, 800, 20, 1, 1), 240),
  'T9'
);

// Test 10
assert(approx(calculateTotalLightingPower(8, 10), 80), 'T10');

// Test 11
assert(approx(calculateDailyEnergyConsumption(80, 5), 0.4), 'T11');

// Test 12
assert(approx(calculateDailyElectricityCost(0.4, 30), 12), 'T12');

// Test 13
assert(approx(calculateAnnualElectricityCost(12), 4380), 'T13');

// Test 14
assert(approx(convertAreaUnits(10, 'sqm', 'sqft'), 107.639104167, 1e-6), 'T14');

// Test 15 — zero area
{
  const e = validateLightingInputs({
    ...createEmptyInput(),
    areaSource: 'area',
    area: '0',
  });
  assert(!e.ok && !!e.errors.area, 'T15');
}

// Test 16 — zero bulb lumens
{
  const e = validateLightingInputs({
    ...createEmptyInput(),
    bulbLumenMode: 'direct',
    lumensPerBulb: '0',
  });
  assert(!e.ok && !!e.errors.lumensPerBulb, 'T16');
}

// Test 17 — invalid UF
{
  const e = validateLightingInputs({
    ...createEmptyInput(),
    showAdvanced: true,
    utilizationFactor: '1.5',
    maintenanceFactor: '0.8',
  });
  assert(!e.ok && !!e.errors.utilizationFactor, 'T17');
}

// Test 18 — hours > 24
{
  const e = validateLightingInputs({
    ...createEmptyInput(),
    showEnergy: true,
    hoursPerDay: '30',
  });
  assert(!e.ok && !!e.errors.hoursPerDay, 'T18');
}

// Test 19 — rounding up bulbs
assert(calculateRequiredBulbs(5001, 1000) === 6, 'T19');

// Test 20 — grid 6×4 m, 6 bulbs
{
  const g = calculateLightingGrid(600, 400, 6);
  assert(g != null && g.rows * g.cols >= 6, `T20 ${JSON.stringify(g)}`);
  assert(g!.bulbCount === 6, 'T20 count');
}

// Defaults evaluate to known sample
{
  const { result } = evaluateLighting(createEmptyInput());
  assert(result != null, 'default');
  assert(approx(result!.breakdown.roomAreaM2, 20), 'default area');
  // 431 lux × 20 = 8620 area lm; UF=MF=1; 10W×100=1000 lm → 9 bulbs
  assert(result!.breakdown.bulbsRequired === 9, `default bulbs ${result!.breakdown.bulbsRequired}`);
}

assert(!validateLightingInputs(createBlankInput()).ok, 'blank');

// Reverse mode fixture
{
  const input = createEmptyInput();
  input.mode = 'reverse';
  input.reverseBulbs = '6';
  input.bulbLumenMode = 'direct';
  input.lumensPerBulb = '800';
  const { result } = evaluateLighting(input);
  assert(
    result != null && approx(result.breakdown.estimatedLux, 240),
    `reverse ${result?.breakdown.estimatedLux}`
  );
}

{
  const example = calculateRoomArea(
    WORKED_EXAMPLE.inputs.length,
    WORKED_EXAMPLE.inputs.width,
    WORKED_EXAMPLE.inputs.lengthUnit,
    WORKED_EXAMPLE.inputs.widthUnit,
  );
  assertStrict.equal(example, WORKED_EXAMPLE.outputs.areaM2);
}

console.log('lighting calculation.test.ts: ok');
