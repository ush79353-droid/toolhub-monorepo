import { buildPercentageDecreaseResult, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type DecreaseMode,
  type PercentageDecreaseFieldErrors,
  type PercentageDecreaseInput,
  type PercentageDecreaseResult,
} from './types';

function modeErrors(
  mode: DecreaseMode,
  a: number | null,
  b: number | null,
  aRaw: string,
  bRaw: string,
): PercentageDecreaseFieldErrors {
  const errors: PercentageDecreaseFieldErrors = {};
  if (aRaw.trim() && a == null) errors.a = 'Enter a valid number.';
  if (bRaw.trim() && b == null) errors.b = 'Enter a valid number.';
  if (a == null || b == null) return errors;

  switch (mode) {
    case 'decrease':
      if (!(a > 0)) {
        errors.a =
          a === 0
            ? 'Initial value cannot be zero — percentage decrease is undefined.'
            : 'Use a positive initial value for percentage decrease.';
      }
      break;
    case 'increase':
      if (a === 0) {
        errors.a = 'Initial value cannot be zero for percentage increase.';
      }
      break;
    case 'final-after':
    case 'original-before':
      if (b >= 100) {
        errors.b = 'Decrease percentage must be less than 100%.';
      }
      if (b < 0) {
        errors.b = 'Decrease percentage cannot be negative.';
      }
      break;
    default:
      break;
  }
  return errors;
}

export function evaluatePercentageDecrease(input: PercentageDecreaseInput): {
  errors: PercentageDecreaseFieldErrors;
  result: PercentageDecreaseResult | null;
  incomplete: boolean;
} {
  const mode = input.openMode;
  const fields = input.fields[mode];
  const a = parseNumber(fields.a);
  const b = parseNumber(fields.b);

  const errors = modeErrors(mode, a, b, fields.a, fields.b);
  const filled = Boolean(fields.a.trim() && fields.b.trim());
  if (errors.a || errors.b) {
    return { errors, result: null, incomplete: !filled };
  }

  if (!filled) {
    return { errors, result: null, incomplete: true };
  }
  if (a == null || b == null) {
    return { errors, result: null, incomplete: true };
  }

  const result = buildPercentageDecreaseResult({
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

export function resetPercentageDecreaseCalculator(): PercentageDecreaseInput {
  return createDefaultInput();
}

export function clearPercentageDecreaseCalculator(): PercentageDecreaseInput {
  return createBlankInput();
}
