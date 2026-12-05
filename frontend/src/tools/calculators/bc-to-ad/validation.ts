import { calculateBCToAD } from './calculation';
import type {
  BCToADFieldErrors,
  BCToADInput,
  BCToADResult,
  OutputUnit,
} from './types';
import { MAX_HISTORICAL_YEAR, OUTPUT_UNIT_OPTIONS } from './types';

const VALID_UNITS = new Set<OutputUnit>(
  OUTPUT_UNIT_OPTIONS.map((o) => o.value)
);

export function validateBCYear(raw: string): {
  value: number | null;
  error?: string;
} {
  return parsePositiveYear(raw, 'BC');
}

export function validateADYear(raw: string): {
  value: number | null;
  error?: string;
} {
  return parsePositiveYear(raw, 'AD');
}

function parsePositiveYear(
  raw: string,
  label: 'BC' | 'AD'
): { value: number | null; error?: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      value: null,
      error:
        label === 'BC'
          ? 'Please enter a BC year.'
          : 'Please enter an AD year.',
    };
  }
  if (!/^\d+$/.test(trimmed)) {
    return {
      value: null,
      error:
        label === 'BC'
          ? 'BC year must be a positive whole number.'
          : 'AD year must be a positive whole number.',
    };
  }
  const n = Number(trimmed);
  if (!Number.isSafeInteger(n) || n < 1) {
    return {
      value: null,
      error:
        label === 'BC'
          ? 'BC year must be a positive whole number.'
          : 'AD year must be a positive whole number.',
    };
  }
  if (n > MAX_HISTORICAL_YEAR) {
    return {
      value: null,
      error: `Please enter a year of ${MAX_HISTORICAL_YEAR.toLocaleString('en-US')} or less.`,
    };
  }
  return { value: n };
}

export function evaluateBCToAD(input: BCToADInput): {
  errors: BCToADFieldErrors;
  result: BCToADResult | null;
} {
  const errors: BCToADFieldErrors = {};
  const bc = validateBCYear(input.bcYear);
  const ad = validateADYear(input.adYear);

  if (bc.error) errors.bcYear = bc.error;
  if (ad.error) errors.adYear = ad.error;

  if (!VALID_UNITS.has(input.outputUnit)) {
    errors.outputUnit = 'Please choose years, centuries, or millennia.';
  }

  if (Object.keys(errors).length > 0 || bc.value == null || ad.value == null) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: calculateBCToAD(bc.value, ad.value, input.outputUnit),
    };
  } catch {
    errors.form = 'Please enter valid historical years.';
    return { errors, result: null };
  }
}
