/**
 * Subset Calculator — power set, proper subsets, membership checks, counts.
 */

export const MAX_LIST_ELEMENTS = 10;
export const MAX_COUNT_ELEMENTS = 40;

export const MODEL_NOTE =
  'Enter set elements separated by commas (or {…}). Duplicates are removed. Listing modes support up to 10 unique elements; count modes allow more.';

export const DISCLAIMER =
  'Educational set-theory helper. Element identity is trimmed string equality (case-sensitive). Empty set ∅ ⊆ every set; A ⊄ A.';

export type SubsetMode =
  | 'all'
  | 'proper'
  | 'check-subset'
  | 'check-proper'
  | 'count'
  | 'count-proper';

export const MODE_LABELS: Record<SubsetMode, string> = {
  all: 'Find all subsets',
  proper: 'Find proper subsets',
  'check-subset': 'Check whether one set is a subset of another',
  'check-proper': 'Check whether one set is a proper subset of another',
  count: 'Calculate the number of subsets',
  'count-proper': 'Calculate the number of proper subsets',
};

export interface SubsetInput {
  mode: SubsetMode;
  setA: string;
  setB: string;
}

export interface SubsetGroup {
  size: number;
  subsets: readonly string[];
  count: number;
}

export interface SubsetResult {
  mode: SubsetMode;
  formattedA: string;
  formattedB: string | null;
  elementsA: readonly string[];
  elementsB: readonly string[] | null;
  n: number;
  subsetCount: number;
  properCount: number;
  subsets: readonly string[];
  groups: readonly SubsetGroup[];
  listed: boolean;
  listSkippedReason: string | null;
  isSubset: boolean | null;
  isProperSubset: boolean | null;
  missingFromA: readonly string[];
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type SubFieldErrors = {
  form?: string;
  setA?: string;
  setB?: string;
};

export function createDefaultInput(): SubsetInput {
  return {
    mode: 'all',
    setA: '1, 2, 3',
    setB: '',
  };
}

export function createBlankInput(): SubsetInput {
  return {
    mode: 'all',
    setA: '',
    setB: '',
  };
}

export function needsSetB(mode: SubsetMode): boolean {
  return mode === 'check-subset' || mode === 'check-proper';
}
