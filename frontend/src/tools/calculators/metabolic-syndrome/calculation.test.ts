/**
 * Run: npx tsx src/tools/calculators/metabolic-syndrome/calculation.test.ts
 */
import assert from 'node:assert/strict';
import {
  BP_DIASTOLIC_MM_HG,
  BP_SYSTOLIC_MM_HG,
  calculateMetabolicSyndrome,
  classifyCriteriaCount,
  countCriteriaMet,
  FASTING_GLUCOSE_MG_DL,
  FASTING_GLUCOSE_MMOL_L,
  HDL_MEN_MG_DL,
  HDL_WOMEN_MG_DL,
  isElevatedBloodPressure,
  isElevatedFastingGlucose,
  isElevatedTriglycerides,
  isLowHdl,
  isWaistObesity,
  TRIG_THRESHOLD_MG_DL,
  TRIG_THRESHOLD_MMOL_L,
  WAIST_MEN_CM,
  WAIST_MEN_IN,
  WAIST_WOMEN_CM,
  WAIST_WOMEN_IN,
} from './calculation';
import { createDefaultInput, type MetabolicSyndromeInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

const empty = calculateMetabolicSyndrome(createDefaultInput());
assert.equal(empty.criteriaMet, 0);
assert.equal(empty.band, 'noneMet');

const three: MetabolicSyndromeInput = {
  ...createDefaultInput(),
  waistObesity: true,
  elevatedTriglycerides: true,
  lowHdl: true,
};
const met = calculateMetabolicSyndrome(three);
assert.equal(met.criteriaMet, 3);
assert.equal(met.band, 'meetsDefinition');

const two: MetabolicSyndromeInput = {
  ...createDefaultInput(),
  waistObesity: true,
  lowHdl: true,
};
assert.equal(calculateMetabolicSyndrome(two).band, 'belowThreshold');

assert.equal(countCriteriaMet(createDefaultInput()), 0);
assert.equal(classifyCriteriaCount(2), 'belowThreshold');
assert.equal(classifyCriteriaCount(3), 'meetsDefinition');
assert.equal(classifyCriteriaCount(5), 'meetsDefinition');

// Waist — strict greater-than boundaries
assert.equal(isWaistObesity(WAIST_MEN_IN, 'in', 'male'), false);
assert.equal(isWaistObesity(WAIST_MEN_IN + 0.1, 'in', 'male'), true);
assert.equal(isWaistObesity(WAIST_MEN_CM, 'cm', 'male'), false);
assert.equal(isWaistObesity(WAIST_MEN_CM + 0.1, 'cm', 'male'), true);
assert.equal(isWaistObesity(WAIST_WOMEN_IN, 'in', 'female'), false);
assert.equal(isWaistObesity(WAIST_WOMEN_IN + 0.1, 'in', 'female'), true);
assert.equal(isWaistObesity(WAIST_WOMEN_CM, 'cm', 'female'), false);
assert.equal(isWaistObesity(WAIST_WOMEN_CM + 0.1, 'cm', 'female'), true);
assert.equal(isWaistObesity(35, 'in', 'female'), false);
assert.equal(isWaistObesity(41, 'in', 'male'), true);
assert.equal(isWaistObesity(40, 'in', 'male'), false);
assert.equal(isWaistObesity(101, 'cm', 'male'), false);
assert.equal(isWaistObesity(101.1, 'cm', 'male'), true);

// Triglycerides — ≥150 mg/dL or ≥1.7 mmol/L
assert.equal(isElevatedTriglycerides(149.9, 'mg/dL'), false);
assert.equal(isElevatedTriglycerides(TRIG_THRESHOLD_MG_DL, 'mg/dL'), true);
assert.equal(isElevatedTriglycerides(200, 'mg/dL'), true);
assert.equal(isElevatedTriglycerides(1.69, 'mmol/L'), false);
assert.equal(isElevatedTriglycerides(TRIG_THRESHOLD_MMOL_L, 'mmol/L'), true);

// HDL — sex-specific strictly low
assert.equal(isLowHdl(HDL_MEN_MG_DL, 'mg/dL', 'male'), false);
assert.equal(isLowHdl(HDL_MEN_MG_DL - 0.1, 'mg/dL', 'male'), true);
assert.equal(isLowHdl(HDL_WOMEN_MG_DL, 'mg/dL', 'female'), false);
assert.equal(isLowHdl(HDL_WOMEN_MG_DL - 0.1, 'mg/dL', 'female'), true);
assert.equal(isLowHdl(1.03, 'mmol/L', 'male'), false);
assert.equal(isLowHdl(1.029, 'mmol/L', 'male'), true);
assert.equal(isLowHdl(1.29, 'mmol/L', 'female'), false);
assert.equal(isLowHdl(1.289, 'mmol/L', 'female'), true);

// Blood pressure — OR logic
assert.equal(isElevatedBloodPressure(129, 84), false);
assert.equal(isElevatedBloodPressure(BP_SYSTOLIC_MM_HG, 84), true);
assert.equal(isElevatedBloodPressure(120, BP_DIASTOLIC_MM_HG), true);
assert.equal(isElevatedBloodPressure(125, 90), true);

// Fasting glucose — ≥100 mg/dL or ≥5.6 mmol/L
assert.equal(isElevatedFastingGlucose(99.9, 'mg/dL'), false);
assert.equal(isElevatedFastingGlucose(FASTING_GLUCOSE_MG_DL, 'mg/dL'), true);
assert.equal(isElevatedFastingGlucose(5.59, 'mmol/L'), false);
assert.equal(isElevatedFastingGlucose(FASTING_GLUCOSE_MMOL_L, 'mmol/L'), true);

{
  const example = calculateMetabolicSyndrome(WORKED_EXAMPLE.inputs);
  assert.equal(example.criteriaMet, WORKED_EXAMPLE.outputs.criteriaMet);
  assert.equal(example.criteriaTotal, WORKED_EXAMPLE.outputs.criteriaTotal);
  assert.equal(example.band, WORKED_EXAMPLE.outputs.band);
  assert.equal(example.headline, WORKED_EXAMPLE.outputs.headline);
}

console.log('metabolic-syndrome calculation.test.ts: ok');