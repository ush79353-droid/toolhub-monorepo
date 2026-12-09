import { buildDigitalRootResult, parseInteger } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type DigitalRootInput,
  type DigitalRootResult,
  type DrFieldErrors,
} from './types';

export function evaluateDigitalRoot(input: DigitalRootInput): {
  errors: DrFieldErrors;
  result: DigitalRootResult | null;
  incomplete: boolean;
} {
  if (!input.n.trim()) {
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
          form: 'Digital root is defined for integers. Do not enter decimals.',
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

  return {
    errors: {},
    result: buildDigitalRootResult(parsed),
    incomplete: false,
  };
}

export function resetDigitalRootCalculator(): DigitalRootInput {
  return createDefaultInput();
}

export function clearDigitalRootCalculator(): DigitalRootInput {
  return createBlankInput();
}
