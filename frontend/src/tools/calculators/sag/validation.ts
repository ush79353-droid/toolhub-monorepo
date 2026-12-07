import { calculateSag } from './calculation';
import type { SagFieldErrors, SagInput, SagResult } from './types';

export interface SagValidation {
  isValid: boolean;
  errors: SagFieldErrors;
  result: SagResult | null;
}

function parseNum(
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

export function validateSagInput(input: SagInput): SagValidation {
  const r = parseNum(input.radiusM);
  const d = parseNum(input.diameterM);
  const s = parseNum(input.sagM);
  if (r.blank && d.blank && s.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: SagFieldErrors = {};
  const optPos = (
    key: keyof SagInput,
    parsed: ReturnType<typeof parseNum>,
    label: string,
  ): number | null => {
    if (parsed.blank) return null;
    if (parsed.invalid || parsed.value === null || !(parsed.value > 0)) {
      errors[key] = `Enter a positive ${label}.`;
      return null;
    }
    return parsed.value;
  };

  const radiusM = optPos('radiusM', r, 'radius');
  const diameterM = optPos('diameterM', d, 'diameter');
  const sagM = optPos('sagM', s, 'sag');

  const filled =
    (radiusM != null ? 1 : 0) +
    (diameterM != null ? 1 : 0) +
    (sagM != null ? 1 : 0);
  if (filled < 2 && Object.keys(errors).length === 0) {
    errors.form = 'Enter any two of radius, diameter, and sag.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateSag({ radiusM, diameterM, sagM });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate SAG.',
      },
      result: null,
    };
  }
}
