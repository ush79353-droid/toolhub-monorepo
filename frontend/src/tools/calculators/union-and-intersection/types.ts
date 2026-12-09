/**
 * Union and Intersection Calculator — set operations + Venn regions.
 */

export const MAX_SETS = 4;

export const MODEL_NOTE =
  'Enter comma-separated set elements. Duplicates are removed. Choose union, intersection, difference, symmetric difference, or complement (needs universal set U).';

export const DISCLAIMER =
  'Educational set-theory helper. Element equality uses trimmed strings with numeric normalization (2 and 2.0 match). Order does not matter.';

export type SetOperation =
  | 'union'
  | 'intersection'
  | 'difference'
  | 'reverse-difference'
  | 'symmetric'
  | 'complement'
  | 'multi-union'
  | 'multi-intersection';

export const OPERATION_LABELS: Record<SetOperation, string> = {
  union: 'Union (A ∪ B)',
  intersection: 'Intersection (A ∩ B)',
  difference: 'Set difference (A − B)',
  'reverse-difference': 'Reverse difference (B − A)',
  symmetric: 'Symmetric difference (A △ B)',
  complement: 'Complement (Aᶜ)',
  'multi-union': 'Multiple set union',
  'multi-intersection': 'Multiple set intersection',
};

export interface UnionIntersectionInput {
  operation: SetOperation;
  /** Set inputs A, B, … (at least 2 for most ops; complement uses [0] + universal). */
  sets: string[];
  universal: string;
}

export interface VennRegions {
  onlyA: readonly string[];
  onlyB: readonly string[];
  onlyC: readonly string[];
  ab: readonly string[];
  ac: readonly string[];
  bc: readonly string[];
  abc: readonly string[];
  setCount: number;
}

export interface UnionIntersectionResult {
  operation: SetOperation;
  operationLabel: string;
  operationSymbol: string;
  formattedSets: readonly string[];
  setCardinalities: readonly number[];
  resultElements: readonly string[];
  formattedResult: string;
  resultCardinality: number;
  intersectionAB: readonly string[];
  unionAB: readonly string[];
  inclusionCheck: string | null;
  venn: VennRegions;
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type UiFieldErrors = {
  form?: string;
  sets?: string;
  universal?: string;
};

export function createDefaultInput(): UnionIntersectionInput {
  return {
    operation: 'union',
    sets: ['1, 2, 3, 4, 5', '3, 4, 5, 6, 7'],
    universal: '',
  };
}

export function createBlankInput(): UnionIntersectionInput {
  return {
    operation: 'union',
    sets: ['', ''],
    universal: '',
  };
}

export function needsUniversal(op: SetOperation): boolean {
  return op === 'complement';
}

export function needsMultiSets(op: SetOperation): boolean {
  return op === 'multi-union' || op === 'multi-intersection';
}
