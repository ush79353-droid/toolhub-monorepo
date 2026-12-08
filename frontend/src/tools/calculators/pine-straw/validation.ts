import { calculatePineStraw } from './calculation';
import type {
  PineStrawFieldErrors,
  PineStrawInput,
  PineStrawResult,
} from './types';

export interface PineStrawValidation {
  isValid: boolean;
  errors: PineStrawFieldErrors;
  result: PineStrawResult | null;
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

export function validatePineStrawInput(
  input: PineStrawInput,
): PineStrawValidation {
  const l = parseNum(input.lengthFt);
  const w = parseNum(input.widthFt);
  const c = parseNum(input.coverageSqFtPerBale);
  if (l.blank && w.blank) return { isValid: false, errors: {}, result: null };

  const errors: PineStrawFieldErrors = {};
  if (l.blank || l.invalid || l.value === null || !(l.value > 0)) {
    errors.lengthFt = 'Enter a positive length (ft).';
  }
  if (w.blank || w.invalid || w.value === null || !(w.value > 0)) {
    errors.widthFt = 'Enter a positive width (ft).';
  }
  if (c.blank || c.invalid || c.value === null || !(c.value > 0)) {
    errors.coverageSqFtPerBale = 'Enter positive coverage (ft² per bale).';
  }
  if (Object.keys(errors).length) return { isValid: false, errors, result: null };

  try {
    const result = calculatePineStraw({
      lengthFt: l.value!,
      widthFt: w.value!,
      coverageSqFtPerBale: c.value!,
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
