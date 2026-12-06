import {
  calculatePediatricEpinephrine,
  weightFromKg,
  weightToKg,
} from './calculation';
import type {
  EpiContext,
  PediatricEpinephrineFieldErrors,
  PediatricEpinephrineInput,
  PediatricEpinephrineResult,
  WeightUnit,
} from './types';

export interface PediatricEpinephrineValidation {
  isValid: boolean;
  errors: PediatricEpinephrineFieldErrors;
  result: PediatricEpinephrineResult | null;
}

const WEIGHT_KG_MIN = 0.5;
const WEIGHT_KG_MAX = 150;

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

export function validatePediatricEpinephrineInput(
  input: PediatricEpinephrineInput,
): PediatricEpinephrineValidation {
  const weight = parseNumber(input.weight);
  const contextBlank = input.context === '';

  if (weight.blank && contextBlank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: PediatricEpinephrineFieldErrors = {};

  if (contextBlank) {
    errors.context = 'Select an indication and route.';
  }

  if (weight.blank || weight.invalid || weight.value === null || !(weight.value > 0)) {
    errors.weight = 'Enter the child\'s weight (no clinical default).';
  } else {
    const kg = weightToKg(weight.value, input.weightUnit);
    if (kg < WEIGHT_KG_MIN || kg > WEIGHT_KG_MAX) {
      errors.weight = `Weight must be between ${WEIGHT_KG_MIN} and ${WEIGHT_KG_MAX} kg after conversion.`;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const result = calculatePediatricEpinephrine(
    weightToKg(weight.value!, input.weightUnit),
    input.context as EpiContext,
  );

  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute epinephrine volume.' },
      result: null,
    };
  }

  return { isValid: true, errors: {}, result };
}
