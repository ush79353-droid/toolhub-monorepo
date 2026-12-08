import { calculatePetSitterRates } from './calculation';
import type {
  PetSitterRatesFieldErrors,
  PetSitterRatesInput,
  PetSitterRatesResult,
} from './types';

export interface PetSitterRatesValidation {
  isValid: boolean;
  errors: PetSitterRatesFieldErrors;
  result: PetSitterRatesResult | null;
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

export function validatePetSitterRatesInput(
  input: PetSitterRatesInput,
): PetSitterRatesValidation {
  const h = parseNum(input.hoursSitting);
  const d = parseNum(input.daysOfCare);
  const c = parseNum(input.petSittingCost);
  if (h.blank && d.blank && c.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: PetSitterRatesFieldErrors = {};
  if (h.blank || h.invalid || h.value === null || !(h.value > 0)) {
    errors.hoursSitting = 'Enter positive hours of pet sitting.';
  }
  if (d.blank || d.invalid || d.value === null || !(d.value > 0)) {
    errors.daysOfCare = 'Enter positive days of care.';
  }
  if (c.blank || c.invalid || c.value === null || c.value < 0) {
    errors.petSittingCost = 'Enter a non-negative total cost (PKR).';
  }
  if (Object.keys(errors).length) return { isValid: false, errors, result: null };

  try {
    const result = calculatePetSitterRates({
      hoursSitting: h.value!,
      daysOfCare: d.value!,
      petSittingCost: c.value!,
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
