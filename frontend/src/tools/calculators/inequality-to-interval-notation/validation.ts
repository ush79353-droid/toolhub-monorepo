import {
  convertInequalityToInterval,
  convertIntervalToInequality,
  parseNumber,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type IinFieldErrors,
  type InequalityToIntervalInput,
  type InequalityToIntervalResult,
} from './types';

export function evaluateInequalityToInterval(
  input: InequalityToIntervalInput,
): {
  errors: IinFieldErrors;
  result: InequalityToIntervalResult | null;
  incomplete: boolean;
} {
  if (input.mode === 'to-inequality') {
    if (!input.intervalText.trim()) {
      return { errors: {}, result: null, incomplete: true };
    }
    const out = convertIntervalToInequality(input.intervalText);
    if ('error' in out) {
      return {
        errors: { intervalText: out.error },
        result: null,
        incomplete: false,
      };
    }
    return { errors: {}, result: out, incomplete: false };
  }

  // to-interval
  if (input.kind === 'simple') {
    if (!input.bound.trim()) {
      return { errors: {}, result: null, incomplete: true };
    }
    const bound = parseNumber(input.bound);
    if (bound == null) {
      return {
        errors: { bound: 'Enter a valid boundary.' },
        result: null,
        incomplete: false,
      };
    }
    return {
      errors: {},
      result: convertInequalityToInterval('simple', {
        simpleOp: input.simpleOp,
        bound,
      }),
      incomplete: false,
    };
  }

  if (input.kind === 'compound-and') {
    if (!input.low.trim() || !input.high.trim()) {
      return { errors: {}, result: null, incomplete: true };
    }
    const errors: IinFieldErrors = {};
    const low = parseNumber(input.low);
    const high = parseNumber(input.high);
    if (low == null) errors.low = 'Enter a valid lower bound.';
    if (high == null) errors.high = 'Enter a valid upper bound.';
    if (Object.keys(errors).length) {
      return { errors, result: null, incomplete: false };
    }
    return {
      errors: {},
      result: convertInequalityToInterval('compound-and', {
        low: low!,
        lowOp: input.lowOp,
        highOp: input.highOp,
        high: high!,
      }),
      incomplete: false,
    };
  }

  // compound-or
  if (!input.leftBound.trim() || !input.rightBound.trim()) {
    return { errors: {}, result: null, incomplete: true };
  }
  const errors: IinFieldErrors = {};
  const leftBound = parseNumber(input.leftBound);
  const rightBound = parseNumber(input.rightBound);
  if (leftBound == null) errors.leftBound = 'Enter a valid bound.';
  if (rightBound == null) errors.rightBound = 'Enter a valid bound.';
  if (Object.keys(errors).length) {
    return { errors, result: null, incomplete: false };
  }
  return {
    errors: {},
    result: convertInequalityToInterval('compound-or', {
      leftOp: input.leftOp,
      leftBound: leftBound!,
      rightOp: input.rightOp,
      rightBound: rightBound!,
    }),
    incomplete: false,
  };
}

export function resetInequalityToIntervalCalculator(): InequalityToIntervalInput {
  return createDefaultInput();
}

export function clearInequalityToIntervalCalculator(): InequalityToIntervalInput {
  return createBlankInput();
}
