import {
  buildUnionIntersectionResult,
  parseSet,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  needsMultiSets,
  needsUniversal,
  type UiFieldErrors,
  type UnionIntersectionInput,
  type UnionIntersectionResult,
} from './types';

export function evaluateUnionIntersection(input: UnionIntersectionInput): {
  errors: UiFieldErrors;
  result: UnionIntersectionResult | null;
  incomplete: boolean;
} {
  const op = input.operation;
  const minSets = needsMultiSets(op) ? 2 : needsUniversal(op) ? 1 : 2;

  // Determine which set fields to require
  const setCount = needsMultiSets(op)
    ? Math.max(2, input.sets.length)
    : needsUniversal(op)
      ? 1
      : 2;

  const relevant = input.sets.slice(0, setCount);
  while (relevant.length < minSets) relevant.push('');

  const allEmpty = relevant.every((s) => !s.trim());
  if (allEmpty && !(needsUniversal(op) && input.universal.trim())) {
    return { errors: {}, result: null, incomplete: true };
  }

  if (needsUniversal(op) && !input.universal.trim() && !relevant[0]?.trim()) {
    return { errors: {}, result: null, incomplete: true };
  }

  for (let i = 0; i < minSets; i++) {
    if (!(relevant[i] ?? '').trim() && !needsUniversal(op)) {
      return { errors: {}, result: null, incomplete: true };
    }
  }

  if (needsUniversal(op)) {
    if (!(relevant[0] ?? '').trim() || !input.universal.trim()) {
      return { errors: {}, result: null, incomplete: true };
    }
  }

  const parsedSets = relevant.map((raw) => parseSet(raw).elements);
  // For two-set ops, ensure we have A and B (empty string already incomplete)
  if (!needsUniversal(op) && !needsMultiSets(op)) {
    // Allow empty set token via parse
  }

  let universal: string[] | null = null;
  if (needsUniversal(op)) {
    universal = parseSet(input.universal).elements;
  }

  const built = buildUnionIntersectionResult(op, parsedSets, universal);
  if ('error' in built) {
    return {
      errors: { form: built.error, universal: built.error },
      result: null,
      incomplete: false,
    };
  }

  return { errors: {}, result: built, incomplete: false };
}

export function resetUnionIntersectionCalculator(): UnionIntersectionInput {
  return createDefaultInput();
}

export function clearUnionIntersectionCalculator(): UnionIntersectionInput {
  return createBlankInput();
}
