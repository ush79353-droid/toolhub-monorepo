import assert from 'node:assert/strict';
import {
  calculateMolarity,
  convertConcentrationToMolar,
  convertMassToGrams,
  convertMolecularWeightToBase,
  convertVolumeToLiters,
  detectMissingVariable,
} from './calculation';
import { evaluateMolarity } from './validation';
import { createBlankInput, createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function nearly(a: number, b: number, eps = 1e-9) {
  assert.ok(Math.abs(a - b) <= eps, `${a} ≈ ${b}`);
}

// TEST 1 — Calculate molarity: 100 g, 58.44 g/mol, 2 L → ≈ 0.855578…
{
  const r = calculateMolarity({
    calculated: 'concentration',
    known: ['mass', 'molecularWeight', 'volume'],
    mass: 100,
    massUnit: 'g',
    molecularWeight: 58.44,
    molecularWeightUnit: 'g_per_mol',
    volume: 2,
    volumeUnit: 'L',
    concentrationUnit: 'M',
  });
  nearly(r.base.concentrationM, 100 / (58.44 * 2));
  nearly(r.display.concentration, 100 / (58.44 * 2));
  assert.equal(r.calculated, 'concentration');
}

// TEST 2 — Calculate mass: 2 M, 58.44 g/mol, 1 L → 116.88 g
{
  const r = calculateMolarity({
    calculated: 'mass',
    known: ['concentration', 'molecularWeight', 'volume'],
    concentration: 2,
    concentrationUnit: 'M',
    molecularWeight: 58.44,
    molecularWeightUnit: 'g_per_mol',
    volume: 1,
    volumeUnit: 'L',
    massUnit: 'g',
  });
  nearly(r.base.massG, 116.88);
  nearly(r.display.mass, 116.88);
}

// TEST 3 — Calculate molecular weight: 100 g, 2 M, 1 L → 50 g/mol
{
  const r = calculateMolarity({
    calculated: 'molecularWeight',
    known: ['mass', 'concentration', 'volume'],
    mass: 100,
    massUnit: 'g',
    concentration: 2,
    concentrationUnit: 'M',
    volume: 1,
    volumeUnit: 'L',
    molecularWeightUnit: 'g_per_mol',
  });
  nearly(r.base.molecularWeightGPerMol, 50);
}

// TEST 4 — Calculate volume: 100 g, 50 g/mol, 2 M → 1 L
{
  const r = calculateMolarity({
    calculated: 'volume',
    known: ['mass', 'molecularWeight', 'concentration'],
    mass: 100,
    massUnit: 'g',
    molecularWeight: 50,
    molecularWeightUnit: 'g_per_mol',
    concentration: 2,
    concentrationUnit: 'M',
    volumeUnit: 'L',
  });
  nearly(r.base.volumeL, 1);
}

// TEST 5 — Unit conversions
{
  nearly(convertMassToGrams(1, 'kg'), 1000);
  nearly(convertMassToGrams(1000, 'mg'), 1);
  nearly(convertMassToGrams(1e6, 'ug'), 1);
  nearly(convertVolumeToLiters(1000, 'mL'), 1);
  nearly(convertVolumeToLiters(1e6, 'uL'), 1);
  nearly(convertVolumeToLiters(1, 'm3'), 1000);
  nearly(convertMolecularWeightToBase(1, 'kg_per_mol'), 1000);
  nearly(convertMolecularWeightToBase(58.44, 'mg_per_mmol'), 58.44);
  nearly(convertConcentrationToMolar(1000, 'mM'), 1);
  nearly(convertConcentrationToMolar(1e6, 'uM'), 1);
  nearly(convertConcentrationToMolar(1e9, 'nM'), 1);
}

// Unit-aware solve: 100000 mg, 58.44 g/mol, 2000 mL → same M
{
  const r = calculateMolarity({
    calculated: 'concentration',
    known: ['mass', 'molecularWeight', 'volume'],
    mass: 100000,
    massUnit: 'mg',
    molecularWeight: 58.44,
    molecularWeightUnit: 'g_per_mol',
    volume: 2000,
    volumeUnit: 'mL',
    concentrationUnit: 'M',
  });
  nearly(r.base.concentrationM, 100 / (58.44 * 2));
}

// TEST 6 — Validation
{
  const blank = evaluateMolarity(createBlankInput());
  assert.equal(blank.result, null);

  const two = evaluateMolarity({
    ...createBlankInput(),
    mass: '100',
    molecularWeight: '58.44',
  });
  assert.equal(two.result, null);
  assert.match(
    two.errors.form ?? '',
    /exactly three/i,
  );

  const four = evaluateMolarity({
    ...createDefaultInput(),
    concentration: '1',
  });
  assert.equal(four.result, null);
  assert.match(four.errors.form ?? '', /exactly one field empty/i);

  const neg = evaluateMolarity({
    ...createDefaultInput(),
    mass: '-1',
  });
  assert.equal(neg.result, null);
  assert.match(neg.errors.mass ?? '', /greater than zero/i);

  const zeroVol = evaluateMolarity({
    ...createDefaultInput(),
    volume: '0',
  });
  assert.equal(zeroVol.result, null);
  assert.match(zeroVol.errors.volume ?? '', /greater than zero/i);

  const ok = evaluateMolarity(createDefaultInput());
  assert.ok(ok.result);
  assert.equal(ok.result!.calculated, 'concentration');
  nearly(ok.result!.base.concentrationM, 100 / (58.44 * 2), 1e-6);
}

// detectMissingVariable
{
  const d = detectMissingVariable({
    mass: true,
    molecularWeight: true,
    volume: true,
    concentration: false,
  });
  assert.equal(d.ok, true);
  if (d.ok) assert.equal(d.calculated, 'concentration');
}

{
  const example = calculateMolarity({
    calculated: WORKED_EXAMPLE.inputs.calculated,
    known: [...WORKED_EXAMPLE.inputs.known],
    mass: WORKED_EXAMPLE.inputs.mass,
    massUnit: WORKED_EXAMPLE.inputs.massUnit,
    molecularWeight: WORKED_EXAMPLE.inputs.molecularWeight,
    molecularWeightUnit: WORKED_EXAMPLE.inputs.molecularWeightUnit,
    volume: WORKED_EXAMPLE.inputs.volume,
    volumeUnit: WORKED_EXAMPLE.inputs.volumeUnit,
    concentrationUnit: WORKED_EXAMPLE.inputs.concentrationUnit,
  });
  assert.ok(
    Math.abs(example.base.concentrationM - WORKED_EXAMPLE.outputs.concentrationM) < 1e-6,
  );
  assert.ok(
    Math.abs(example.display.concentration - WORKED_EXAMPLE.outputs.displayConcentration) < 1e-6,
  );
  assert.equal(example.formulaUsed, WORKED_EXAMPLE.outputs.formulaUsed);
  assert.equal(example.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
  assert.equal(example.primaryUnit, WORKED_EXAMPLE.outputs.primaryUnit);
  assert.equal(example.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}

console.log('molarity calculation.test.ts: ok');
