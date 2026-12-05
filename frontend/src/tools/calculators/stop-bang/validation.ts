import {
  calculateBmi,
  calculateStopBang,
  heightToMeters,
  weightToKg,
} from './calculation';
import type {
  StopBangFieldErrors,
  StopBangInput,
  StopBangResult,
} from './types';

export interface StopBangValidation {
  isValid: boolean;
  errors: StopBangFieldErrors;
  result: StopBangResult | null;
}

const DISCLAIMER =
  'STOP-Bang is a screening questionnaire (Chung et al.), not a diagnosis of OSA. Educational use only — discuss results with a clinician.';

function parsePositive(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim();
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value) || value <= 0) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function validateStopBangInput(
  input: StopBangInput,
): StopBangValidation {
  const errors: StopBangFieldErrors = {};

  if (!input.sex) {
    return { isValid: false, errors: {}, result: null };
  }

  const height = parsePositive(input.height);
  const weight = parsePositive(input.weight);
  let bmi: number | null = null;

  if (height.invalid) errors.height = 'Enter a positive height.';
  if (weight.invalid) errors.weight = 'Enter a positive weight.';

  const hasHw = !height.blank && !weight.blank && height.value != null && weight.value != null;
  if (hasHw && !height.invalid && !weight.invalid) {
    const m = heightToMeters(height.value!, input.heightUnit);
    const kg = weightToKg(weight.value!, input.weightUnit);
    if (m < 0.5 || m > 2.5) errors.height = 'Height looks out of range.';
    else if (kg < 20 || kg > 400) errors.weight = 'Weight looks out of range.';
    else bmi = calculateBmi(m, kg);
  }

  // Allow scoring without H/W (BMI item stays 0); require sex only.
  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const calc = calculateStopBang({
    isMale: input.sex === 'male',
    bmi,
    ageOver50: input.ageOver50,
    neckLarge: input.neckLarge,
    highBloodPressure: input.highBloodPressure,
    observedApnea: input.observedApnea,
    loudSnoring: input.loudSnoring,
    daytimeTired: input.daytimeTired,
  });

  const result: StopBangResult = {
    ...calc,
    disclaimer: DISCLAIMER,
  };

  return { isValid: true, errors: {}, result };
}
