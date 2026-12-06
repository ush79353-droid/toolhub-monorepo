import { calculateTaper } from './calculation';
import type { TaperFieldErrors, TaperInput, TaperResult } from './types';

export interface TaperValidation {
  isValid: boolean;
  errors: TaperFieldErrors;
  result: TaperResult | null;
  derived: Partial<TaperInput>;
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

export function validateTaperInput(input: TaperInput): TaperValidation {
  const D1 = parseNum(input.majorDiameterMm);
  const Ds = parseNum(input.minorDiameterMm);
  const Tl = parseNum(input.taperLengthMm);
  const theta = parseNum(input.halfAngleDeg);
  const T = parseNum(input.taperRatio);

  if (D1.blank && Ds.blank && Tl.blank && theta.blank && T.blank) {
    return { isValid: false, errors: {}, result: null, derived: {} };
  }

  const errors: TaperFieldErrors = {};
  const numOrNull = (
    p: ReturnType<typeof parseNum>,
    key: keyof TaperInput,
    allowZero = false,
  ): number | null => {
    if (p.blank) return null;
    if (
      p.invalid ||
      p.value === null ||
      (allowZero ? p.value < 0 : !(p.value > 0))
    ) {
      errors[key] = 'Enter a positive value.';
      return null;
    }
    return p.value;
  };

  const major = numOrNull(D1, 'majorDiameterMm');
  const minor = numOrNull(Ds, 'minorDiameterMm');
  const length = numOrNull(Tl, 'taperLengthMm');
  const angle = numOrNull(theta, 'halfAngleDeg');
  const ratio = numOrNull(T, 'taperRatio', true);

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null, derived: {} };
  }

  try {
    const result = calculateTaper({
      majorDiameterMm: major,
      minorDiameterMm: minor,
      taperLengthMm: length,
      taperRatio: ratio,
      halfAngleDeg: angle,
    });
    return {
      isValid: true,
      errors: {},
      result,
      derived: {
        majorDiameterMm: String(result.majorDiameterMm),
        minorDiameterMm: String(result.minorDiameterMm),
        taperLengthMm: String(result.taperLengthMm),
        halfAngleDeg: String(result.halfAngleDeg),
        taperRatio: String(result.taperRatio),
      },
    };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate.',
      },
      result: null,
      derived: {},
    };
  }
}
