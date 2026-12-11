import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  bandForScore,
  calculateCdai,
  computeCdai,
  countComplications,
} from './calculation';
import { validateCdaiInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

const noComplications = {
  arthritis: false,
  iritis: false,
  skin: false,
  anal: false,
  otherFistula: false,
  fever: false,
};

describe('CDAI math', () => {
  it('sums weighted components for a known fixture', () => {
    // stools 14×2=28; pain 1×5=5; well 1×7=7; comps 0; anti 0; mass 0;
    // male hct 42 → (47-42)×6=30; weight ideal=current → 0
    // total 28+5+7+30 = 70
    const score = computeCdai({
      currentWeightKg: 70,
      idealWeightKg: 70,
      sex: 'male',
      liquidStools: 14,
      antidiarrheal: false,
      abdominalPain: 1,
      wellBeing: 1,
      abdominalMass: 0,
      hematocrit: 42,
      complications: noComplications,
    });
    assert.equal(score, 70);
    assert.equal(bandForScore(score), 'remission');
  });

  it('applies female hematocrit reference 42', () => {
    const male = computeCdai({
      currentWeightKg: 60,
      idealWeightKg: 60,
      sex: 'male',
      liquidStools: 0,
      antidiarrheal: false,
      abdominalPain: 0,
      wellBeing: 0,
      abdominalMass: 0,
      hematocrit: 40,
      complications: noComplications,
    });
    const female = computeCdai({
      currentWeightKg: 60,
      idealWeightKg: 60,
      sex: 'female',
      liquidStools: 0,
      antidiarrheal: false,
      abdominalPain: 0,
      wellBeing: 0,
      abdominalMass: 0,
      hematocrit: 40,
      complications: noComplications,
    });
    assert.equal(male, (47 - 40) * 6);
    assert.equal(female, (42 - 40) * 6);
  });

  it('counts complications and mass codes', () => {
    assert.equal(
      countComplications({
        ...noComplications,
        arthritis: true,
        fever: true,
      }),
      2,
    );
    const withMass = computeCdai({
      currentWeightKg: 70,
      idealWeightKg: 70,
      sex: 'female',
      liquidStools: 0,
      antidiarrheal: true,
      abdominalPain: 0,
      wellBeing: 0,
      abdominalMass: 5,
      hematocrit: 42,
      complications: { ...noComplications, arthritis: true },
    });
    // anti 30 + mass 50 + comps 20 + hct 0 = 100
    assert.equal(withMass, 100);
  });

  it('maps interpretation bands', () => {
    assert.equal(bandForScore(149), 'remission');
    assert.equal(bandForScore(150), 'active');
    assert.equal(bandForScore(450), 'active');
    assert.equal(bandForScore(451), 'severe');
  });

  it('weight unit equivalence', () => {
    const a = calculateCdai({
      currentWeight: 70,
      idealWeight: 80,
      weightUnit: 'kg',
      sex: 'male',
      liquidStools: 0,
      antidiarrheal: false,
      abdominalPain: 0,
      wellBeing: 0,
      abdominalMass: 0,
      hematocrit: 47,
      complications: noComplications,
    });
    const b = calculateCdai({
      currentWeight: 70 / 0.45359237,
      idealWeight: 80 / 0.45359237,
      weightUnit: 'lb',
      sex: 'male',
      liquidStools: 0,
      antidiarrheal: false,
      abdominalPain: 0,
      wellBeing: 0,
      abdominalMass: 0,
      hematocrit: 47,
      complications: noComplications,
    });
    assert.ok(a && b);
    assert.ok(Math.abs(a!.score - b!.score) < 1e-6);
  });
});

describe('CDAI validation', () => {
  it('blank → empty', () => {
    assert.equal(validateCdaiInput(createDefaultInput()).result, null);
  });

  it('requires sex', () => {
    const v = validateCdaiInput({
      ...createDefaultInput(),
      currentWeight: '70',
      idealWeight: '70',
      liquidStools: '0',
      hematocrit: '40',
    });
    assert.equal(v.result, null);
    assert.ok(v.errors.sex);
  });
});

{
  const result = calculateCdai(WORKED_EXAMPLE.inputs);
  assert.ok(result);
  assert.equal(result.score, WORKED_EXAMPLE.outputs.score);
  assert.equal(result.formattedScore, WORKED_EXAMPLE.outputs.formattedScore);
  assert.equal(result.band, WORKED_EXAMPLE.outputs.band);
  assert.equal(result.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  assert.equal(result.disclaimer, WORKED_EXAMPLE.outputs.disclaimer);
}
