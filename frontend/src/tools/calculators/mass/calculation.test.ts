import assert from 'node:assert/strict';
import {
  calculateMass,
  convertDensityToBase,
  convertMassFromBase,
  convertVolumeToBase,
} from './calculation';
import { evaluateMass } from './validation';
import { createBlankInput, createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function nearly(a: number, b: number, eps = 1e-9) {
  assert.ok(Math.abs(a - b) <= eps, `${a} ≈ ${b}`);
}

// TEST 1 — Basic: 8900 kg/m³ × 1 m³ → 8900 kg
{
  const r = calculateMass({
    density: 8900,
    densityUnit: 'kg_m3',
    volume: 1,
    volumeUnit: 'm3',
    massUnit: 'kg',
  });
  nearly(r.massKg, 8900);
  nearly(r.massDisplay, 8900);
}

// TEST 2 — Decimal volume: 1000 × 0.5 → 500 kg
{
  const r = calculateMass({
    density: 1000,
    densityUnit: 'kg_m3',
    volume: 0.5,
    volumeUnit: 'm3',
    massUnit: 'kg',
  });
  nearly(r.massKg, 500);
}

// TEST 3 — Density conversion: 1 g/cm³ × 1 m³ → 1000 kg
{
  nearly(convertDensityToBase(1, 'g_cm3'), 1000);
  const r = calculateMass({
    density: 1,
    densityUnit: 'g_cm3',
    volume: 1,
    volumeUnit: 'm3',
    massUnit: 'kg',
  });
  nearly(r.massKg, 1000);
}

// TEST 4 — Volume conversion: 1000 kg/m³ × 1000 L → 1000 kg
{
  nearly(convertVolumeToBase(1000, 'L'), 1);
  const r = calculateMass({
    density: 1000,
    densityUnit: 'kg_m3',
    volume: 1000,
    volumeUnit: 'L',
    massUnit: 'kg',
  });
  nearly(r.massKg, 1000);
}

// TEST 5 — Mass output conversions for 1000 kg
{
  nearly(convertMassFromBase(1000, 'kg'), 1000);
  nearly(convertMassFromBase(1000, 'g'), 1_000_000);
  nearly(convertMassFromBase(1000, 'lb'), 2204.62262);
  nearly(convertMassFromBase(1000, 'oz'), 35273.9619);

  const r = calculateMass({
    density: 1000,
    densityUnit: 'kg_m3',
    volume: 1,
    volumeUnit: 'm3',
    massUnit: 'lb',
  });
  nearly(r.massDisplay, 2204.62262);
}

// Extra density factors from brief
{
  nearly(convertDensityToBase(1, 'kg_L'), 1000);
  nearly(convertDensityToBase(1, 'g_mL'), 1000);
  nearly(convertDensityToBase(1, 'g_m3'), 0.001);
  nearly(convertDensityToBase(1, 'mg_cm3'), 1);
  nearly(convertDensityToBase(1, 'lb_ft3'), 16.018463);
  nearly(convertDensityToBase(1, 'lb_in3'), 27679.9047);
}

// TEST 6 — Validation
{
  const blank = evaluateMass(createBlankInput());
  assert.equal(blank.result, null);

  const noDensity = evaluateMass({
    ...createBlankInput(),
    volume: '1',
  });
  assert.equal(noDensity.result, null);
  assert.match(noDensity.errors.density ?? '', /density/i);

  const noVolume = evaluateMass({
    ...createBlankInput(),
    density: '8900',
  });
  assert.equal(noVolume.result, null);
  assert.match(noVolume.errors.volume ?? '', /volume/i);

  const neg = evaluateMass({
    ...createDefaultInput(),
    density: '-1',
  });
  assert.equal(neg.result, null);
  assert.match(neg.errors.density ?? '', /greater than zero/i);

  const zero = evaluateMass({
    ...createDefaultInput(),
    volume: '0',
  });
  assert.equal(zero.result, null);
  assert.match(zero.errors.volume ?? '', /greater than zero/i);

  const ok = evaluateMass(createDefaultInput());
  assert.ok(ok.result);
  nearly(ok.result!.massKg, 8900);

  const unitSwitch = evaluateMass({
    ...createDefaultInput(),
    massUnit: 'g',
  });
  assert.ok(unitSwitch.result);
  nearly(unitSwitch.result!.massDisplay, 8_900_000);
}

{
  const worked = calculateMass({
    density: WORKED_EXAMPLE.inputs.density,
    densityUnit: WORKED_EXAMPLE.inputs.densityUnit,
    volume: WORKED_EXAMPLE.inputs.volume,
    volumeUnit: WORKED_EXAMPLE.inputs.volumeUnit,
    massUnit: WORKED_EXAMPLE.inputs.massUnit,
  });
  assert.equal(worked.massKg, WORKED_EXAMPLE.outputs.massKg);
  assert.equal(worked.massDisplay, WORKED_EXAMPLE.outputs.massDisplay);
  assert.equal(worked.densityKgPerM3, WORKED_EXAMPLE.outputs.densityKgPerM3);
  assert.equal(worked.volumeM3, WORKED_EXAMPLE.outputs.volumeM3);
  assert.equal(worked.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}

console.log('mass calculation.test.ts: ok');
