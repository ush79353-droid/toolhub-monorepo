import { buildInequalityResult, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type GraphingFieldErrors,
  type GraphingInequalitiesInput,
  type GraphingInequalitiesResult,
} from './types';

export function evaluateGraphingInequalities(
  input: GraphingInequalitiesInput,
): {
  errors: GraphingFieldErrors;
  result: GraphingInequalitiesResult | null;
  incomplete: boolean;
} {
  const errors: GraphingFieldErrors = {};

  if (
    input.kind === 'lt' ||
    input.kind === 'gt' ||
    input.kind === 'lte' ||
    input.kind === 'gte'
  ) {
    if (!input.coeff.trim() || !input.bound.trim()) {
      return { errors: {}, result: null, incomplete: true };
    }
    const coeff = parseNumber(input.coeff);
    const bound = parseNumber(input.bound);
    if (coeff == null) errors.coeff = 'Enter a valid coefficient.';
    if (bound == null) errors.bound = 'Enter a valid boundary.';
    if (Object.keys(errors).length) {
      return { errors, result: null, incomplete: false };
    }
    return {
      errors: {},
      result: buildInequalityResult(input.kind, {
        coeff: coeff!,
        bound: bound!,
      }),
      incomplete: false,
    };
  }

  if (input.kind === 'compound-and') {
    if (!input.low.trim() || !input.high.trim()) {
      return { errors: {}, result: null, incomplete: true };
    }
    const low = parseNumber(input.low);
    const high = parseNumber(input.high);
    if (low == null) errors.low = 'Enter a valid lower bound.';
    if (high == null) errors.high = 'Enter a valid upper bound.';
    if (Object.keys(errors).length) {
      return { errors, result: null, incomplete: false };
    }
    return {
      errors: {},
      result: buildInequalityResult('compound-and', {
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
  const leftBound = parseNumber(input.leftBound);
  const rightBound = parseNumber(input.rightBound);
  if (leftBound == null) errors.leftBound = 'Enter a valid bound.';
  if (rightBound == null) errors.rightBound = 'Enter a valid bound.';
  if (Object.keys(errors).length) {
    return { errors, result: null, incomplete: false };
  }
  return {
    errors: {},
    result: buildInequalityResult('compound-or', {
      leftOp: input.leftOp,
      leftBound: leftBound!,
      rightOp: input.rightOp,
      rightBound: rightBound!,
    }),
    incomplete: false,
  };
}

export function resetGraphingInequalitiesCalculator(): GraphingInequalitiesInput {
  return createDefaultInput();
}

export function clearGraphingInequalitiesCalculator(): GraphingInequalitiesInput {
  return createBlankInput();
}
