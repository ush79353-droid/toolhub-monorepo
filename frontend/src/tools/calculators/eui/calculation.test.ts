/**
 * EUI Calculator — assert self-check.
 * Run: npx tsx src/tools/calculators/eui/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  calculateAnnualEnergy,
  calculateEnergySavings,
  calculateEUI,
  calculateEUIPercentageDifference,
  calculateEui,
  calculateFloorArea,
  convertAreaToM2,
  convertEnergyToKWh,
  convertEUI,
  convertM2ToAreaUnit,
  M2_PER_FT2,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateEui, validateEUIInputs } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(a: number, b: number, eps = 1e-9): boolean {
  return Math.abs(a - b) <= eps * Math.max(1, Math.abs(b));
}

// Test 1 — 200000 kBtu / 10000 ft² = 20 kBtu/ft²/year
{
  const r = calculateEui({
    ...createEmptyInput(),
    mode: 'eui',
    annualEnergy: '200000',
    energyUnit: 'kBtu',
    floorArea: '10000',
    areaUnit: 'ft2',
    euiUnit: 'kBtu/ft2/year',
  })!;
  assert(approx(r.displayEui, 20), `T1 ${r.displayEui}`);
}

// Test 2 — 100000 kWh / 2000 m² = 50
{
  const r = calculateEui({
    ...createEmptyInput(),
    mode: 'eui',
    annualEnergy: '100000',
    energyUnit: 'kWh',
    floorArea: '2000',
    areaUnit: 'm2',
    euiUnit: 'kWh/m2/year',
  })!;
  assert(approx(r.displayEui, 50), `T2 ${r.displayEui}`);
}

// Test 3 — reverse energy 80 × 500 = 40000
{
  const r = calculateEui({
    ...createEmptyInput(),
    mode: 'energy',
    eui: '80',
    euiUnit: 'kWh/m2/year',
    floorArea: '500',
    areaUnit: 'm2',
    energyUnit: 'kWh',
  })!;
  assert(approx(r.displayEnergy, 40000), `T3 ${r.displayEnergy}`);
  assert(approx(calculateAnnualEnergy(80, 500), 40000), 'T3 helper');
}

// Test 4 — reverse area 120000 / 60 = 2000
{
  const r = calculateEui({
    ...createEmptyInput(),
    mode: 'area',
    annualEnergy: '120000',
    energyUnit: 'kWh',
    eui: '60',
    euiUnit: 'kWh/m2/year',
    areaUnit: 'm2',
  })!;
  assert(approx(r.displayArea, 2000), `T4 ${r.displayArea}`);
  assert(approx(calculateFloorArea(120000, 60), 2000), 'T4 helper');
}

// Test 5 — area conversion
assert(approx(convertAreaToM2(1000, 'ft2'), 1000 * M2_PER_FT2), 'T5');
assert(approx(convertAreaToM2(1000, 'ft2'), 92.90304), 'T5 exact');
assert(approx(convertM2ToAreaUnit(92.90304, 'ft2'), 1000, 1e-9), 'T5 roundtrip');

// Test 6 — energy
assert(approx(convertEnergyToKWh(1, 'MWh'), 1000), 'T6');

// Test 7 — EUI conversion ~31.70
{
  const v = convertEUI(100, 'kWh/m2/year', 'kBtu/ft2/year');
  // 100 × 0.09290304 × 3.412141633 ≈ 31.70
  assert(approx(v, 31.7, 1e-3), `T7 ${v}`);
  const back = convertEUI(v, 'kBtu/ft2/year', 'kWh/m2/year');
  assert(approx(back, 100, 1e-9), `T7 roundtrip ${back}`);
}

// Test 8 — comparison -20%
assert(approx(calculateEUIPercentageDifference(100, 80), -20), 'T8');

// Test 9 — savings
{
  const s = calculateEnergySavings({
    currentEuiKWhPerM2: 100,
    targetEuiKWhPerM2: 75,
    floorAreaM2: 1000,
  });
  assert(approx(s.deltaKWh, 25000), 'T9 savings');
  assert(approx(s.percentChange, 25), 'T9 %');
  assert(s.isSavings, 'T9 is savings');
}

// Test 10 — zero area
{
  const errors = validateEUIInputs({
    ...createEmptyInput(),
    floorArea: '0',
  });
  assert(!!errors.floorArea, 'T10');
  assert(Number.isNaN(calculateEUI(10000, 0)), 'T10 NaN');
}

// Test 11 — negative
{
  const errors = validateEUIInputs({
    ...createEmptyInput(),
    annualEnergy: '-1',
    floorArea: '-5',
  });
  assert(!!errors.annualEnergy && !!errors.floorArea, 'T11');
}

// Test 12 — unit switching preserve via convert
{
  const kWh = convertEnergyToKWh(200000, 'kBtu');
  const back = convertEnergyToKWh(
    // round-trip through kWh representation
    kWh,
    'kWh',
  );
  assert(approx(back, kWh), 'T12');
}

// Test 13 — reset
{
  const d = createEmptyInput();
  assert(d.annualEnergy === '200000' && d.floorArea === '10000', 'T13');
  assert(createBlankInput().annualEnergy === '', 'T13 blank');
}

// Test 14 — mode switching produces different editable requirements
{
  const e = validateEUIInputs({ ...createEmptyInput(), mode: 'energy', eui: '' });
  assert(!!e.eui, 'T14 energy mode needs eui');
  const a = validateEUIInputs({ ...createEmptyInput(), mode: 'area', eui: '0' });
  assert(!!a.eui, 'T14 area rejects zero eui');
}

// Test 15 — precision round-trips
{
  for (const u of ['kWh/m2/year', 'kBtu/ft2/year', 'MJ/m2/year', 'GJ/m2/year', 'kWh/ft2/year'] as const) {
    const x = convertEUI(42.5, 'kWh/m2/year', u);
    const y = convertEUI(x, u, 'kWh/m2/year');
    assert(approx(y, 42.5, 1e-9), `T15 ${u}`);
  }
}

{
  const { result } = evaluateEui(createEmptyInput());
  assert(result != null && approx(result.displayEui, 20), 'default eval');
}

{
  const we = calculateEui({
    ...createEmptyInput(),
    ...WORKED_EXAMPLE.inputs,
  })!;
  assert.ok(Math.abs(we.annualEnergyKWh - WORKED_EXAMPLE.outputs.annualEnergyKWh) < 1e-6);
  assert.ok(Math.abs(we.floorAreaM2 - WORKED_EXAMPLE.outputs.floorAreaM2) < 1e-6);
  assert.ok(Math.abs(we.euiKWhPerM2 - WORKED_EXAMPLE.outputs.euiKWhPerM2) < 1e-6);
  assert.ok(Math.abs(we.euiKBtuPerFt2 - WORKED_EXAMPLE.outputs.euiKBtuPerFt2) < 1e-6);
  assert.ok(Math.abs(we.euiMJPerM2 - WORKED_EXAMPLE.outputs.euiMJPerM2) < 1e-6);
  assert.equal(we.displayEui, WORKED_EXAMPLE.outputs.displayEui);
  assert.equal(we.displayEuiUnit, WORKED_EXAMPLE.outputs.displayEuiUnit);
  assert.equal(we.displayEnergy, WORKED_EXAMPLE.outputs.displayEnergy);
  assert.equal(we.displayEnergyUnit, WORKED_EXAMPLE.outputs.displayEnergyUnit);
  assert.equal(we.displayArea, WORKED_EXAMPLE.outputs.displayArea);
  assert.equal(we.displayAreaUnit, WORKED_EXAMPLE.outputs.displayAreaUnit);
}

console.log('eui calculation.test.ts: ok');
