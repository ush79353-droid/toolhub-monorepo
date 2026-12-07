import { calculateMiterAngle } from './calculation';
import type {
  MiterAngleFieldErrors,
  MiterAngleInput,
  MiterAngleResult,
} from './types';

export interface MiterAngleValidation {
  isValid: boolean;
  errors: MiterAngleFieldErrors;
  result: MiterAngleResult | null;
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

export function validateMiterAngleInput(
  input: MiterAngleInput,
): MiterAngleValidation {
  const th = parseNum(input.jointAngleDeg);
  const a = parseNum(input.widthACm);
  const b = parseNum(input.widthBCm);
  if (th.blank || a.blank || b.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: MiterAngleFieldErrors = {};
  if (th.invalid || th.value === null || !(th.value > 0) || !(th.value < 180)) {
    errors.jointAngleDeg = 'Enter a joint angle in (0°, 180°).';
  }
  if (a.invalid || a.value === null || !(a.value > 0)) {
    errors.widthACm = 'Enter a positive width for board A.';
  }
  if (b.invalid || b.value === null || !(b.value > 0)) {
    errors.widthBCm = 'Enter a positive width for board B.';
  }
  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateMiterAngle({
      jointAngleDeg: th.value!,
      widthACm: a.value!,
      widthBCm: b.value!,
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form:
          err instanceof Error ? err.message : 'Could not calculate miter angles.',
      },
      result: null,
    };
  }
}
