/**
 * Subset / proper-subset / count / membership — pure set helpers.
 */

import {
  DISCLAIMER,
  MAX_COUNT_ELEMENTS,
  MAX_LIST_ELEMENTS,
  MODEL_NOTE,
  type SubsetGroup,
  type SubsetMode,
  type SubsetResult,
} from './types';

export {
  DISCLAIMER,
  MODEL_NOTE,
  MAX_LIST_ELEMENTS,
  MAX_COUNT_ELEMENTS,
};

/** Strip outer braces; split on commas; trim; drop empties; dedupe. */
export function parseSet(raw: string): {
  elements: string[];
  duplicatesRemoved: number;
  isExplicitEmpty: boolean;
} {
  let t = raw.trim();
  const lower = t.toLowerCase();
  if (
    t === '{}' ||
    t === '∅' ||
    lower === 'emptyset' ||
    lower === 'empty' ||
    lower === 'ø'
  ) {
    return { elements: [], duplicatesRemoved: 0, isExplicitEmpty: true };
  }
  if (t.startsWith('{') && t.endsWith('}')) {
    t = t.slice(1, -1).trim();
  }
  if (!t) {
    return { elements: [], duplicatesRemoved: 0, isExplicitEmpty: true };
  }

  const parts = t.split(',').map((p) => p.trim());
  const nonempty = parts.filter((p) => p.length > 0);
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
  return {
    elements,
    duplicatesRemoved,
    isExplicitEmpty: elements.length === 0,
  };
}

export function formatSet(elements: readonly string[]): string {
  if (elements.length === 0) return '∅';
  return `{${elements.join(', ')}}`;
}

export function formatSubset(elements: readonly string[]): string {
  return formatSet(elements);
}

export function calculateNumberOfSubsets(n: number): number {
  if (n < 0) return 0;
  return 2 ** n;
}

export function calculateNumberOfProperSubsets(n: number): number {
  if (n <= 0) return 0;
  return 2 ** n - 1;
}

