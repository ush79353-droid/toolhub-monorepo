/**
 * Hot Tub Cost — assert self-check.
 * Run: npx tsx src/tools/calculators/hot-tub-cost/calculation.test.ts
 */

import {
  calculateHotTub,
  calculateHotTubEnergy,
  calculateHotTubElectricityCost,
  calculateHotTubHeatingTime,
  calculateHotTubSavings,
  calculateWaterHeatingEnergy,
  convertWattsToKilowatts,
  periodFromDaily,
  toKW,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateHotTub, validateHotTubInputs } from './validation';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(a: number, b: number, eps = 1e-6): boolean {
  return Math.abs(a - b) <= eps * Math.max(1, Math.abs(b));
}

// Test 1
assert(approx(convertWattsToKilowatts(1000), 1), 'T1');
assert(approx(toKW(1000, 'W'), 1), 'T1b');

// Test 2
assert(approx(calculateHotTubEnergy(1, 2), 2), 'T2');

// Test 3
assert(approx(calculateHotTubElectricityCost(2, 0.12), 0.24), 'T3');

// Test 4
{
  const m = periodFromDaily(2, 0.12, 30);
  assert(approx(m.energyKWh, 60) && approx(m.cost, 7.2), 'T4');
}

// Test 5
{
  const y = periodFromDaily(2, 0.12, 365);
  assert(approx(y.energyKWh, 730), 'T5');
}

// Test 6
assert(approx(calculateHotTubElectricityCost(730, 0.12), 87.6), 'T6');

// Test 7 — water heating thermal
{
  const h = calculateWaterHeatingEnergy({
    volumeLiters: 1000,
    initialC: 20,
    targetC: 38,
    efficiencyDecimal: 0.95,
  });
  assert(approx(h.thermalEnergyKWh, 20.93, 1e-3), `T7 ${h.thermalEnergyKWh}`);
  // Test 8
  assert(approx(h.electricalEnergyKWh, 22.0315789, 1e-3), `T8 ${h.electricalEnergyKWh}`);
  // Test 9
  const t = calculateHotTubHeatingTime(h.electricalEnergyKWh, 3);
  assert(t != null && approx(t, 7.3438596, 1e-3), `T9 ${t}`);
}

// Test 10
assert(approx(calculateHotTubEnergy(0.2, 8), 1.6), 'T10');

// Test 11
assert(approx(calculateHotTubEnergy(0.05, 24), 1.2), 'T11');

// Test 12–14
{
  const s = calculateHotTubSavings({
    currentMonthlyKWh: 300,
    improvedMonthlyKWh: 240,
    rate: 0.15,
  });
  assert(approx(s.energySavedKWh, 60), 'T12');
  assert(approx(s.monthlySavings, 9), 'T13');
  assert(approx(s.yearlySavings, 108), 'T14');
}

// Test 15 — zero usage
{
  const input = createEmptyInput();
  input.power = '1000';
  input.usage = '0';
  const r = calculateHotTub(input)!;
  assert(approx(r.daily.energyKWh, 0) && approx(r.daily.cost, 0), 'T15');
}

// Test 16
{
  const e = validateHotTubInputs({ ...createEmptyInput(), power: '-500' });
  assert(!!e.power, 'T16');
}

// Test 17
{
  const e = validateHotTubInputs({
    ...createEmptyInput(),
    electricityRate: '-0.12',
  });
  assert(!!e.electricityRate, 'T17');
}

// Test 18
{
  const e = validateHotTubInputs({
    ...createEmptyInput(),
    mode: 'advanced',
    heaterEfficiency: '120',
  });
  assert(!!e.heaterEfficiency, 'T18');
}

// Test 19 — target below initial
{
  const h = calculateWaterHeatingEnergy({
    volumeLiters: 1000,
    initialC: 38,
    targetC: 30,
    efficiencyDecimal: 0.95,
  });
  assert(h.noHeatNeeded && approx(h.electricalEnergyKWh, 0), 'T19');
}

// Test 20 — reset defaults + full basic fixture
{
  const d = createEmptyInput();
  assert(d.power === '1000' && d.usage === '2', 'T20a');
  assert(createBlankInput().power === '', 'T20b');
  const { result } = evaluateHotTub(createEmptyInput());
  assert(result != null, 'T20c');
  assert(approx(result!.daily.energyKWh, 2), 'T20d');
  assert(approx(result!.daily.cost, 0.24), 'T20e');
  assert(approx(result!.monthly30.energyKWh, 60), 'T20f');
}

import { WORKED_EXAMPLE } from './worked-example';

{
  const example = calculateHotTub({
    ...createEmptyInput(),
    ...WORKED_EXAMPLE.inputs,
  })!;
  assert(example != null, 'worked-example null');
  assert(approx(example.powerKW, WORKED_EXAMPLE.outputs.powerKW), 'we powerKW');
  assert(approx(example.hoursPerDay, WORKED_EXAMPLE.outputs.hoursPerDay), 'we hours');
  assert(approx(example.daily.energyKWh, WORKED_EXAMPLE.outputs.dailyEnergyKWh), 'we daily kWh');
  assert(approx(example.daily.cost, WORKED_EXAMPLE.outputs.dailyCost), 'we daily cost');
  assert(approx(example.weekly.energyKWh, WORKED_EXAMPLE.outputs.weeklyEnergyKWh), 'we weekly kWh');
  assert(approx(example.weekly.cost, WORKED_EXAMPLE.outputs.weeklyCost), 'we weekly cost');
  assert(
    approx(example.monthly30.energyKWh, WORKED_EXAMPLE.outputs.monthly30EnergyKWh),
    'we monthly kWh',
  );
  assert(approx(example.monthly30.cost, WORKED_EXAMPLE.outputs.monthly30Cost), 'we monthly cost');
  assert(
    approx(example.yearly365.energyKWh, WORKED_EXAMPLE.outputs.yearly365EnergyKWh),
    'we yearly kWh',
  );
  assert(approx(example.yearly365.cost, WORKED_EXAMPLE.outputs.yearly365Cost), 'we yearly cost');
  assert(example.explanation === WORKED_EXAMPLE.outputs.explanation, 'we explanation');
  assert(example.currency === WORKED_EXAMPLE.outputs.currency, 'we currency');
  assert(example.mode === WORKED_EXAMPLE.outputs.mode, 'we mode');
}

console.log('hot-tub-cost calculation.test.ts: ok');
