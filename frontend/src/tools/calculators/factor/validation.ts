import { buildFactorResult, parseInteger } from './calculation';
import { MAX_ABS } from './types';
import {
  createBlankInput,
  createDefaultInput,
  type FacFieldErrors,
  type FactorInput,
  type FactorResult,
} from './types';

export function evaluateFactor(input: FactorInput): {
  errors: FacFieldErrors;
  result: FactorResult | null;
  incomplete: boolean;
} {
  if (!input.n.trim()) {
    return { errors: {}, result: null, incomplete: true };
  }

  const n = parseInteger(input.n);
  if (n == null) {
    const t = input.n.trim();
    if (/[.]/.test(t) || /e/i.test(t)) {
      return {
        errors: {
          n: 'Enter a whole integer — decimals are not allowed.',
          form: 'Factor lists use integers only.',
        },
        result: null,
        incomplete: false,
      };
    }
    if (/^-?\d+$/.test(t.replace(/,/g, ''))) {
      return {
        errors: {
          n: `Absolute value must be at most ${MAX_ABS.toLocaleString('en-US')}.`,
          form: 'Number is too large for this calculator.',
        },
        result: null,
        incomplete: false,
      };
    }
    return {
      errors: {
        n: 'Please enter a valid integer.',
        form: 'Please enter a valid integer.',
      },
      result: null,
      incomplete: false,
    };
  }

  return { errors: {}, result: buildFactorResult(n), incomplete: false };
}

export function resetFactorCalculator(): FactorInput {
  return createDefaultInput();
}

export function clearFactorCalculator(): FactorInput {
  return createBlankInput();
}