export function generatePowerSet(elements: readonly string[]): string[][] {
  const n = elements.length;
  const total = 2 ** n;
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

export function generateProperSubsets(
  elements: readonly string[],
): string[][] {
  const all = generatePowerSet(elements);
  if (elements.length === 0) return [];
  return all.slice(0, all.length - 1);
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
  return [...map.keys()]
    .sort((a, b) => a - b)
    .map((size) => ({
      size,
      subsets: map.get(size)!,
      count: map.get(size)!.length,
    }));
}

export function isSubsetOf(
  b: readonly string[],
  a: readonly string[],
): { ok: boolean; missing: string[] } {
  const aSet = new Set(a);
  const missing: string[] = [];
  for (const el of b) {
    if (!aSet.has(el)) missing.push(el);
  }
  return { ok: missing.length === 0, missing };
}

export function setsEqual(
  a: readonly string[],
  b: readonly string[],
): boolean {
  if (a.length !== b.length) return false;
  const aSet = new Set(a);
  for (const el of b) {
    if (!aSet.has(el)) return false;
  }
  return true;
}

export function isProperSubsetOf(
  b: readonly string[],
  a: readonly string[],
): { ok: boolean; missing: string[]; equal: boolean } {
  const { ok, missing } = isSubsetOf(b, a);
  const equal = setsEqual(a, b);
  return { ok: ok && !equal, missing, equal };
}

export function buildSubsetResult(
  mode: SubsetMode,
  elementsA: readonly string[],
  elementsB: readonly string[] | null,
): SubsetResult {
  const n = elementsA.length;
  const subsetCount = calculateNumberOfSubsets(n);
  const properCount = calculateNumberOfProperSubsets(n);
  const formattedA = formatSet(elementsA);
  const formattedB = elementsB ? formatSet(elementsB) : null;

  let subsets: string[] = [];
  let groups: SubsetGroup[] = [];
  let listed = false;
  let listSkippedReason: string | null = null;
  let isSubset: boolean | null = null;
  let isProperSubset: boolean | null = null;
  let missingFromA: string[] = [];
  let primaryResult = '';
  let explanation = '';
  const steps: string[] = [];
  const secondaryLines: string[] = [`A = ${formattedA}`, `n = |A| = ${n}`];

  if (mode === 'all' || mode === 'proper') {
    if (n > MAX_LIST_ELEMENTS) {
      listSkippedReason = `Listing is limited to ${MAX_LIST_ELEMENTS} elements (2^${MAX_LIST_ELEMENTS} subsets). Use a count mode for larger sets.`;
      primaryResult =
        mode === 'all'
          ? `|𝒫(A)| = 2^${n} = ${subsetCount}`
          : `Proper subsets: 2^${n} − 1 = ${properCount}`;
      steps.push(
        `Step 1 — A = ${formattedA}`,
        `Step 2 — n = ${n}`,
        mode === 'all'
          ? `Step 3 — N = 2ⁿ = 2^${n} = ${subsetCount}`
          : `Step 3 — N = 2ⁿ − 1 = 2^${n} − 1 = ${properCount}`,
        `Step 4 — ${listSkippedReason}`,
      );
      explanation = primaryResult;
    } else {
      const raw =
        mode === 'all'
          ? generatePowerSet(elementsA)
          : generateProperSubsets(elementsA);
      subsets = raw.map(formatSubset);
      groups = groupSubsetsBySize(raw);
      listed = true;
      primaryResult =
        mode === 'all'
          ? `${subsetCount} subsets`
          : `${properCount} proper subsets`;
      steps.push(
        `Step 1 — Identify A = ${formattedA}`,
        `Step 2 — Count distinct elements: n = ${n}`,
        mode === 'all'
          ? `Step 3 — Apply N = 2ⁿ → 2^${n} = ${subsetCount}`
          : `Step 3 — Apply N = 2ⁿ − 1 → 2^${n} − 1 = ${properCount}`,
        mode === 'proper'
          ? 'Step 4 — Exclude A itself (proper subsets are strict)'
          : 'Step 4 — Include ∅ and A in the power set',
        `Step 5 — Generate ${subsets.length} subset(s)`,
        `Step 6 — Result: ${subsets.join(', ') || '∅'}`,
      );
      secondaryLines.push(
        mode === 'all'
          ? `𝒫(A) = {${subsets.join(', ')}}`
          : `Proper subsets = {${subsets.join(', ')}}`,
      );
      explanation = `${formattedA} has ${primaryResult}`;
    }
  } else if (mode === 'count' || mode === 'count-proper') {
    const N = mode === 'count' ? subsetCount : properCount;
    primaryResult = String(N);
    steps.push(
      `Step 1 — A = ${formattedA}`,
      `Step 2 — n = ${n}`,
      mode === 'count'
        ? `Step 3 — Formula N = 2ⁿ`
        : `Step 3 — Formula N = 2ⁿ − 1`,
      mode === 'count'
        ? `Step 4 — Substitute: 2^${n}`
        : `Step 4 — Substitute: 2^${n} − 1`,
      `Step 5 — Final answer: ${N}`,
    );
    if (mode === 'count-proper') {
      steps.push('Step 6 — The original set A is excluded; ∅ is included when n > 0');
    }
    explanation =
      mode === 'count'
        ? `|𝒫(A)| = 2^${n} = ${N}`
        : `Proper subset count = 2^${n} − 1 = ${N}`;
    secondaryLines.push(explanation);
  } else if (mode === 'check-subset' || mode === 'check-proper') {
    const b = elementsB ?? [];
    const fb = formatSet(b);
    secondaryLines.push(`B = ${fb}`);
    if (mode === 'check-subset') {
      const { ok, missing } = isSubsetOf(b, elementsA);
      isSubset = ok;
      missingFromA = missing;
      primaryResult = ok
        ? 'B is a subset of A'
        : 'B is not a subset of A';
      steps.push(
        `Step 1 — A = ${formattedA}`,
        `Step 2 — B = ${fb}`,
        'Step 3 — Check every element of B for membership in A',
        ok
          ? 'Step 4 — All elements of B belong to A → B ⊆ A'
          : `Step 4 — Missing from A: ${missing.join(', ')} → B ⊈ A`,
        b.length === 0
          ? 'Step 5 — Note: ∅ ⊆ A for every set A'
          : setsEqual(elementsA, b)
            ? 'Step 5 — Note: A ⊆ A (every set is a subset of itself)'
            : 'Step 5 — Relationship decided by membership',
      );
      explanation = ok
        ? `${fb} ⊆ ${formattedA}`
        : `${fb} ⊈ ${formattedA} (missing ${missing.join(', ')})`;
    } else {
      const { ok, missing, equal } = isProperSubsetOf(b, elementsA);
      isProperSubset = ok;
      isSubset = missing.length === 0;
      missingFromA = missing;
      primaryResult = ok
        ? 'B is a proper subset of A'
        : equal
          ? 'B equals A — not a proper subset'
          : 'B is not a proper subset of A';
      steps.push(
        `Step 1 — A = ${formattedA}`,
        `Step 2 — B = ${fb}`,
        'Step 3 — Require B ⊆ A and B ≠ A',
        missing.length
          ? `Step 4 — Missing from A: ${missing.join(', ')}`
          : equal
            ? 'Step 4 — B = A, so B ⊂ A fails'
            : 'Step 4 — B ⊆ A and B ≠ A → B ⊂ A',
      );
      explanation = ok
        ? `${fb} ⊂ ${formattedA}`
        : equal
          ? `${fb} = ${formattedA} (not proper)`
          : `${fb} ⊄ ${formattedA}`;
    }
  }

  return {
    mode,
    formattedA,
    formattedB,
    elementsA,
    elementsB,
    n,
    subsetCount,
    properCount,
    subsets,
    groups,
    listed,
    listSkippedReason,
    isSubset,
    isProperSubset,
    missingFromA,
    primaryResult,
    steps,
    secondaryLines,
    explanation,
  };
}

export function formatResultSummary(
  result: SubsetResult,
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
