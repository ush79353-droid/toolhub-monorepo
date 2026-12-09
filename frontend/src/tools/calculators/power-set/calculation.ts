/**
 * Power set generation — parse, normalize, bitmask subsets (no React / I/O).
 */

import {
  DISCLAIMER,
  MAX_ELEMENTS,
  MODEL_NOTE,
  type PowerSetResult,
  type SubsetGroup,
} from './types';

export { DISCLAIMER, MODEL_NOTE, MAX_ELEMENTS };

/** Split on commas; trim; drop empties; dedupe preserving first-seen order. */
export function parseSet(raw: string): {
  elements: string[];
  duplicatesRemoved: number;
  error: string | null;
} {
  const parts = raw.split(',').map((p) => p.trim());
  const nonempty = parts.filter((p) => p.length > 0);
  if (nonempty.length === 0 && raw.trim().length > 0) {
    return {
      elements: [],
      duplicatesRemoved: 0,
      error: 'Enter at least one element, or leave blank for the empty set.',
    };
  }

  const seen = new Set<string>();
  const elements: string[] = [];
  let duplicatesRemoved = 0;
  for (const p of nonempty) {
    if (seen.has(p)) {
      duplicatesRemoved += 1;
      continue;
    }
    seen.add(p);
    elements.push(p);
  }

  if (elements.length > MAX_ELEMENTS) {
    return {
      elements,
      duplicatesRemoved,
      error: `Please enter no more than ${MAX_ELEMENTS} unique elements to generate the power set.`,
    };
  }

  return { elements, duplicatesRemoved, error: null };
}

export function formatElement(el: string): string {
  return el;
}

export function formatSet(elements: readonly string[]): string {
  if (elements.length === 0) return '∅';
  return `{${elements.map(formatElement).join(', ')}}`;
}

export function formatSubset(elements: readonly string[]): string {
  if (elements.length === 0) return '∅';
  return `{${elements.map(formatElement).join(', ')}}`;
}

export function calculateCardinality(n: number): number {
  return n;
}

export function calculatePowerSetSize(n: number): number {
  if (n < 0 || n > MAX_ELEMENTS) return 0;
  return 2 ** n;
}

/** Bitmask enumeration: bit i includes elements[i]. Order by mask value. */
export function generatePowerSet(
  elements: readonly string[],
): string[][] {
  const n = elements.length;
  const total = calculatePowerSetSize(n);
  const out: string[][] = [];
  for (let mask = 0; mask < total; mask++) {
    const subset: string[] = [];
    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) subset.push(elements[i]!);
    }
    out.push(subset);
  }
  return out;
}

export function groupSubsetsBySize(
  subsets: readonly (readonly string[])[],
): SubsetGroup[] {
  const map = new Map<number, string[]>();
  for (const s of subsets) {
    const key = s.length;
    const list = map.get(key) ?? [];
    list.push(formatSubset(s));
    map.set(key, list);
  }
  const sizes = [...map.keys()].sort((a, b) => a - b);
  return sizes.map((size) => ({
    size,
    subsets: map.get(size)!,
    count: map.get(size)!.length,
  }));
}

export function binomial(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;
  let r = 1;
  for (let i = 1; i <= k; i++) {
    r = (r * (n - k + i)) / i;
  }
  return Math.round(r);
}

export function buildPowerSetResult(
  elements: readonly string[],
): PowerSetResult {
  const cardinality = calculateCardinality(elements.length);
  const powerSetSize = calculatePowerSetSize(cardinality);
  const rawSubsets = generatePowerSet(elements);
  const subsets = rawSubsets.map((s) => formatSubset(s));
  const groups = groupSubsetsBySize(rawSubsets);
  const formattedSet = formatSet(elements);
  const formattedPowerSet = `{${subsets.join(', ')}}`;
  const verified = subsets.length === powerSetSize;

  const steps = [
    `Step 1 — Identify the set: A = ${formattedSet}`,
    `Step 2 — Count unique elements: n = |A| = ${cardinality}`,
    `Step 3 — Apply |𝒫(A)| = 2ⁿ`,
    `Step 4 — Total subsets: 2^${cardinality} = ${powerSetSize}`,
    'Step 5 — Each element is either included or excluded → generate all combinations',
    `Step 6 — Power set: 𝒫(A) = ${formattedPowerSet}`,
    verified
      ? `Step 7 — Verify: generated ${subsets.length} subsets = 2^${cardinality}`
      : `Step 7 — Verification failed: got ${subsets.length}, expected ${powerSetSize}`,
  ];

  return {
    elements,
    cardinality,
    powerSetSize,
    formattedSet,
    formattedPowerSet,
    subsets,
    groups,
    primaryResult: `𝒫(A) has ${powerSetSize} subsets`,
    steps,
    secondaryLines: [
      `A = ${formattedSet}`,
      `|A| = ${cardinality}`,
      `|𝒫(A)| = 2^${cardinality} = ${powerSetSize}`,
      `𝒫(A) = ${formattedPowerSet}`,
    ],
    explanation: `A = ${formattedSet}; |𝒫(A)| = ${powerSetSize}`,
    verified,
  };
}

export function formatResultSummary(
  result: PowerSetResult,
  pageUrl: string,
): string {
  return [
    result.primaryResult,
    ...result.secondaryLines,
    ...result.steps,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
