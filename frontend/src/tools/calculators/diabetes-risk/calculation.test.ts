import assert from 'node:assert/strict';
import {
  calculateBmi,
  calculateDiabetesRisk,
  logisticProbability,
  sternLinearPredictor,
} from './calculation';
import { validateDiabetesRiskInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

// Independent sanity: male, age 50, non-Latin, glucose 100, SBP 120, HDL 50, BMI 25, no FH
const x = sternLinearPredictor({
  ageYears: 50,
  female: false,
  latinAmerican: false,
  fastingGlucoseMgDl: 100,
  sbpMmHg: 120,
  hdlMgDl: 50,
  bmi: 25,
  familyHistory: false,
});
const expected =
  -13.415 +
  0.028 * 50 +
  0.079 * 100 +
  0.018 * 120 -
  0.039 * 50 +
  0.07 * 25;
assert.ok(Math.abs(x - expected) < 1e-9);
const p = logisticProbability(x);
assert.ok(p > 0 && p < 1);

const result = calculateDiabetesRisk({
  ageYears: 50,
  female: false,
  latinAmerican: false,
  fastingGlucoseMgDl: 100,
  sbpMmHg: 120,
  hdlMgDl: 50,
  bmi: 25,
  familyHistory: false,
});
assert.ok(Math.abs(result.percentRisk - 100 * p) < 1e-9);

assert.ok(Math.abs(calculateBmi(70, 1.75) - 70 / (1.75 * 1.75)) < 1e-9);

const blank = validateDiabetesRiskInput(createDefaultInput());
assert.equal(blank.result, null);

const full = validateDiabetesRiskInput({
  ...createDefaultInput(),
  sex: 'male',
  ageYears: '50',
  heightValue: '175',
  heightUnit: 'cm',
  weightValue: '70',
  weightUnit: 'kg',
  familyHistory: 'no',
  ethnicity: 'nonHispanicWhite',
  fastingGlucoseMgDl: '100',
  sbpMmHg: '120',
  hdlMgDl: '50',
});
assert.equal(full.isValid, true);
assert.ok(full.result);

{
  const worked = calculateDiabetesRisk({ ...WORKED_EXAMPLE.inputs });
  assert.equal(worked.bmi, WORKED_EXAMPLE.outputs.bmi);
  assert.ok(Math.abs(worked.linearPredictor - WORKED_EXAMPLE.outputs.linearPredictor) < 1e-6);
  assert.ok(Math.abs(worked.probability - WORKED_EXAMPLE.outputs.probability) < 1e-6);
  assert.ok(Math.abs(worked.percentRisk - WORKED_EXAMPLE.outputs.percentRisk) < 1e-6);
  assert.equal(worked.formattedPercent, WORKED_EXAMPLE.outputs.formattedPercent);
}

console.log('diabetes-risk calculation.test.ts: ok');
