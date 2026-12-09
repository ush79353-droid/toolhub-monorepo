import {
  buildErrorFunctionResult,
  calculateErf,
  calculateErfc,
  calculateInverseErf,
  calculateInverseErfc,
  parseNumber,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type ErrorFunctionFieldErrors,
  type ErrorFunctionInput,
  type ErrorFunctionResult,
} from './types';

export function evaluateErrorFunction(input: ErrorFunctionInput): {
  errors: ErrorFunctionFieldErrors;
  result: ErrorFunctionResult | null;
  incomplete: boolean;
} {
  const errors: ErrorFunctionFieldErrors = {};
  if (!input.value.trim()) {
    return { errors: {}, result: null, incomplete: true };
  }

  const n = parseNumber(input.value);
  if (n == null) {
    return {
      errors: { value: 'Please enter a valid number.' },
      result: null,
      incomplete: false,
    };
  }

  let output: number | null = null;

  switch (input.mode) {
    case 'erf':
      output = calculateErf(n);
      break;
    case 'erfc':
      output = calculateErfc(n);
      break;
    case 'erfinv':
      output = calculateInverseErf(n);
      if (output == null) {
        return {
          errors: {
            value: 'erf⁻¹ requires −1 < y < 1 (open interval).',
          },
          result: null,
          incomplete: false,
        };
      }
      break;
    case 'erfcinv':
      output = calculateInverseErfc(n);
      if (output == null) {
        return {
          errors: {
            value: 'erfc⁻¹ requires 0 < y < 2 (open interval).',
          },
          result: null,
          incomplete: false,
        };
      }
      break;
  }

  if (output == null || !Number.isFinite(output)) {
    return {
      errors: { form: 'Could not compute a finite result for this input.' },
      result: null,
      incomplete: false,
    };
  }

  return {
    errors: {},
    result: buildErrorFunctionResult(input.mode, n, output),
    incomplete: false,
  };
}

export function resetErrorFunctionCalculator(): ErrorFunctionInput {
  return createDefaultInput();
}

export function clearErrorFunctionCalculator(
  mode: ErrorFunctionInput['mode'] = 'erf',
): ErrorFunctionInput {
  const blank = createBlankInput();
  blank.mode = mode;
  return blank;
}
