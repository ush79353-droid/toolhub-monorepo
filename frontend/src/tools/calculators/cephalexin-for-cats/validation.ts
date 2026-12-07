import {
  calculateCephalexinForCats,
  weightToKg,
} from './calculation';
import type {
  CephalexinForCatsFieldErrors,
  CephalexinForCatsInput,
  CephalexinForCatsResult,
} from './types';

export interface CephalexinForCatsValidation {
  isValid: boolean;
  errors: CephalexinForCatsFieldErrors;
  result: CephalexinForCatsResult | null;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

export function validateCephalexinForCatsInput(
  input: CephalexinForCatsInput,
): CephalexinForCatsValidation {
  const weight = parseNum(input.weight);
  const dose = parseNum(input.doseBaseMgPerKg);

  if (weight.blank || dose.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: CephalexinForCatsFieldErrors = {};
  if (weight.invalid || weight.value === null || !(weight.value > 0)) {
    errors.weight = 'Enter a positive cat weight.';
  }
  if (dose.invalid || dose.value === null || !(dose.value > 0)) {
    errors.doseBaseMgPerKg = 'Enter a positive dose base (mg/kg).';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateCephalexinForCats({
      weightKg: weightToKg(weight.value!, input.weightUnit),
      doseBaseMgPerKg: dose.value!,
      drugType: input.drugType,
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form: err instanceof Error ? err.message : 'Could not calculate.',
      },
      result: null,
    };
  }
}
