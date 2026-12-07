import {
  calculateVerticalCurve,
  type VerticalCurveResult,
} from './calculation';
import type { VerticalCurveFieldErrors, VerticalCurveInput } from './types';

export interface VerticalCurveValidation {
  isValid: boolean;
  errors: VerticalCurveFieldErrors;
  result: VerticalCurveResult | null;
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

export function validateVerticalCurveInput(
  input: VerticalCurveInput,
): VerticalCurveValidation {
  const bvc = parseNum(input.elevationBvcM);
  const g1 = parseNum(input.g1Percent);
  const g2 = parseNum(input.g2Percent);
  const L = parseNum(input.lengthM);
  const x = parseNum(input.xM);

  if (bvc.blank || g1.blank || g2.blank || L.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: VerticalCurveFieldErrors = {};
  if (bvc.invalid || bvc.value === null) errors.elevationBvcM = 'Enter BVC elevation.';
  if (g1.invalid || g1.value === null) errors.g1Percent = 'Enter initial grade %.';
  if (g2.invalid || g2.value === null) errors.g2Percent = 'Enter final grade %.';
  if (L.invalid || L.value === null || !(L.value > 0)) {
    errors.lengthM = 'Enter a positive curve length.';
  }

  let xM: number | null = null;
  if (input.showPoint && !x.blank) {
    if (x.invalid || x.value === null) errors.xM = 'Enter station x.';
    else xM = x.value;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateVerticalCurve({
      elevationBvcM: bvc.value!,
      g1Percent: g1.value!,
      g2Percent: g2.value!,
      lengthM: L.value!,
      xM,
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
