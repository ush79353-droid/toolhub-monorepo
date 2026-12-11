import assert from 'node:assert/strict';
import {
  calculateDensity,
  calculateMass,
  calculateVolume,
  convertDensityToBase,
  convertMassToBase,
  convertVolumeToBase,
} from './calculation';
import { evaluateDensity } from './validation';
import { createBlankInput, createDefaultInput } from './types';
import {
  COMMON_DENSITY_UNITS,
  COMMON_MATERIAL_DENSITIES,
} from './referenceTables';
import { WORKED_EXAMPLE } from './worked-example';

function nearly(a: number, b: number, eps = 1e-9) {
  assert.ok(Math.abs(a - b) <= eps, `${a} ≈ ${b}`);
}

// TEST 1 — Find density: 8900 kg / 1 m³ → 8900 kg/m³
{
  const r = calculateDensity({
    mass: 8900,
    massUnit: 'kg',
    volume: 1,
    volumeUnit: 'm3',
    resultDensityUnit: 'kg_m3',
  });
  nearly(r.densityKgPerM3, 8900);
  nearly(r.displayValue, 8900);
}

// TEST 2 — Find volume: 1000 kg / 1000 kg/m³ → 1 m³
{
  const r = calculateVolume({
    mass: 1000,
    massUnit: 'kg',
    density: 1000,
    densityUnit: 'kg_m3',
    resultVolumeUnit: 'm3',
  });
  nearly(r.volumeM3, 1);
  nearly(r.displayValue, 1);
}

// TEST 3 — Find mass: 8900 kg/m³ × 1 m³ → 8900 kg
{
  const r = calculateMass({
    density: 8900,
    densityUnit: 'kg_m3',
    volume: 1,
    volumeUnit: 'm3',
    resultMassUnit: 'kg',
  });
  nearly(r.massKg, 8900);
}

// TEST 4 — Density with unit conversion: 1000 g / 1 L → 1000 kg/m³
{
  nearly(convertMassToBase(1000, 'g'), 1);
  nearly(convertVolumeToBase(1, 'L'), 0.001);
  const r = calculateDensity({
    mass: 1000,
    massUnit: 'g',
    volume: 1,
    volumeUnit: 'L',
    resultDensityUnit: 'kg_m3',
  });
  nearly(r.densityKgPerM3, 1000);
}

// TEST 5 — Volume conversion path already covered; density→volume SI
{
  const r = calculateVolume({
    mass: 1000,
    massUnit: 'kg',
    density: 1000,
    densityUnit: 'kg_m3',
    resultVolumeUnit: 'L',
  });
  nearly(r.displayValue, 1000);
}

// TEST 6 — Mass: 1 g/cm³ × 1 L → 1 kg
{
  nearly(convertDensityToBase(1, 'g_cm3'), 1000);
  const r = calculateMass({
    density: 1,
    densityUnit: 'g_cm3',
    volume: 1,
    volumeUnit: 'L',
    resultMassUnit: 'kg',
  });
  nearly(r.massKg, 1);
}

// TEST 7 — Validation
{
  const blank = evaluateDensity(createBlankInput('density'));
  assert.equal(blank.result, null);

  const missing = evaluateDensity({
    ...createBlankInput('density'),
    mass: '8900',
  });
  assert.equal(missing.result, null);
  assert.match(missing.errors.volume ?? '', /volume/i);

  const neg = evaluateDensity({
    ...createDefaultInput(),
    mass: '-1',
  });
  assert.equal(neg.result, null);
  assert.match(neg.errors.mass ?? '', /greater than zero/i);

  const zero = evaluateDensity({
    ...createDefaultInput(),
    volume: '0',
  });
  assert.equal(zero.result, null);

  const ok = evaluateDensity(createDefaultInput());
  assert.ok(ok.result);
  nearly(ok.result!.densityKgPerM3, 8900);
}

// TEST 8 — Mode switching via evaluate
{
  const vol = evaluateDensity({
    ...createDefaultInput(),
    mode: 'volume',
    mass: '1000',
    density: '1000',
    densityUnit: 'kg_m3',
  });
  assert.ok(vol.result);
  assert.equal(vol.result!.mode, 'volume');
  nearly(vol.result!.volumeM3, 1);

  const mass = evaluateDensity({
    ...createDefaultInput(),
    mode: 'mass',
    density: '8900',
    volume: '1',
  });
  assert.ok(mass.result);
  assert.equal(mass.result!.mode, 'mass');
  nearly(mass.result!.massKg, 8900);
}

// Reference tables present
{
  assert.ok(COMMON_DENSITY_UNITS.length >= 18);
  assert.ok(COMMON_MATERIAL_DENSITIES.length >= 10);
  assert.ok(
    COMMON_MATERIAL_DENSITIES.some((r) => r.material === 'Copper'),
  );
}

{
  const result = calculateDensity(WORKED_EXAMPLE.inputs);
  assert.equal(result.mode, WORKED_EXAMPLE.outputs.mode);
  assert.equal(result.massKg, WORKED_EXAMPLE.outputs.massKg);
  assert.equal(result.volumeM3, WORKED_EXAMPLE.outputs.volumeM3);
  assert.equal(result.densityKgPerM3, WORKED_EXAMPLE.outputs.densityKgPerM3);
  assert.equal(result.displayValue, WORKED_EXAMPLE.outputs.displayValue);
  assert.equal(result.displayUnit, WORKED_EXAMPLE.outputs.displayUnit);
  assert.equal(result.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
  assert.equal(result.formulaUsed, WORKED_EXAMPLE.outputs.formulaUsed);
  assert.equal(result.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}

console.log('density calculation.test.ts: ok');
