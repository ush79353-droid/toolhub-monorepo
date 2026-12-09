import { buildPercentageResult, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type PercentageFieldErrors,
  type PercentageInput,
  type PercentageMode,
  type PercentageResult,
} from './types';

function modeErrors(
  mode: PercentageMode,
  a: number | null,
  b: number | null,
  aRaw: string,
  bRaw: string,
): PercentageFieldErrors {
  const errors: PercentageFieldErrors = {};
  if (aRaw.trim() && a == null) errors.a = 'Enter a valid number.';
  if (bRaw.trim() && b == null) errors.b = 'Enter a valid number.';
  if (a == null || b == null) return errors;

  switch (mode) {
    case 'proportion':
      if (b === 0) errors.b = 'Total cannot be zero.';
      break;
    case 'reverse':
      if (b === 0) errors.b = 'Percentage cannot be zero.';
      break;
    case 'increase':
    case 'decrease':
    case 'change':
      if (a === 0) {
        errors.a =
          'Starting value cannot be zero for this percentage calculation.';
      }
      break;
    case 'difference':
      if (a === 0 && b === 0) {
        // 0% difference is valid — handled in engine
      }
      break;
    case 'after-discount':
    case 'before-discount':
    case 'reverse-decrease':
      if (b >= 100) {
        errors.b = 'Discount/decrease must be less than 100%.';
      }
      break;
    case 'reverse-increase':
      if (b <= -100) {
        errors.b = 'Increase percent must be greater than −100%.';
      }
      break;
    default:
      break;
  }
  return errors;
}

export function evaluatePercentage(input: PercentageInput): {
  errors: PercentageFieldErrors;
  result: PercentageResult | null;
  incomplete: boolean;
} {
  const mode = input.openMode;
  const fields = input.fields[mode];
  const aRaw = fields.a;
  const bRaw = fields.b;
  const a = parseNumber(aRaw);
  const b = parseNumber(bRaw);

  const errors = modeErrors(mode, a, b, aRaw, bRaw);
  if (errors.a || errors.b || errors.form) {
    return { errors, result: null, incomplete: true };
  }

  if (!aRaw.trim() || !bRaw.trim()) {
    return { errors, result: null, incomplete: true };
  }
  if (a == null || b == null) {
    return { errors, result: null, incomplete: true };
  }

  const result = buildPercentageResult({
    mode,
    a,
    b,
    precision: input.precision,
  });
  if (!result) {
    return {
      errors: { form: 'Unable to calculate with these values.' },
      result: null,
      incomplete: false,
    };
  }
  return { errors: {}, result, incomplete: false };
}

export function resetPercentageCalculator(): PercentageInput {
  return createDefaultInput();
}

export function clearPercentageCalculator(): PercentageInput {
  return createBlankInput();
}
