import { buildHyperbolicResult, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type HyperbolicFunctionsInput,
  type HyperbolicFunctionsResult,
  type HypFieldErrors,
} from './types';

export function evaluateHyperbolicFunctions(
  input: HyperbolicFunctionsInput,
): {
  errors: HypFieldErrors;
  result: HyperbolicFunctionsResult | null;
  incomplete: boolean;
} {
  if (!input.value.trim()) {
    return { errors: {}, result: null, incomplete: true };
  }

  const errors: HypFieldErrors = {};
  const x = parseNumber(input.value);
  if (x == null) {
    errors.value = 'Enter a finite real number (decimals or fractions OK).';
    return { errors, result: null, incomplete: false };
  }

  let precision = input.precision;
  if (!Number.isFinite(precision)) {
    errors.precision = 'Precision must be 0–12.';
    return { errors, result: null, incomplete: false };
  }
  precision = Math.max(0, Math.min(12, Math.round(precision)));

  return {
    errors: {},
    result: buildHyperbolicResult(
      input.mode,
      x,
      precision,
      input.graphFn,
    ),
    incomplete: false,
  };
}

export function resetHyperbolicFunctionsCalculator(): HyperbolicFunctionsInput {
  return createDefaultInput();
}

export function clearHyperbolicFunctionsCalculator(): HyperbolicFunctionsInput {
  return createBlankInput();
}
