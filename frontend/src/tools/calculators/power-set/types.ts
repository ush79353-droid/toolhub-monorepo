/**
 * Power Set Calculator — 𝒫(A) for a finite set of up to 10 elements.
 */

export const MAX_ELEMENTS = 10;

export const MODEL_NOTE =
  'Enter up to 10 unique elements separated by commas. Duplicates are removed. The power set lists every subset, including ∅ and A.';

export const DISCLAIMER =
  'Educational finite-set helper. Element identity is by trimmed string (case-sensitive). Maximum 10 unique elements (2¹⁰ = 1024 subsets).';

export interface PowerSetInput {
  elements: string;
}

export interface SubsetGroup {
  size: number;
  subsets: readonly string[];
  count: number;
}

export interface PowerSetResult {
  elements: readonly string[];
  cardinality: number;
  powerSetSize: number;
  formattedSet: string;
  formattedPowerSet: string;
  subsets: readonly string[];
  groups: readonly SubsetGroup[];
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
  verified: boolean;
}

export type PsFieldErrors = {
  form?: string;
  elements?: string;
};

export function createDefaultInput(): PowerSetInput {
  return { elements: '' };
}

export function createBlankInput(): PowerSetInput {
  return { elements: '' };
}
