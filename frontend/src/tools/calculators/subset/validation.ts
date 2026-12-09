import { buildSubsetResult, parseSet } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  MAX_COUNT_ELEMENTS,
  MAX_LIST_ELEMENTS,
  needsSetB,
  type SubFieldErrors,
  type SubsetInput,
  type SubsetResult,
} from './types';

function parseRequiredSet(
  raw: string,
  field: 'setA' | 'setB',
  allowBlankAsIncomplete: boolean,
): {
  elements: string[] | null;
  error?: string;
  incomplete?: boolean;
} {
  if (!raw.trim()) {
    if (allowBlankAsIncomplete) {
      return { elements: null, incomplete: true };
    }
    return { elements: null, error: 'Enter a set (or ∅ / {} for empty).' };
  }
  const parsed = parseSet(raw);
  return { elements: parsed.elements };
}

export function evaluateSubset(input: SubsetInput): {
  errors: SubFieldErrors;
  result: SubsetResult | null;
  incomplete: boolean;
} {
  const errors: SubFieldErrors = {};
  const needsB = needsSetB(input.mode);
  const listMode = input.mode === 'all' || input.mode === 'proper';
  const countMode = input.mode === 'count' || input.mode === 'count-proper';

  if (!input.setA.trim() && (!needsB || !input.setB.trim())) {
    return { errors: {}, result: null, incomplete: true };
  }

  const aParsed = parseRequiredSet(input.setA, 'setA', true);
  if (aParsed.incomplete || aParsed.elements == null) {
    if (!input.setA.trim()) {
      return { errors: {}, result: null, incomplete: true };
    }
    if (aParsed.error) {
      return {
        errors: { setA: aParsed.error },
        result: null,
        incomplete: false,
      };
    }
  }

  const elementsA = aParsed.elements!;
  const maxN = listMode ? MAX_LIST_ELEMENTS : MAX_COUNT_ELEMENTS;

  if (countMode && elementsA.length > MAX_COUNT_ELEMENTS) {
    return {
      errors: {
        setA: `Count modes support at most ${MAX_COUNT_ELEMENTS} unique elements.`,
      },
      result: null,
      incomplete: false,
    };
  }

  // Listing over limit still builds a count-only style result via engine
  if (listMode && elementsA.length > MAX_LIST_ELEMENTS) {
    // allowed — buildSubsetResult explains skip
  } else if (listMode && elementsA.length > maxN) {
    return {
      errors: {
        setA: `Please enter no more than ${MAX_LIST_ELEMENTS} unique elements to list subsets.`,
      },
      result: null,
      incomplete: false,
    };
  }

  let elementsB: string[] | null = null;
  if (needsB) {
    if (!input.setB.trim()) {
      return { errors: {}, result: null, incomplete: true };
    }
    const bParsed = parseRequiredSet(input.setB, 'setB', false);
    if (bParsed.error || bParsed.elements == null) {
      return {
        errors: { setB: bParsed.error ?? 'Enter set B.' },
        result: null,
        incomplete: false,
      };
    }
    elementsB = bParsed.elements;
  }

  return {
    errors,
    result: buildSubsetResult(input.mode, elementsA, elementsB),
    incomplete: false,
  };
}

export function resetSubsetCalculator(): SubsetInput {
  return createDefaultInput();
}

export function clearSubsetCalculator(): SubsetInput {
  return createBlankInput();
}
