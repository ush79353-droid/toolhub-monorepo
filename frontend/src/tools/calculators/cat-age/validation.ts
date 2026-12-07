import { calculateCatAge } from './calculation';
import type {
  CatAgeFieldErrors,
  CatAgeInput,
  CatAgeResult,
} from './types';

export interface CatAgeValidation {
  isValid: boolean;
  errors: CatAgeFieldErrors;
  result: CatAgeResult | null;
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

export function validateCatAgeInput(input: CatAgeInput): CatAgeValidation {
  const raw =
    input.direction === 'cat_to_human' ? input.catValue : input.humanValue;
  const unit =
    input.direction === 'cat_to_human' ? input.catUnit : input.humanUnit;
  const parsed = parseNum(raw);
  if (parsed.blank) {
    return { isValid: false, errors: {}, result: null };
  }
  if (parsed.invalid || parsed.value === null || parsed.value < 0) {
    const key =
      input.direction === 'cat_to_human' ? 'catValue' : 'humanValue';
    return {
      isValid: false,
      errors: { [key]: 'Enter a non-negative age.' },
      result: null,
    };
  }
  try {
    const result = calculateCatAge({
      direction: input.direction,
      value: parsed.value,
      unit,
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
