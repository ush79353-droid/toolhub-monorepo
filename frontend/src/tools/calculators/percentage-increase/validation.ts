import { buildPercentageIncreaseResult, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type IncreaseMode,
  type PercentageIncreaseFieldErrors,
  type PercentageIncreaseInput,
  type PercentageIncreaseResult,
} from './types';

function modeErrors(
  mode: IncreaseMode,
  a: number | null,
  b: number | null,
  aRaw: string,
  bRaw: string,
): PercentageIncreaseFieldErrors {
  const errors: PercentageIncreaseFieldErrors = {};
  if (aRaw.trim() && a == null) errors.a = 'Enter a valid number.';
  if (bRaw.trim() && b == null) errors.b = 'Enter a valid number.';
  if (a == null || b == null) return errors;

  switch (mode) {
    case 'increase':
    case 'change':
      if (a === 0) {
        errors.a =
          'Initial value cannot be zero — percentage increase/change is undefined.';
      }
      break;
    case 'decrease':
      if (!(a > 0)) {
        errors.a =
          a === 0
            ? 'Initial value cannot be zero — percentage decrease is undefined.'
            : 'Use a positive initial value for percentage decrease.';
      }
      break;
    case 'final-after':
    case 'original-before':
      if (b <= -100) {
        errors.b = 'Increase percentage must be greater than −100%.';
      }
      break;
    default:
      break;
  }
  return errors;
}

export function evaluatePercentageIncrease(input: PercentageIncreaseInput): {
  errors: PercentageIncreaseFieldErrors;
  result: PercentageIncreaseResult | null;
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

  const result = buildPercentageIncreaseResult({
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

export function resetPercentageIncreaseCalculator(): PercentageIncreaseInput {
  return createDefaultInput();
}

export function clearPercentageIncreaseCalculator(): PercentageIncreaseInput {
  return createBlankInput();
}
