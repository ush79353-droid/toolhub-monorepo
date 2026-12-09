import {
  buildDivisibilityResult,
  parseInteger,
  resolveDivisors,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type DivisibilityInput,
  type DivisibilityResult,
  type DtFieldErrors,
} from './types';

export function evaluateDivisibility(input: DivisibilityInput): {
  errors: DtFieldErrors;
  result: DivisibilityResult | null;
  incomplete: boolean;
} {
  const nRaw = input.n.trim();
  const resolved = resolveDivisors(input);

  if (!nRaw) {
    return { errors: {}, result: null, incomplete: true };
  }

  if (input.mode === 'custom' && !input.customDivisor.trim()) {
    return { errors: {}, result: null, incomplete: true };
  }
  if (input.mode === 'multiple' && !input.multiDivisors.trim()) {
    return { errors: {}, result: null, incomplete: true };
  }

  const parsed = parseInteger(input.n);
  if (!parsed.ok) {
    if (parsed.reason === 'empty') {
      return { errors: {}, result: null, incomplete: true };
    }
    if (parsed.reason === 'decimal') {
      return {
        errors: {
          n: 'Enter a whole integer only — decimals are not allowed.',
          form: 'Divisibility tests use integers. Do not enter decimals.',
        },
        result: null,
        incomplete: false,
      };
    }
    if (parsed.reason === 'too_large') {
      return {
        errors: {
          n: 'Number is too large for this calculator.',
          form: 'Number is too large for this calculator.',
        },
        result: null,
        incomplete: false,
      };
    }
    return {
      errors: {
        n: 'Please enter a valid integer (digits only; optional leading −).',
        form: 'Please enter a valid integer.',
      },
      result: null,
      incomplete: false,
    };
  }

  if (resolved.error) {
    const field =
      input.mode === 'custom'
        ? 'customDivisor'
        : input.mode === 'multiple'
          ? 'multiDivisors'
          : 'divisor';
    return {
      errors: { [field]: resolved.error, form: resolved.error },
      result: null,
      incomplete: false,
    };
  }

  if (!resolved.divisors.length) {
    return { errors: {}, result: null, incomplete: true };
  }

  return {
    errors: {},
    result: buildDivisibilityResult(parsed, input, resolved.divisors),
    incomplete: false,
  };
}

export function resetDivisibilityCalculator(): DivisibilityInput {
  return createDefaultInput();
}

export function clearDivisibilityCalculator(): DivisibilityInput {
  return createBlankInput();
}
