import { calculateMaterialRemovalRate } from './calculation';
import type {
  MaterialRemovalRateFieldErrors,
  MaterialRemovalRateInput,
  MaterialRemovalRateResult,
  MrrOperation,
} from './types';

export interface MaterialRemovalRateValidation {
  isValid: boolean;
  errors: MaterialRemovalRateFieldErrors;
  result: MaterialRemovalRateResult | null;
}

const REQUIRED: Record<MrrOperation, (keyof MaterialRemovalRateInput)[]> = {
  turning: ['dp', 'fr', 'vc'],
  milling: ['dp', 'dr', 'vf'],
  grooving: ['w', 'fr', 'vc'],
  drilling: ['d', 'fr', 'vc'],
  grinding: ['w', 'dc', 'v'],
};

function parsePos(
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

export function validateMaterialRemovalRateInput(
  input: MaterialRemovalRateInput,
): MaterialRemovalRateValidation {
  const keys = REQUIRED[input.operation];
  if (keys.every((k) => input[k].trim() === '')) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: MaterialRemovalRateFieldErrors = {};
  const params: Record<string, number> = {};

  for (const key of keys) {
    const p = parsePos(input[key]);
    if (p.blank || p.invalid || p.value === null || !(p.value > 0)) {
      errors[key] = 'Enter a positive value.';
    } else {
      params[key] = p.value;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    return {
      isValid: true,
      errors: {},
      result: calculateMaterialRemovalRate({
        operation: input.operation,
        outputUnit: input.outputUnit,
        params,
      }),
    };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate MRR.',
      },
      result: null,
    };
  }
}
