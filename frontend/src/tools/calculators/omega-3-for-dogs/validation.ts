import { calculateOmega3ForDogs } from './calculation';
import type {
  Omega3ForDogsFieldErrors,
  Omega3ForDogsInput,
  Omega3ForDogsResult,
} from './types';

export interface Omega3ForDogsValidation {
  isValid: boolean;
  errors: Omega3ForDogsFieldErrors;
  result: Omega3ForDogsResult | null;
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

export function validateOmega3ForDogsInput(
  input: Omega3ForDogsInput,
): Omega3ForDogsValidation {
  const w = parseNum(input.weightKg);
  if (w.blank) return { isValid: false, errors: {}, result: null };

  const errors: Omega3ForDogsFieldErrors = {};
  if (w.invalid || w.value === null || !(w.value > 0)) {
    errors.weightKg = 'Enter a positive weight in kg.';
  }

  let custom = 0;
  if (input.purpose === 'custom') {
    const c = parseNum(input.customDoseMg);
    if (c.blank || c.invalid || c.value === null || c.value < 0) {
      errors.customDoseMg = 'Enter a non-negative custom dose (mg/kg^0.75).';
    } else {
      custom = c.value;
    }
  }

  if (Object.keys(errors).length) return { isValid: false, errors, result: null };

  try {
    const result = calculateOmega3ForDogs({
      weightKg: w.value!,
      purpose: input.purpose,
      customDoseMg: custom,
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
