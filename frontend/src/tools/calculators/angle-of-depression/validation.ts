import { calculateAngleOfDepression } from './calculation';
import type {
  AngleOfDepressionFieldErrors,
  AngleOfDepressionInput,
  AngleOfDepressionResult,
} from './types';

export interface AngleOfDepressionValidation {
  isValid: boolean;
  errors: AngleOfDepressionFieldErrors;
  result: AngleOfDepressionResult | null;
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

export function validateAngleOfDepressionInput(
  input: AngleOfDepressionInput,
): AngleOfDepressionValidation {
  if (
    [input.verticalM, input.horizontalM, input.angleDeg].every(
      (f) => f.trim() === '',
    )
  ) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: AngleOfDepressionFieldErrors = {};
  const fields = [
    ['verticalM', input.verticalM] as const,
    ['horizontalM', input.horizontalM] as const,
    ['angleDeg', input.angleDeg] as const,
  ];

  const values: {
    verticalM?: number;
    horizontalM?: number;
    angleDeg?: number;
  } = {};
  let filled = 0;

  for (const [key, raw] of fields) {
    const parsed = parseNum(raw);
    if (parsed.blank) continue;
    filled += 1;
    if (parsed.invalid || parsed.value === null) {
      errors[key] = 'Enter a valid number.';
      continue;
    }
    if (key === 'angleDeg') {
      if (!(parsed.value > 0) || !(parsed.value < 90)) {
        errors.angleDeg = 'Angle must be between 0° and 90°.';
        continue;
      }
    } else if (!(parsed.value > 0)) {
      errors[key] = 'Distance must be positive.';
      continue;
    }
    values[key] = parsed.value;
  }

  if (filled !== 2 && Object.keys(errors).length === 0) {
    errors.form = 'Enter exactly two values; leave one blank to solve.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateAngleOfDepression(values);
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error
            ? e.message
            : 'Could not solve angle of depression.',
      },
      result: null,
    };
  }
}
