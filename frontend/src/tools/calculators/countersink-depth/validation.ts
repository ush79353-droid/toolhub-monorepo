import { calculateCountersinkDepth } from './calculation';
import type {
  CountersinkDepthFieldErrors,
  CountersinkDepthInput,
  CountersinkDepthResult,
} from './types';

export interface CountersinkDepthValidation {
  isValid: boolean;
  errors: CountersinkDepthFieldErrors;
  result: CountersinkDepthResult | null;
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

export function validateCountersinkDepthInput(
  input: CountersinkDepthInput,
): CountersinkDepthValidation {
  const d = parseNum(input.diameterCm);
  const a = parseNum(input.angleDeg);
  const h = parseNum(input.depthCm);
  const filled =
    Number(!d.blank) + Number(!a.blank) + Number(!h.blank);
  if (filled < 2) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: CountersinkDepthFieldErrors = {};
  let diameterCm: number | undefined;
  let angleDeg: number | undefined;
  let depthCm: number | undefined;

  if (!d.blank) {
    if (d.invalid || d.value === null || !(d.value > 0)) {
      errors.diameterCm = 'Enter a positive diameter.';
    } else diameterCm = d.value;
  }
  if (!a.blank) {
    if (a.invalid || a.value === null || !(a.value > 0) || !(a.value < 180)) {
      errors.angleDeg = 'Enter an included angle between 0° and 180°.';
    } else angleDeg = a.value;
  }
  if (!h.blank) {
    if (h.invalid || h.value === null || !(h.value > 0)) {
      errors.depthCm = 'Enter a positive depth.';
    } else depthCm = h.value;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateCountersinkDepth({
      diameterCm,
      angleDeg,
      depthCm,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error
            ? e.message
            : 'Could not calculate countersink depth.',
      },
      result: null,
    };
  }
}
