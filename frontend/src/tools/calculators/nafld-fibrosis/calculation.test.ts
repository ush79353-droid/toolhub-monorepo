import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  bandForScore,
  calculateNafldFibrosis,
  computeBmi,
  computeNfs,
  NFS_HIGH_CUTOFF,
  NFS_LOW_CUTOFF,
} from './calculation';
import { validateNafldFibrosisInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('NAFLD fibrosis math', () => {
  it('computes BMI and NFS with independent fixture', () => {
    // age 50, BMI 30, no DM, AST 40, ALT 40, plt 200, alb 4.0
    // NFS = -1.675 + 0.037*50 + 0.094*30 + 0 + 0.99*(1) - 0.013*200 - 0.66*4
    // = -1.675 + 1.85 + 2.82 + 0.99 - 2.6 - 2.64
    // = (-1.675-2.6-2.64) + (1.85+2.82+0.99) = -6.915 + 5.66 = -1.255
    const bmi = computeBmi(90, Math.sqrt(90 / 30)); // arrange weight for BMI 30: h=√(w/30)
    // simpler: weight 96.6 kg, height 1.794 m ≈ BMI 30? Use exact.
    const heightM = 1.8;
    const weightKg = 30 * heightM * heightM; // BMI exactly 30
    assert.equal(computeBmi(weightKg, heightM), 30);

    const nfs = computeNfs({
      ageYears: 50,
      bmi: 30,
      hyperglycemia: 0,
      ast: 40,
      alt: 40,
      platelets: 200,
      albuminGdl: 4,
    });
    assert.ok(Math.abs(nfs - -1.255) < 1e-9);

    const result = calculateNafldFibrosis({
      ageYears: 50,
      height: heightM,
      heightUnit: 'm',
      weight: weightKg,
      weightUnit: 'kg',
      ifgOrDiabetes: false,
      ast: 40,
      alt: 40,
      platelets: 200,
      albumin: 4,
      albuminUnit: 'g/dL',
    });
    assert.ok(result);
    assert.equal(result!.band, 'indeterminate');
    assert.ok(Math.abs(result!.score - -1.255) < 1e-9);
  });

  it('hyperglycemia raises score by 1.13', () => {
    const base = computeNfs({
      ageYears: 50,
      bmi: 30,
      hyperglycemia: 0,
      ast: 40,
      alt: 40,
      platelets: 200,
      albuminGdl: 4,
    });
    const withDm = computeNfs({
      ageYears: 50,
      bmi: 30,
      hyperglycemia: 1,
      ast: 40,
      alt: 40,
      platelets: 200,
      albuminGdl: 4,
    });
    assert.ok(Math.abs(withDm - base - 1.13) < 1e-12);
  });

  it('maps Angulo band endpoints', () => {
    assert.equal(bandForScore(NFS_LOW_CUTOFF - 0.001), 'low');
    assert.equal(bandForScore(NFS_LOW_CUTOFF), 'indeterminate');
    assert.equal(bandForScore(NFS_HIGH_CUTOFF), 'indeterminate');
    assert.equal(bandForScore(NFS_HIGH_CUTOFF + 0.001), 'high');
  });

  it('unit equivalence height cm / albumin g/L', () => {
    const a = calculateNafldFibrosis({
      ageYears: 45,
      height: 1.7,
      heightUnit: 'm',
      weight: 80,
      weightUnit: 'kg',
      ifgOrDiabetes: true,
      ast: 50,
      alt: 40,
      platelets: 180,
      albumin: 3.5,
      albuminUnit: 'g/dL',
    });
    const b = calculateNafldFibrosis({
      ageYears: 45,
      height: 170,
      heightUnit: 'cm',
      weight: 80,
      weightUnit: 'kg',
      ifgOrDiabetes: true,
      ast: 50,
      alt: 40,
      platelets: 180,
      albumin: 35,
      albuminUnit: 'g/L',
    });
    assert.ok(a && b);
    assert.ok(Math.abs(a!.score - b!.score) < 1e-9);
  });
});

describe('NAFLD validation', () => {
  it('blank → empty', () => {
    assert.equal(validateNafldFibrosisInput(createDefaultInput()).result, null);
  });

  it('rejects zero ALT', () => {
    const v = validateNafldFibrosisInput({
      ...createDefaultInput(),
      ageYears: '50',
      height: '1.8',
      weight: '90',
      ast: '40',
      alt: '0',
      platelets: '200',
      albumin: '4',
    });
    assert.equal(v.result, null);
    assert.ok(v.errors.alt);
  });
});

{
  const example = calculateNafldFibrosis(WORKED_EXAMPLE.inputs);
  assert.ok(example);
  assert.ok(Math.abs(example.score - WORKED_EXAMPLE.outputs.score) < 1e-6);
  assert.equal(example.formattedScore, WORKED_EXAMPLE.outputs.formattedScore);
  assert.ok(Math.abs(example.bmi - WORKED_EXAMPLE.outputs.bmi) < 1e-6);
  assert.equal(example.band, WORKED_EXAMPLE.outputs.band);
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('nafld-fibrosis calculation.test.ts: ok');
