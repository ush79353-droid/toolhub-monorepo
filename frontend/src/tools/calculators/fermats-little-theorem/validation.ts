import {
  buildFltResult,
  parseInteger,
} from './calculation';
import { MAX_ABS_A, MAX_P } from './types';
import {
  createBlankInput,
  createDefaultInput,
  type FltFieldErrors,
  type FltInput,
  type FltResult,
} from './types';

export function evaluateFlt(input: FltInput): {
  errors: FltFieldErrors;
  result: FltResult | null;
  incomplete: boolean;
} {
  const aEmpty = !input.a.trim();
  const pEmpty = !input.p.trim();
  if (aEmpty || pEmpty) {
    return { errors: {}, result: null, incomplete: true };
  }

  const errors: FltFieldErrors = {};
  const aParsed = parseInteger(input.a, MAX_ABS_A);
  const pParsed = parseInteger(input.p, MAX_P);

  if (!aParsed.ok) {
    if (aParsed.reason === 'decimal') {
      errors.a = 'Enter a whole integer — decimals are not allowed.';
    } else if (aParsed.reason === 'too_large') {
      errors.a = 'Integer a is too large for this calculator.';
    } else {
      errors.a = 'Please enter a valid integer a.';
    }
  }
  if (!pParsed.ok) {
    if (pParsed.reason === 'decimal') {
      errors.p = 'Enter a whole integer — decimals are not allowed.';
    } else if (pParsed.reason === 'too_large') {
      errors.p = 'Prime p is too large for this calculator.';
    } else {
      errors.p = 'Please enter a valid integer p.';
    }
  } else if (pParsed.value <= 1n) {
    errors.p = 'p must be a prime greater than 1.';
  } else if (pParsed.value < 0n) {
    errors.p = 'p must be a positive prime.';
  }

  if (Object.keys(errors).length) {
    return { errors, result: null, incomplete: false };
  }

  const built = buildFltResult(aParsed.ok ? aParsed.value : 0n, pParsed.ok ? pParsed.value : 2n);
  if ('error' in built) {
    return {
      errors: { p: built.error, form: built.error },
      result: null,
      incomplete: false,
    };
  }

  return { errors: {}, result: built, incomplete: false };
}

export function resetFltCalculator(): FltInput {
  return createDefaultInput();
}

export function clearFltCalculator(): FltInput {
  return createBlankInput();
}
