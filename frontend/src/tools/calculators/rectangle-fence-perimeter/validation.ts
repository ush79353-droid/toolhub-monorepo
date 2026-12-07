import { calculateRectangleFencePerimeter } from './calculation';
import type {
  RectangleFencePerimeterFieldErrors,
  RectangleFencePerimeterInput,
  RectangleFencePerimeterResult,
} from './types';

export interface RectangleFencePerimeterValidation {
  isValid: boolean;
  errors: RectangleFencePerimeterFieldErrors;
  result: RectangleFencePerimeterResult | null;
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

export function validateRectangleFencePerimeterInput(
  input: RectangleFencePerimeterInput,
): RectangleFencePerimeterValidation {
  const L = parseNum(input.lengthM);
  const W = parseNum(input.widthM);
  if (L.blank && W.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: RectangleFencePerimeterFieldErrors = {};
  const requirePos = (
    key: 'lengthM' | 'widthM',
    parsed: ReturnType<typeof parseNum>,
    label: string,
  ) => {
    if (
      parsed.blank ||
      parsed.invalid ||
      parsed.value === null ||
      !(parsed.value > 0)
    ) {
      errors[key] = `Enter a positive ${label}.`;
      return null;
    }
    return parsed.value;
  };

  const lengthM = requirePos('lengthM', L, 'length');
  const widthM = requirePos('widthM', W, 'width');

  let gateWidthM = 0;
  if (input.includeGate) {
    const g = parseNum(input.gateWidthM);
    if (g.blank || g.invalid || g.value === null || !(g.value > 0)) {
      errors.gateWidthM = 'Enter a positive gate width.';
    } else {
      gateWidthM = g.value;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateRectangleFencePerimeter({
      lengthM: lengthM!,
      widthM: widthM!,
      gateWidthM,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error
            ? e.message
            : 'Could not calculate fence perimeter.',
      },
      result: null,
    };
  }
}
