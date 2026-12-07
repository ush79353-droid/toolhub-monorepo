import { FITTING_BEND_DEG } from './types';
import { calculateRollingOffset } from './calculation';
import type {
  RollingOffsetFieldErrors,
  RollingOffsetInput,
  RollingOffsetResult,
} from './types';

export interface RollingOffsetValidation {
  isValid: boolean;
  errors: RollingOffsetFieldErrors;
  result: RollingOffsetResult | null;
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

export function validateRollingOffsetInput(
  input: RollingOffsetInput,
): RollingOffsetValidation {
  const h = parseNum(input.rollCm);
  const v = parseNum(input.setCm);
  if (h.blank && v.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: RollingOffsetFieldErrors = {};
  const requireNonNeg = (
    key: 'rollCm' | 'setCm',
    parsed: ReturnType<typeof parseNum>,
    label: string,
  ) => {
    if (parsed.blank) {
      errors[key] = `Enter ${label}.`;
      return null;
    }
    if (parsed.invalid || parsed.value === null || parsed.value < 0) {
      errors[key] = `Enter a non-negative ${label}.`;
      return null;
    }
    return parsed.value;
  };

  const rollCm = requireNonNeg('rollCm', h, 'roll (horizontal) offset');
  const setCm = requireNonNeg('setCm', v, 'set (vertical) offset');

  let bendDeg: number | null = null;
  if (input.fitting === 'custom') {
    const a = parseNum(input.customAngleDeg);
    if (
      a.blank ||
      a.invalid ||
      a.value === null ||
      !(a.value > 0) ||
      !(a.value < 180)
    ) {
      errors.customAngleDeg = 'Enter a bend angle between 0° and 180°.';
    } else {
      bendDeg = a.value;
    }
  } else {
    bendDeg = FITTING_BEND_DEG[input.fitting];
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateRollingOffset({
      rollCm: rollCm!,
      setCm: setCm!,
      bendDeg: bendDeg!,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error
            ? e.message
            : 'Could not calculate rolling offset.',
      },
      result: null,
    };
  }
}
