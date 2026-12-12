import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  KG_PER_LB,
  calculatePediatricDose,
  massToMg,
  volumeMlPerDose,
  weightToKg,
} from './calculation';
import { createDefaultInput } from './types';
import { validatePediatricDoseInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('Pediatric dose formulas', () => {
  it('mg/kg/day Omni-style: 10 mg/kg/day · 10 kg · bid · 120 mg/5 mL → ≈2.083 mL/dose', () => {
    const conc = 120 / 5;
    const ml = volumeMlPerDose({
      doseMg: 10,
      basis: 'perKgDay',
      weightKg: 10,
      frequency: 'bid',
      concentrationMgPerMl: conc,
    });
    assert.ok(ml);
    assert.ok(Math.abs(ml! - 2.0833333333) < 1e-6);
    const full = calculatePediatricDose({
      doseMg: 10,
      basis: 'perKgDay',
      weightKg: 10,
      frequency: 'bid',
      concentrationMgPerMl: conc,
      doseMassUnit: 'mg',
    });
    assert.ok(full);
    assert.equal(full!.formattedMlPerDose, '2.083');
    assert.ok(Math.abs(full!.mlPerDay - 4.1666666666) < 1e-6);
  });

  it('mg/kg/dose ignores frequency in denominator', () => {
    const ml = volumeMlPerDose({
      doseMg: 10,
      basis: 'perKgDose',
      weightKg: 10,
      frequency: 'qid',
      concentrationMgPerMl: 24,
    });
    assert.equal(ml, 100 / 24);
  });

  it('mg/day and mg/dose paths', () => {
    assert.equal(
      volumeMlPerDose({
        doseMg: 240,
        basis: 'perDay',
        weightKg: 1,
        frequency: 'bid',
        concentrationMgPerMl: 24,
      }),
      5,
    );
    assert.equal(
      volumeMlPerDose({
        doseMg: 120,
        basis: 'perDose',
        weightKg: 1,
        frequency: 'qd',
        concentrationMgPerMl: 24,
      }),
      5,
    );
  });

  it('µg dose converts to mg', () => {
    assert.equal(massToMg(5000, 'ug'), 5);
  });

  it('lb weight converts', () => {
    assert.equal(weightToKg(22.046226218, 'lb'), 22.046226218 * KG_PER_LB);
  });
});

describe('Pediatric dose validation', () => {
  it('blank defaults → no result', () => {
    const v = validatePediatricDoseInput(createDefaultInput());
    assert.equal(v.result, null);
  });

  it('complete mg/kg/day path', () => {
    const v = validatePediatricDoseInput({
      doseAmount: '10',
      doseMassUnit: 'mg',
      doseBasis: 'perKgDay',
      weight: '10',
      weightUnit: 'kg',
      frequency: 'bid',
      concentrationMass: '120',
      concentrationMassUnit: 'mg',
      concentrationVolume: '5',
    });
    assert.ok(v.result);
    assert.ok(Math.abs(v.result!.mlPerDose - 2.0833333333) < 1e-6);
  });

  it('rejects non-positive dose', () => {
    const v = validatePediatricDoseInput({
      ...createDefaultInput(),
      doseAmount: '0',
      weight: '10',
      concentrationMass: '100',
      concentrationVolume: '5',
    });
    assert.equal(v.result, null);
    assert.ok(v.errors.doseAmount);
  });
});

{
  const example = calculatePediatricDose({
    doseMg: WORKED_EXAMPLE.inputs.doseMg,
    basis: WORKED_EXAMPLE.inputs.basis,
    weightKg: WORKED_EXAMPLE.inputs.weightKg,
    frequency: WORKED_EXAMPLE.inputs.frequency,
    concentrationMgPerMl: WORKED_EXAMPLE.inputs.concentrationMgPerMl,
    doseMassUnit: WORKED_EXAMPLE.inputs.doseMassUnit,
  });
  assert.ok(example);
  assert.ok(
    Math.abs(example.mlPerDose - WORKED_EXAMPLE.outputs.mlPerDose) < 1e-6,
  );
  assert.ok(
    Math.abs(example.mlPerDay - WORKED_EXAMPLE.outputs.mlPerDay) < 1e-6,
  );
  assert.equal(
    example.formattedMlPerDose,
    WORKED_EXAMPLE.outputs.formattedMlPerDose,
  );
  assert.equal(
    example.formattedMlPerDay,
    WORKED_EXAMPLE.outputs.formattedMlPerDay,
  );
  assert.equal(example.dosesPerDay, WORKED_EXAMPLE.outputs.dosesPerDay);
}
