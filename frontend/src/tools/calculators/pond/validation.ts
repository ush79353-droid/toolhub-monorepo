import { calculatePond } from './calculation';
import type { PondFieldErrors, PondInput, PondResult } from './types';

export interface PondValidation {
  isValid: boolean;
  errors: PondFieldErrors;
  result: PondResult | null;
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

export function validatePondInput(input: PondInput): PondValidation {
  const L = parseNum(input.lengthM);
  const W = parseNum(input.widthM);
  const D = parseNum(input.diameterM);
  const depth = parseNum(input.depthM);
  const O = parseNum(input.overlapM);
  const lp = parseNum(input.linerPricePerM2);
  const wp = parseNum(input.waterPricePerL);

  const needsLW = input.shape !== 'circle';
  if (depth.blank || O.blank) {
    return { isValid: false, errors: {}, result: null };
  }
  if (needsLW && (L.blank || W.blank)) {
    return { isValid: false, errors: {}, result: null };
  }
  if (input.shape === 'circle' && D.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: PondFieldErrors = {};
  if (depth.invalid || depth.value === null || !(depth.value > 0)) {
    errors.depthM = 'Enter a positive depth.';
  }
  if (O.invalid || O.value === null || O.value < 0) {
    errors.overlapM = 'Enter a non-negative overlap.';
  }
  if (needsLW) {
    if (L.invalid || L.value === null || !(L.value > 0)) {
      errors.lengthM = 'Enter a positive length.';
    }
    if (W.invalid || W.value === null || !(W.value > 0)) {
      errors.widthM = 'Enter a positive width.';
    }
  }
  if (input.shape === 'circle') {
    if (D.invalid || D.value === null || !(D.value > 0)) {
      errors.diameterM = 'Enter a positive diameter.';
    }
  }

  let linerPricePerM2: number | null = null;
  let waterPricePerL: number | null = null;
  if (!lp.blank) {
    if (lp.invalid || lp.value === null || lp.value < 0) {
      errors.linerPricePerM2 = 'Enter a non-negative price.';
    } else linerPricePerM2 = lp.value;
  }
  if (!wp.blank) {
    if (wp.invalid || wp.value === null || wp.value < 0) {
      errors.waterPricePerL = 'Enter a non-negative price.';
    } else waterPricePerL = wp.value;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculatePond({
      shape: input.shape,
      lengthM: L.value ?? undefined,
      widthM: W.value ?? undefined,
      diameterM: D.value ?? undefined,
      depthM: depth.value!,
      overlapM: O.value!,
      linerPricePerM2,
      waterPricePerL,
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form: err instanceof Error ? err.message : 'Could not calculate pond.',
      },
      result: null,
    };
  }
}
