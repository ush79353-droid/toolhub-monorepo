import { calculateFreeTestosterone } from './calculation';
import type {
  FreeTestosteroneFieldErrors,
  FreeTestosteroneInput,
  FreeTestosteroneResult,
} from './types';

export interface FreeTestosteroneValidation {
  isValid: boolean;
  errors: FreeTestosteroneFieldErrors;
  result: FreeTestosteroneResult | null;
}

function parsePositive(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value) || value < 0) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function validateFreeTestosteroneInput(
  input: FreeTestosteroneInput,
): FreeTestosteroneValidation {
  const errors: FreeTestosteroneFieldErrors = {};
  const alb = parsePositive(input.albumin);
  const tt = parsePositive(input.totalTestosterone);
  const shbg = parsePositive(input.shbg);

  if (alb.blank && tt.blank && shbg.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  if (alb.blank || alb.invalid || alb.value === null || alb.value === 0) {
    errors.albumin = 'Enter a positive albumin concentration.';
  }
  if (tt.blank || tt.invalid || tt.value === null || tt.value === 0) {
    errors.totalTestosterone = 'Enter a positive total testosterone.';
  }
  if (shbg.blank || shbg.invalid || shbg.value === null) {
    errors.shbg = 'Enter SHBG concentration.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const result = calculateFreeTestosterone({
    albumin: alb.value!,
    albuminUnit: input.albuminUnit,
    totalTestosterone: tt.value!,
    testosteroneUnit: input.testosteroneUnit,
    shbg: shbg.value!,
    shbgUnit: input.shbgUnit,
  });

  if (!result) {
    return {
      isValid: false,
      errors: {
        form: 'Could not solve Vermeulen free testosterone for these inputs.',
      },
      result: null,
    };
  }

  return { isValid: true, errors: {}, result };
}
