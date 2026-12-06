import {
  DEFAULT_RATIO,
  calculateFencePostDepth,
} from './calculation';
import type {
  FencePostDepthFieldErrors,
  FencePostDepthInput,
  FencePostDepthResult,
} from './types';

export interface FencePostDepthValidation {
  isValid: boolean;
  errors: FencePostDepthFieldErrors;
  result: FencePostDepthResult | null;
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

export function validateFencePostDepthInput(
  input: FencePostDepthInput,
): FencePostDepthValidation {
  const h = parseNum(input.heightM);
  if (h.blank) return { isValid: false, errors: {}, result: null };

  const errors: FencePostDepthFieldErrors = {};
  if (h.invalid || h.value === null || !(h.value > 0)) {
    errors.heightM = 'Enter a positive fence height.';
  }

  let ratio = DEFAULT_RATIO;
  if (input.modifyRatio) {
    const r = parseNum(input.ratio);
    if (r.blank || r.invalid || r.value === null || !(r.value > 0)) {
      errors.ratio = 'Enter a positive depth-to-height ratio.';
    } else {
      ratio = r.value;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateFencePostDepth({
      heightM: h.value!,
      ratio,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error
            ? e.message
            : 'Could not calculate post depth.',
      },
      result: null,
    };
  }
}
