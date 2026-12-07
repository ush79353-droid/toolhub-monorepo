import { calculatePool } from './calculation';
import type { PoolFieldErrors, PoolInput, PoolResult } from './types';

export interface PoolValidation {
  isValid: boolean;
  errors: PoolFieldErrors;
  result: PoolResult | null;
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

export function validatePoolInput(input: PoolInput): PoolValidation {
  const L = parseNum(input.lengthM);
  const W = parseNum(input.widthM);
  const d1 = parseNum(input.depth1M);
  const d2 = parseNum(input.depth2M);
  const p = parseNum(input.waterPricePerL);

  if (L.blank || W.blank || d1.blank || d2.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: PoolFieldErrors = {};
  if (L.invalid || L.value === null || !(L.value > 0)) {
    errors.lengthM = 'Enter a positive length.';
  }
  if (W.invalid || W.value === null || !(W.value > 0)) {
    errors.widthM = 'Enter a positive width.';
  }
  if (d1.invalid || d1.value === null || !(d1.value > 0)) {
    errors.depth1M = 'Enter a positive depth 1.';
  }
  if (d2.invalid || d2.value === null || !(d2.value > 0)) {
    errors.depth2M = 'Enter a positive depth 2.';
  }
  let waterPricePerL: number | null = null;
  if (!p.blank) {
    if (p.invalid || p.value === null || p.value < 0) {
      errors.waterPricePerL = 'Enter a non-negative price.';
    } else waterPricePerL = p.value;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculatePool({
      shape: input.shape,
      lengthM: L.value!,
      widthM: W.value!,
      depth1M: d1.value!,
      depth2M: d2.value!,
      waterPricePerL,
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form: err instanceof Error ? err.message : 'Could not calculate pool.',
      },
      result: null,
    };
  }
}
