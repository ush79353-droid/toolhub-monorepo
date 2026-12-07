import { calculateFt2Yd3 } from './calculation';
import type { Ft2Yd3FieldErrors, Ft2Yd3Input, Ft2Yd3Result } from './types';

export interface Ft2Yd3Validation {
  isValid: boolean;
  errors: Ft2Yd3FieldErrors;
  result: Ft2Yd3Result | null;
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

export function validateFt2Yd3Input(input: Ft2Yd3Input): Ft2Yd3Validation {
  const a = parseNum(input.areaFt2);
  const d = parseNum(input.depthIn);
  const v = parseNum(input.volumeYd3);
  if (Number(!a.blank) + Number(!d.blank) + Number(!v.blank) < 2) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: Ft2Yd3FieldErrors = {};
  let areaFt2: number | undefined;
  let depthIn: number | undefined;
  let volumeYd3: number | undefined;

  if (!a.blank) {
    if (a.invalid || a.value === null || !(a.value > 0)) {
      errors.areaFt2 = 'Enter a positive area.';
    } else areaFt2 = a.value;
  }
  if (!d.blank) {
    if (d.invalid || d.value === null || !(d.value > 0)) {
      errors.depthIn = 'Enter a positive depth.';
    } else depthIn = d.value;
  }
  if (!v.blank) {
    if (v.invalid || v.value === null || !(v.value > 0)) {
      errors.volumeYd3 = 'Enter a positive volume.';
    } else volumeYd3 = v.value;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateFt2Yd3({ areaFt2, depthIn, volumeYd3 });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not convert ft² and yd³.',
      },
      result: null,
    };
  }
}
