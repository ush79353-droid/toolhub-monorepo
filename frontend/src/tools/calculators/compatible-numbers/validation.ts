import { buildCompatibleResult, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type CnFieldErrors,
  type CompatibleInput,
  type CompatibleResult,
} from './types';

export function evaluateCompatible(input: CompatibleInput): {
  errors: CnFieldErrors;
  result: CompatibleResult | null;
  incomplete: boolean;
} {
  const aRaw = input.a.trim();
  const bRaw = input.b.trim();

  if (!aRaw || !bRaw) {
    return { errors: {}, result: null, incomplete: true };
  }

  const a = parseNumber(input.a);
  const b = parseNumber(input.b);
  const errors: CnFieldErrors = {};

  if (a == null) errors.a = 'Please enter valid numerical values.';
  if (b == null) errors.b = 'Please enter valid numerical values.';

  if (a == null || b == null) {
    return {
      errors: {
        ...errors,
        form: 'Please enter valid numerical values.',
      },
      result: null,
      incomplete: false,
    };
  }

  if (input.operation === 'division' && b === 0) {
    return {
      errors: {
        b: 'Division by zero is undefined. Please enter a nonzero divisor.',
        form: 'Division by zero is undefined. Please enter a nonzero divisor.',
      },
      result: null,
      incomplete: false,
    };
  }

  const result = buildCompatibleResult(input.operation, a, b);
  if (!result) {
    return {
      errors: { form: 'Unable to generate compatible numbers for these inputs.' },
      result: null,
      incomplete: false,
    };
  }

  return { errors: {}, result, incomplete: false };
}

export function resetCompatibleCalculator(): CompatibleInput {
  return createDefaultInput();
}

export function clearCompatibleCalculator(): CompatibleInput {
  return createBlankInput();
}
