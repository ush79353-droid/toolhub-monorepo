import { calculateLumber } from './calculation';
import type {
  LumberFieldErrors,
  LumberInput,
  LumberResult,
} from './types';

export interface LumberValidation {
  isValid: boolean;
  errors: LumberFieldErrors;
  result: LumberResult | null;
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

export function validateLumberInput(input: LumberInput): LumberValidation {
  const L = parseNum(input.lengthM);
  const W = parseNum(input.widthM);
  const T = parseNum(input.thicknessM);
  const Q = parseNum(input.quantity);
  const P = parseNum(input.pricePerPiece);

  if (L.blank && W.blank && T.blank && Q.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: LumberFieldErrors = {};
  const pos = (
    key: keyof LumberInput,
    parsed: ReturnType<typeof parseNum>,
    label: string,
  ): number | null => {
    if (parsed.blank) {
      errors[key] = `Enter ${label}.`;
      return null;
    }
    if (parsed.invalid || parsed.value === null || !(parsed.value > 0)) {
      errors[key] = `Enter a positive ${label}.`;
      return null;
    }
    return parsed.value;
  };

  const lengthM = pos('lengthM', L, 'length');
  const widthM = pos('widthM', W, 'width');
  const thicknessM = pos('thicknessM', T, 'thickness');
  const quantity = pos('quantity', Q, 'quantity');

  let pricePerPiece: number | null = null;
  if (!P.blank) {
    if (P.invalid || P.value === null || P.value < 0) {
      errors.pricePerPiece = 'Enter a non-negative price per piece.';
    } else pricePerPiece = P.value;
  }

  if (
    Object.keys(errors).length > 0 ||
    lengthM === null ||
    widthM === null ||
    thicknessM === null ||
    quantity === null
  ) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateLumber({
      lengthM,
      widthM,
      thicknessM,
      quantity,
      pricePerPiece,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate lumber.',
      },
      result: null,
    };
  }
}
