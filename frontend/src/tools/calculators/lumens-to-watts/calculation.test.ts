/**
 * Self-check for lumens ↔ watts formulas (ADR fixtures).
 * Run: npx tsx --test src/tools/calculators/lumens-to-watts/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  calculateDailyEnergy,
  calculateElectricityCost,
  calculateEnergySavingsPercent,
  calculateLuminousEfficacy,
  calculateLumensFromWatts,
  calculatePowerSavings,
  calculateTotalBulbPower,
  calculateWattsFromLumens,
  compareBulbPowerRequirements,
  convertKilolumensToLumens,
  convertLumensToKilolumens,
  roundN,
} from './calculation';
import { validateLumensWattsInputs } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

// Test 1 — Lumens to Watts
assert.equal(calculateWattsFromLumens(1000, 100), 10);

// Test 2 — Watts to Lumens
assert.equal(calculateLumensFromWatts(12, 100), 1200);

// Test 3 — Luminous Efficacy
assert.equal(calculateLuminousEfficacy(1200, 12), 100);

// Test 4 — Incandescent Power
assert.equal(calculateWattsFromLumens(900, 15), 60);

// Test 5 — LED Power
assert.equal(calculateWattsFromLumens(900, 100), 9);

// Test 6 — Power Savings
assert.equal(calculatePowerSavings(60, 9), 51);

// Test 7 — Percentage Savings
assert.equal(calculateEnergySavingsPercent(60, 9), 85);

// Test 8 — Total Bulb Power
assert.equal(calculateTotalBulbPower(10, 5), 50);

// Test 9 — Daily Energy
assert.equal(calculateDailyEnergy(50, 6), 0.3);

// Test 10 — Daily Cost
assert.equal(calculateElectricityCost(0.3, 30), 9);

// Test 11 — Kilolumen Conversion
assert.equal(convertLumensToKilolumens(2500), 2.5);

// Test 12 — Lumens Conversion
assert.equal(convertKilolumensToLumens(3), 3000);

// Test 13 — Zero Efficacy
{
  const input = createEmptyInput();
  input.mode = 'lumens-to-watts';
  input.efficacy = '0';
  input.lumens = '1000';
  const { ok, errors } = validateLumensWattsInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.efficacy);
  assert.ok(Number.isNaN(calculateWattsFromLumens(1000, 0)));
}

// Test 14 — Negative Lumens
{
  const input = createEmptyInput();
  input.lumens = '-100';
  const { ok, errors } = validateLumensWattsInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.lumens);
}

// Test 15 — Negative Wattage
{
  const input = createEmptyInput();
  input.mode = 'watts-to-lumens';
  input.watts = '-10';
  const { ok, errors } = validateLumensWattsInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.watts);
}

// Test 16 — Invalid Usage Hours
{
  const input = createEmptyInput();
  input.showEnergy = true;
  input.dailyUsageHours = '25';
  const { ok, errors } = validateLumensWattsInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.dailyUsageHours);
}

// Test 17 — Same Brightness Comparison
{
  const rows = compareBulbPowerRequirements(1000);
  assert.equal(rows.length, 6);
  assert.ok(rows.every((r) => r.watts > 0));
  const led = rows.find((r) => r.bulbType === 'led');
  const inc = rows.find((r) => r.bulbType === 'incandescent');
  assert.ok(led && inc);
  assert.equal(roundN(led.watts, 2), 10);
  assert.equal(roundN(inc.watts, 2), 66.67);
  assert.notEqual(led.watts, inc.watts);
}

assert.equal(
  calculateWattsFromLumens(
    WORKED_EXAMPLE.inputs.lumens,
    WORKED_EXAMPLE.inputs.efficacy,
  ),
  WORKED_EXAMPLE.outputs.watts,
);

console.log('lumens-to-watts calculation.test.ts: ok');
