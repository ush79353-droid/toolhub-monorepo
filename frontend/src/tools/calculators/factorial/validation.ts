import { buildFactorialResult, parseNonNegInt } from './calculation';
import { MAX_N } from './types';
import {
  createBlankInput,
  createDefaultInput,
  type FactFieldErrors,
  type FactorialInput,
  type FactorialResult,
} from './types';

export function evaluateFactorial(input: FactorialInput): {
  errors: FactFieldErrors;
  result: FactorialResult | null;
  incomplete: boolean;
} {
  if (!input.n.trim()) {
    return { errors: {}, result: null, incomplete: true };
  }

  const parsed = parseNonNegInt(input.n);
  if (!parsed.ok) {
    if (parsed.reason === 'empty') {
      return { errors: {}, result: null, incomplete: true };
    }
    if (parsed.reason === 'decimal') {
      return {
        errors: {
          n: 'Enter a whole non-negative integer — decimals are not allowed.',
          form: 'Standard factorial is defined for non-negative integers only.',
        },
        result: null,
        incomplete: false,
      };
    }
    if (parsed.reason === 'negative') {
      return {
        errors: {
          n: 'Negative integers are not allowed in standard factorial mode.',
          form: 'n! is defined for non-negative integers (see Gamma in the guide).',
        },
        result: null,
        incomplete: false,
      };
    }
    if (parsed.reason === 'too_large') {
      return {
        errors: {
          n: `Enter an integer from 0 to ${MAX_N}.`,
          form: `Supported range is 0–${MAX_N} for exact BigInt results.`,
        },
        result: null,
        incomplete: false,
      };
    }
    return {
      errors: {
        n: 'Please enter a non-negative whole number.',
        form: 'Please enter a non-negative whole number.',
      },
      result: null,
      incomplete: false,
    };
  }

  return {
    errors: {},
    result: buildFactorialResult(parsed.n),
    incomplete: false,
  };
}

export function resetFactorialCalculator(): FactorialInput {
  return createDefaultInput();
}

export function clearFactorialCalculator(): FactorialInput {
  return createBlankInput();
}
