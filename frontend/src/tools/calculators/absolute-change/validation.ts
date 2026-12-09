import { buildAbsoluteChangeResult, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type AbsoluteChangeInput,
  type AbsoluteChangeResult,
  type AcFieldErrors,
} from './types';

export function evaluateAbsoluteChange(input: AbsoluteChangeInput): {
  errors: AcFieldErrors;
  result: AbsoluteChangeResult | null;
  incomplete: boolean;
} {
  const errors: AcFieldErrors = {};
  const aRaw = input.initial;
  const bRaw = input.final;

  if (!aRaw.trim() && !bRaw.trim()) {
    return { errors: {}, result: null, incomplete: true };
  }

  const a = parseNumber(aRaw);
  const b = parseNumber(bRaw);

  if (aRaw.trim() && a == null) {
    errors.initial = 'Enter a valid number.';
  }
  if (bRaw.trim() && b == null) {
    errors.final = 'Enter a valid number.';
  }

  if (!aRaw.trim() || !bRaw.trim()) {
    return { errors, result: null, incomplete: true };
  }

  if (a == null || b == null) {
    return { errors, result: null, incomplete: true };
  }

  const result = buildAbsoluteChangeResult(a, b);
  if (!result) {
    return {
      errors: { form: 'Unable to calculate with these values.' },
      result: null,
      incomplete: false,
    };
  }

  return { errors: {}, result, incomplete: false };
}

export function resetAbsoluteChangeCalculator(): AbsoluteChangeInput {
  return createDefaultInput();
}

export function clearAbsoluteChangeCalculator(): AbsoluteChangeInput {
  return createBlankInput();
}
