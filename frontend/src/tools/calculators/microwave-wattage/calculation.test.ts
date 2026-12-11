/**
 * Self-check for microwave wattage cooking-time formulas.
 * Run: npx tsx --test src/tools/calculators/microwave-wattage/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  calculateAdjustedCookingTime,
  calculateCookingTimeDifference,
  calculateCookingTimePercentageChange,
  calculateOriginalCookingTime,
  calculateRequiredMicrowaveWattage,
  convertMinutesToSeconds,
  formatCookingTime,
  formatMmSs,
  generateWattageComparison,
  parseCookingTime,
  roundCookingSeconds,
  roundN,
} from './calculation';
import { validateMicrowaveInputs } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

// Test 1 — 1000 W → 800 W
{
  const t = calculateAdjustedCookingTime(180, 1000, 800);
  assert.equal(t, 225);
  assert.equal(formatMmSs(t), '03:45');
}

// Test 2 — 800 W → 1000 W
{
  const t = calculateAdjustedCookingTime(300, 800, 1000);
  assert.equal(t, 240);
  assert.equal(formatMmSs(t), '04:00');
}

// Test 3 — 700 W → 900 W
{
  const t = calculateAdjustedCookingTime(300, 700, 900);
  assert.ok(Math.abs(t - 233.333333) < 1e-6);
  assert.equal(formatMmSs(t), '03:53');
}

// Test 4 — Same wattage
assert.equal(calculateAdjustedCookingTime(180, 900, 900), 180);

// Test 5 — 1200 W → 600 W
{
  const t = calculateAdjustedCookingTime(120, 1200, 600);
  assert.equal(t, 240);
  assert.equal(formatMmSs(t), '04:00');
}

// Test 6 — Difference
assert.equal(calculateCookingTimeDifference(180, 225), 45);

// Test 7 — Percentage
assert.equal(calculateCookingTimePercentageChange(180, 225), 25);

// Test 8 — Required wattage
assert.equal(calculateRequiredMicrowaveWattage(1000, 180, 150), 1200);

// Test 9 — Original time
assert.equal(calculateOriginalCookingTime(225, 800, 1000), 180);

// Test 10 — Minutes + seconds
assert.equal(convertMinutesToSeconds(4, 30), 270);

// Test 11 — Decimal minutes
assert.equal(parseCookingTime({ mode: 'decimal-minutes', decimalMinutes: 2.5 }), 150);

// Test 12 — Invalid wattage 0
{
  const input = createEmptyInput();
  input.originalPreset = 'custom';
  input.originalCustom = '0';
  const { ok, errors } = validateMicrowaveInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.originalWattage);
}

// Test 13 — Negative wattage
{
  const input = createEmptyInput();
  input.targetPreset = 'custom';
  input.targetCustom = '-800';
  const { ok, errors } = validateMicrowaveInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.targetWattage);
}

// Test 14 — Negative cooking time
{
  const input = createEmptyInput();
  input.timeEntry = 'total-seconds';
  input.totalSeconds = '-120';
  const { ok, errors } = validateMicrowaveInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.totalSeconds);
}

// Test 15 — Invalid seconds (>59 rejected)
{
  const input = createEmptyInput();
  input.timeEntry = 'min-sec';
  input.minutes = '2';
  input.seconds = '75';
  const { ok, errors } = validateMicrowaveInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.seconds);
}

// Test 18 — Comparison table dynamic
{
  const rows = generateWattageComparison(1000, 180);
  const at800 = rows.find((r) => r.wattage === 800);
  const at1500 = rows.find((r) => r.wattage === 1500);
  assert.ok(at800 && at1500);
  assert.equal(at800.timeSeconds, 225);
  assert.equal(at1500.timeSeconds, 120);
  assert.equal(roundCookingSeconds(at800.timeSeconds), 225);
  assert.equal(roundN(rows.find((r) => r.wattage === 700)!.timeSeconds, 3), 257.143);
}

{
  const t = calculateAdjustedCookingTime(
    WORKED_EXAMPLE.inputs.originalTimeSeconds,
    WORKED_EXAMPLE.inputs.originalWattage,
    WORKED_EXAMPLE.inputs.targetWattage,
  );
  assert.equal(t, WORKED_EXAMPLE.outputs.adjustedSeconds);
  assert.equal(formatMmSs(t), WORKED_EXAMPLE.outputs.mmss);
  assert.equal(formatCookingTime(t), WORKED_EXAMPLE.outputs.display);
}

console.log('microwave-wattage calculation.test.ts: ok');
