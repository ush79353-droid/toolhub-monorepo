/**
 * Self-check for cycle-time formulas.
 * Run: npx tsx --test src/tools/calculators/cycle-time/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  calculateCycleTime,
  calculateProductionTime,
  calculateUnits,
  combinedCycleTime,
  cycleReductionPercent,
  outputPerHour,
  rateIncreasePercent,
  taktTime,
  toMinutes,
  weeklyNetMinutes,
} from './calculation';
import { validateCycleTimeInputs } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

// Test 1
assert.equal(calculateCycleTime(480, 120), 4);

// Test 2
assert.equal(calculateProductionTime(5, 100), 500);

// Test 3
assert.equal(calculateUnits(600, 5), 120);

// Test 4
assert.equal(calculateCycleTime(toMinutes(2, 'hours'), 60), 2);

// Test 5
{
  const w = weeklyNetMinutes({
    days: 5,
    hoursPerDay: 8,
    breakMinutesPerDay: 30,
    downtimeMinutesPerDay: 15,
  });
  assert.equal(w.scheduledMinutes, 2400);
  assert.equal(w.breakMinutes, 150);
  assert.equal(w.downtimeMinutes, 75);
  assert.equal(w.netMinutes, 2175);
  const ct = calculateCycleTime(2175, 450);
  assert.ok(Math.abs(ct - 4.833333333) < 1e-6);
}

// Test 6
assert.equal(taktTime(420, 140), 3);

// Test 7
assert.equal(outputPerHour(5), 12);

// Test 8
assert.equal(cycleReductionPercent(5, 4), 20);
assert.equal(rateIncreasePercent(5, 4), 25);

// Test 9
{
  const input = createEmptyInput();
  input.unitsProduced = '0';
  const { ok, errors } = validateCycleTimeInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.unitsProduced);
}

// Test 10
{
  const input = createEmptyInput();
  input.productionTime = '-100';
  const { ok, errors } = validateCycleTimeInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.productionTime);
}

// Test 11
{
  const input = createEmptyInput();
  input.calcMode = 'weekly';
  input.hoursPerDay = '8';
  input.breakMinutes = '300';
  input.downtimeMinutes = '240';
  const { ok, errors } = validateCycleTimeInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.form);
}

// Test 12
{
  const a = calculateCycleTime(240, 60);
  const b = calculateCycleTime(240, 80);
  assert.equal(a, 4);
  assert.equal(b, 3);
  const c = combinedCycleTime([
    { timeMinutes: 240, units: 60 },
    { timeMinutes: 240, units: 80 },
  ]);
  assert.ok(Math.abs(c - 480 / 140) < 1e-12);
}

{
  const ct = calculateCycleTime(
    WORKED_EXAMPLE.inputs.netTimeMinutes,
    WORKED_EXAMPLE.inputs.units,
  );
  assert.equal(ct, WORKED_EXAMPLE.outputs.cycleTimeMinutes);
}

console.log('cycle-time calculation.test.ts: ok');
