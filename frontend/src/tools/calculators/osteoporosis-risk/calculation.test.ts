import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateOsteoporosisRisk,
  classifyFemaleOstRisk,
  computeOstScore,
  formatOstScore,
  postmenopausalCohortMeanFixture,
  weightToKg,
} from './calculation';
import { createDefaultInput } from './types';
import {
  convertWeightDisplay,
  validateOsteoporosisRiskInput,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('OST formula', () => {
  it('OST = 0.2 × (weightKg − ageYears)', () => {
    assert.equal(computeOstScore(68, 57), 2.2);
    assert.equal(computeOstScore(80, 70), 2);
    assert.equal(computeOstScore(50, 80), -6);
  });

  it('kg and lb give equivalent OST', () => {
    const kgScore = computeOstScore(68, 57)!;
    const lbWeight = 68 / 0.45359237;
    const lbScore = computeOstScore(lbWeight * 0.45359237, 57)!;
    assert.equal(kgScore, lbScore);
    assert.equal(kgScore, 2.2);
  });

  it('rejects non-positive inputs', () => {
    assert.equal(computeOstScore(0, 50), null);
    assert.equal(computeOstScore(60, 0), null);
    assert.equal(computeOstScore(Number.NaN, 50), null);
  });

  it('cohort mean fixture matches literature means', () => {
    const fx = postmenopausalCohortMeanFixture();
    assert.ok(Math.abs(fx.ost - 2.178) < 1e-9);
    assert.equal(formatOstScore(fx.ost), '2.178');
  });
});

describe('Female OST risk bands', () => {
  it('low when OST > 1', () => {
    assert.equal(classifyFemaleOstRisk(2), 'low');
    assert.equal(classifyFemaleOstRisk(1.0001), 'low');
  });

  it('moderate when −3 < OST < 1 (PMC4301225)', () => {
    assert.equal(classifyFemaleOstRisk(1), 'moderate');
    assert.equal(classifyFemaleOstRisk(0), 'moderate');
    assert.equal(classifyFemaleOstRisk(-2.99), 'moderate');
  });

  it('high when OST ≤ −3 (PMC4301225)', () => {
    assert.equal(classifyFemaleOstRisk(-3), 'high');
    assert.equal(classifyFemaleOstRisk(-3.0001), 'high');
    assert.equal(classifyFemaleOstRisk(-10), 'high');
  });

  it('female result includes band label', () => {
    const r = calculateOsteoporosisRisk({
      sex: 'female',
      ageYears: '57',
      weight: '68',
      weightUnit: 'kg',
    })!;
    assert.equal(r.ostScore, 2.2);
    assert.equal(r.femaleRiskBand, 'low');
    assert.ok(r.riskBandLabel?.includes('Low'));
  });

  it('male result is score-only (no validated male band)', () => {
    const r = calculateOsteoporosisRisk({
      sex: 'male',
      ageYears: '57',
      weight: '68',
      weightUnit: 'kg',
    })!;
    assert.equal(r.ostScore, 2.2);
    assert.equal(r.femaleRiskBand, null);
    assert.equal(r.riskBandLabel, null);
    assert.match(r.interpretation, /insufficient evidence/i);
  });
});

describe('Osteoporosis risk validation', () => {
  it('blank defaults → no result', () => {
    const v = validateOsteoporosisRiskInput(createDefaultInput());
    assert.equal(v.result, null);
    assert.equal(Object.keys(v.errors).length, 0);
  });

  it('partial input → field errors, no result', () => {
    const v = validateOsteoporosisRiskInput({
      ...createDefaultInput(),
      ageYears: '55',
    });
    assert.equal(v.result, null);
    assert.ok(v.errors.sex);
    assert.ok(v.errors.weight);
  });

  it('complete female input via lb converts to same OST', () => {
    const kg = validateOsteoporosisRiskInput({
      sex: 'female',
      ageYears: '57',
      weight: '68',
      weightUnit: 'kg',
    });
    const lbDisplay = convertWeightDisplay('68', 'kg', 'lb');
    const lb = validateOsteoporosisRiskInput({
      sex: 'female',
      ageYears: '57',
      weight: lbDisplay,
      weightUnit: 'lb',
    });
    assert.ok(kg.result && lb.result);
    assert.ok(Math.abs(kg.result!.ostScore - lb.result!.ostScore) < 1e-4);
  });

  it('rejects out-of-range age and weight', () => {
    const age = validateOsteoporosisRiskInput({
      sex: 'female',
      ageYears: '150',
      weight: '60',
      weightUnit: 'kg',
    });
    assert.ok(age.errors.ageYears);

    const light = validateOsteoporosisRiskInput({
      sex: 'female',
      ageYears: '50',
      weight: '15',
      weightUnit: 'kg',
    });
    assert.ok(light.errors.weight);
  });

  it('weightToKg constant matches validation path', () => {
    assert.equal(weightToKg(150, 'lb'), 150 * 0.45359237);
  });
});

{
  const example = calculateOsteoporosisRisk(WORKED_EXAMPLE.inputs);
  assert.ok(example);
  assert.ok(Math.abs(example.ostScore - WORKED_EXAMPLE.outputs.ostScore) < 1e-6);
  assert.equal(example.formattedOstScore, WORKED_EXAMPLE.outputs.formattedOstScore);
  assert.equal(example.femaleRiskBand, WORKED_EXAMPLE.outputs.femaleRiskBand);
  assert.equal(example.riskBandLabel, WORKED_EXAMPLE.outputs.riskBandLabel);
}
