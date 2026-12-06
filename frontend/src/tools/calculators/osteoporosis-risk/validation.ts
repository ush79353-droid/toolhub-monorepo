import {
  KG_PER_LB,
  calculateOsteoporosisRisk,
  weightFromKg,
  weightToKg,
} from './calculation';
import type {
  OsteoporosisRiskFieldErrors,
  OsteoporosisRiskInput,
  OsteoporosisRiskResult,
  WeightUnit,
} from './types';

export interface OsteoporosisRiskValidation {
  isValid: boolean;
  errors: OsteoporosisRiskFieldErrors;
  result: OsteoporosisRiskResult | null;
}

const AGE_MIN = 18;
const AGE_MAX = 120;
const WEIGHT_KG_MIN = 20;
const WEIGHT_KG_MAX = 300;

function parseNumber(raw: string): {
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

export function formatMeasure(value: number, digits = 4): string {
  return String(Number(value.toFixed(digits)));
}

export function convertWeightDisplay(
  raw: string,
  from: WeightUnit,
  to: WeightUnit,
): string {
  if (from === to) return raw;
  const p = parseNumber(raw);
  if (p.value === null) return raw;
  return formatMeasure(weightFromKg(weightToKg(p.value, from), to));
}

export function validateOsteoporosisRiskInput(
  input: OsteoporosisRiskInput,
): OsteoporosisRiskValidation {
  const ageRaw = input.ageYears.trim();
  const weightRaw = input.weight.trim();
  const sexSelected = input.sex === 'male' || input.sex === 'female';

  if (!ageRaw && !weightRaw && !sexSelected) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: OsteoporosisRiskFieldErrors = {};

  if (!sexSelected) {
    errors.sex = 'Select male or female.';
  }

  const age = Number(ageRaw);
  if (!ageRaw || !Number.isFinite(age)) {
    errors.ageYears = 'Enter age in years.';
  } else if (age < AGE_MIN || age > AGE_MAX) {
    errors.ageYears = `Age must be between ${AGE_MIN} and ${AGE_MAX} years.`;
  }

  const weight = Number(weightRaw.replace(/,/g, ''));
  if (!weightRaw || !Number.isFinite(weight) || weight <= 0) {
    errors.weight = 'Enter a positive body weight.';
  } else {
    const kg = weightToKg(weight, input.weightUnit);
    if (kg < WEIGHT_KG_MIN || kg > WEIGHT_KG_MAX) {
      errors.weight =
        input.weightUnit === 'lb'
          ? 'Weight looks outside a plausible adult range.'
          : `Weight must be between ${WEIGHT_KG_MIN} and ${WEIGHT_KG_MAX} kg.`;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const result = calculateOsteoporosisRisk(input);
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not calculate OST score.' },
      result: null,
    };
  }

  return { isValid: true, errors: {}, result };
}

export { KG_PER_LB, weightToKg };
