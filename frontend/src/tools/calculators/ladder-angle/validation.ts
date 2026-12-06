import { calculateLadderAngle } from './calculation';
import type {
  LadderAngleFieldErrors,
  LadderAngleInput,
  LadderAngleResult,
} from './types';

export interface LadderAngleValidation {
  isValid: boolean;
  errors: LadderAngleFieldErrors;
  result: LadderAngleResult | null;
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

export function validateLadderAngleInput(
  input: LadderAngleInput,
): LadderAngleValidation {
  const R = parseNum(input.reachM);
  const B = parseNum(input.bottomM);
  const L = parseNum(input.lengthM);
  const a = parseNum(input.angleDeg);

  if (R.blank && B.blank && L.blank && a.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: LadderAngleFieldErrors = {};
  const optPos = (
    key: keyof LadderAngleInput,
    parsed: ReturnType<typeof parseNum>,
    label: string,
  ): number | null => {
    if (parsed.blank) return null;
    if (parsed.invalid || parsed.value === null || !(parsed.value > 0)) {
      errors[key] = `Enter a positive ${label}.`;
      return null;
    }
    return parsed.value;
  };

  const reachM = optPos('reachM', R, 'reach');
  const bottomM = optPos('bottomM', B, 'bottom distance');
  const lengthM = optPos('lengthM', L, 'working length');
  let angleDeg: number | null = null;
  if (!a.blank) {
    if (a.invalid || a.value === null || !(a.value > 0) || !(a.value < 90)) {
      errors.angleDeg = 'Enter an angle between 0° and 90°.';
    } else angleDeg = a.value;
  }

  const count = [reachM, bottomM, lengthM, angleDeg].filter(
    (v) => v !== null,
  ).length;
  if (count < 2 && Object.keys(errors).length === 0) {
    errors.form = 'Enter at least two of reach, bottom, length, or angle.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateLadderAngle({
      reachM,
      bottomM,
      lengthM,
      angleDeg,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate ladder angle.',
      },
      result: null,
    };
  }
}
