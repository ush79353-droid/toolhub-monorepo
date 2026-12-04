import {
  calculateBmi,
  calculateDiabetesRisk,
  heightToMeters,
  weightToKg,
} from './calculation';
import type {
  DiabetesRiskFieldErrors,
  DiabetesRiskInput,
  DiabetesRiskResult,
} from './types';

export interface DiabetesRiskValidation {
  isValid: boolean;
  errors: DiabetesRiskFieldErrors;
  result: DiabetesRiskResult | null;
}

function parseNum(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function validateDiabetesRiskInput(
  input: DiabetesRiskInput
): DiabetesRiskValidation {
  const errors: DiabetesRiskFieldErrors = {};

  const anyFilled =
    input.sex !== '' ||
    input.ageYears.trim() !== '' ||
    input.heightValue.trim() !== '' ||
    input.weightValue.trim() !== '' ||
    input.familyHistory !== '' ||
    input.ethnicity !== '' ||
    input.fastingGlucoseMgDl.trim() !== '' ||
    input.sbpMmHg.trim() !== '' ||
    input.hdlMgDl.trim() !== '';

  if (!anyFilled) {
    return { isValid: false, errors: {}, result: null };
  }

  if (input.sex === '') errors.sex = 'Select sex.';
  if (input.familyHistory === '') errors.familyHistory = 'Select family history.';
  if (input.ethnicity === '') errors.ethnicity = 'Select ethnicity.';

  const age = parseNum(input.ageYears);
  if (age.blank || age.invalid || age.value === null || age.value < 18 || age.value > 100) {
    errors.ageYears = 'Enter age 18–100 years.';
  }

  const height = parseNum(input.heightValue);
  if (height.blank || height.invalid || height.value === null || height.value <= 0) {
    errors.heightValue = 'Enter a valid height.';
  }

  const weight = parseNum(input.weightValue);
  if (weight.blank || weight.invalid || weight.value === null || weight.value <= 0) {
    errors.weightValue = 'Enter a valid weight.';
  }

  const glucose = parseNum(input.fastingGlucoseMgDl);
  if (
    glucose.blank ||
    glucose.invalid ||
    glucose.value === null ||
    glucose.value < 50 ||
    glucose.value > 400
  ) {
    errors.fastingGlucoseMgDl = 'Enter fasting glucose 50–400 mg/dL.';
  }

  const sbp = parseNum(input.sbpMmHg);
  if (sbp.blank || sbp.invalid || sbp.value === null || sbp.value < 70 || sbp.value > 250) {
    errors.sbpMmHg = 'Enter systolic BP 70–250 mmHg.';
  }

  const hdl = parseNum(input.hdlMgDl);
  if (hdl.blank || hdl.invalid || hdl.value === null || hdl.value < 10 || hdl.value > 150) {
    errors.hdlMgDl = 'Enter HDL 10–150 mg/dL.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const meters = heightToMeters(height.value!, input.heightUnit);
  const kg = weightToKg(weight.value!, input.weightUnit);
  if (!(meters > 0) || !(kg > 0)) {
    return {
      isValid: false,
      errors: { form: 'Height and weight must be positive.' },
      result: null,
    };
  }
  const bmi = calculateBmi(kg, meters);
  if (!(bmi > 10 && bmi < 80)) {
    return {
      isValid: false,
      errors: { form: 'BMI is outside a plausible range — check height/weight.' },
      result: null,
    };
  }

  const result = calculateDiabetesRisk({
    ageYears: age.value!,
    female: input.sex === 'female',
    latinAmerican: input.ethnicity === 'latin',
    fastingGlucoseMgDl: glucose.value!,
    sbpMmHg: sbp.value!,
    hdlMgDl: hdl.value!,
    bmi,
    familyHistory: input.familyHistory === 'yes',
  });

  return { isValid: true, errors: {}, result };
}
