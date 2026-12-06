import { calculateCarbonEquivalent } from './calculation';
import type {
  CarbonEquivalentFieldErrors,
  CarbonEquivalentInput,
  CarbonEquivalentResult,
} from './types';

export interface CarbonEquivalentValidation {
  isValid: boolean;
  errors: CarbonEquivalentFieldErrors;
  result: CarbonEquivalentResult | null;
}

const KEYS = [
  'c',
  'mn',
  'si',
  'cr',
  'mo',
  'v',
  'cu',
  'ni',
  'b',
] as const;

function parsePct(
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

export function validateCarbonEquivalentInput(
  input: CarbonEquivalentInput,
): CarbonEquivalentValidation {
  const requiredBlank = KEYS.every((k) => input[k].trim() === '');
  if (requiredBlank) {
    return { isValid: false, errors: {}, result: null };
  }

  // Require C, Mn, Si filled (prompt: blank until entered); others may use 0.
  const errors: CarbonEquivalentFieldErrors = {};
  const nums: Record<(typeof KEYS)[number], number> = {
    c: 0,
    mn: 0,
    si: 0,
    cr: 0,
    mo: 0,
    v: 0,
    cu: 0,
    ni: 0,
    b: 0,
  };

  for (const key of KEYS) {
    const parsed = parsePct(input[key]);
    if (parsed.blank || parsed.invalid || parsed.value === null || parsed.value < 0) {
      errors[key] = 'Enter a non-negative wt % (use 0 if absent).';
    } else {
      nums[key] = parsed.value;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateCarbonEquivalent(nums);
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate CE.',
      },
      result: null,
    };
  }
}
