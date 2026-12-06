import { calculateKFactor } from './calculation';
import type {
  KFactorFieldErrors,
  KFactorInput,
  KFactorResult,
} from './types';

export interface KFactorValidation {
  isValid: boolean;
  errors: KFactorFieldErrors;
  result: KFactorResult | null;
}

function parseOpt(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function validateKFactorInput(input: KFactorInput): KFactorValidation {
  const fields = [
    'thicknessMm',
    'insideRadiusMm',
    'bendAngleDeg',
    'bendAllowanceMm',
    'kFactor',
    'neutralAxisMm',
  ] as const;

  if (fields.every((k) => input[k].trim() === '')) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: KFactorFieldErrors = {};
  const nums: Record<(typeof fields)[number], number | null> = {
    thicknessMm: null,
    insideRadiusMm: null,
    bendAngleDeg: null,
    bendAllowanceMm: null,
    kFactor: null,
    neutralAxisMm: null,
  };

  for (const key of fields) {
    const p = parseOpt(input[key]);
    if (p.invalid) {
      errors[key] = 'Enter a valid number.';
    } else {
      nums[key] = p.value;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateKFactor(nums);
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not solve K-factor.',
      },
      result: null,
    };
  }
}
