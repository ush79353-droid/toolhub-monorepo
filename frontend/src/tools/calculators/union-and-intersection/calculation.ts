/**
 * Set union / intersection / difference / complement — pure engine.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  OPERATION_LABELS,
  type SetOperation,
  type UnionIntersectionResult,
  type VennRegions,
} from './types';

export { DISCLAIMER, MODEL_NOTE, OPERATION_LABELS };

/** Normalize element: trim; if numeric, canonical number string. */
export function normalizeElement(raw: string): string {
  const t = raw.trim();
  if (!t) return '';
  const n = Number(t.replace(/,/g, ''));
  if (t !== '' && Number.isFinite(n) && /^-?\d*\.?\d+(e[+-]?\d+)?$/i.test(t.replace(/,/g, ''))) {
    // Canonical: integers without .0; else trim trailing zeros
    if (Number.isInteger(n) || Math.abs(n - Math.round(n)) < 1e-12) {
      return String(Math.round(n));
    }
    return String(n);
  }
  return t;
}

export function parseSet(raw: string): {
  elements: string[];
  duplicatesRemoved: number;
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
    return { elements: [], duplicatesRemoved: 0 };
  }
  if (t.startsWith('{') && t.endsWith('}')) {
    t = t.slice(1, -1).trim();
  }
  if (!t) return { elements: [], duplicatesRemoved: 0 };

  const parts = t.split(',').map((p) => normalizeElement(p));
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
  return { elements, duplicatesRemoved };
}

export function formatSet(elements: readonly string[]): string {
  if (elements.length === 0) return '∅';
  return `{${elements.join(', ')}}`;
}

export function setUnion(...sets: readonly (readonly string[])[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const s of sets) {
    for (const el of s) {
      if (!seen.has(el)) {
        seen.add(el);
        out.push(el);
      }
    }
  }
  return out;
}

export function setIntersection(
  ...sets: readonly (readonly string[])[]
): string[] {
  if (sets.length === 0) return [];
  if (sets.length === 1) return [...sets[0]!];
  const first = sets[0]!;
  return first.filter((el) => sets.every((s) => s.includes(el)));
}

export function setDifference(
  a: readonly string[],
  b: readonly string[],
): string[] {
  const bSet = new Set(b);
  return a.filter((el) => !bSet.has(el));
}

export function setSymmetricDifference(
  a: readonly string[],
  b: readonly string[],
): string[] {
  return setUnion(setDifference(a, b), setDifference(b, a));
}

export function setComplement(
  u: readonly string[],
  a: readonly string[],
): { result: string[]; missing: string[] } {
  const uSet = new Set(u);
  const missing = a.filter((el) => !uSet.has(el));
  const aSet = new Set(a);
  return {
    result: u.filter((el) => !aSet.has(el)),
    missing,
  };
}

export function isSubsetOf(
  a: readonly string[],
  u: readonly string[],
): { ok: boolean; missing: string[] } {
  const uSet = new Set(u);
  const missing = a.filter((el) => !uSet.has(el));
  return { ok: missing.length === 0, missing };
}

export function buildVennRegions(
  sets: readonly (readonly string[])[],
): VennRegions {
  const A = sets[0] ?? [];
  const B = sets[1] ?? [];
  const C = sets[2] ?? [];
  const setCount = Math.min(3, sets.filter((s) => s !== undefined).length);

  if (setCount < 3) {
    const ab = setIntersection(A, B);
    const onlyA = setDifference(A, B);
    const onlyB = setDifference(B, A);
    return {
      onlyA,
      onlyB,
      onlyC: [],
      ab,
      ac: [],
      bc: [],
      abc: [],
      setCount: Math.min(2, sets.length),
    };
  }

  const abc = setIntersection(A, B, C);
  const ab = setDifference(setIntersection(A, B), C);
  const ac = setDifference(setIntersection(A, C), B);
  const bc = setDifference(setIntersection(B, C), A);
  const onlyA = setDifference(setDifference(A, B), C);
  const onlyB = setDifference(setDifference(B, A), C);
  const onlyC = setDifference(setDifference(C, A), B);
  return { onlyA, onlyB, onlyC, ab, ac, bc, abc, setCount: 3 };
}

function operationSymbol(op: SetOperation): string {
  switch (op) {
    case 'union':
    case 'multi-union':
      return '∪';
    case 'intersection':
    case 'multi-intersection':
      return '∩';
    case 'difference':
      return '−';
    case 'reverse-difference':
      return '−';
    case 'symmetric':
      return '△';
    case 'complement':
      return 'ᶜ';
  }
}

export function buildUnionIntersectionResult(
  operation: SetOperation,
  parsedSets: readonly (readonly string[])[],
  universal: readonly string[] | null,
): UnionIntersectionResult | { error: string } {
  const A = parsedSets[0] ?? [];
  const B = parsedSets[1] ?? [];
  const formattedSets = parsedSets.map((s) => formatSet(s));
  const setCardinalities = parsedSets.map((s) => s.length);
  const intersectionAB = setIntersection(A, B);
  const unionAB = setUnion(A, B);
  const venn = buildVennRegions(parsedSets);

  let resultElements: string[] = [];
  let inclusionCheck: string | null = null;
  let expression = '';

  switch (operation) {
    case 'union':
      resultElements = setUnion(A, B);
      expression = `A ∪ B = ${formatSet(resultElements)}`;
      break;
    case 'intersection':
      resultElements = setIntersection(A, B);
      expression = `A ∩ B = ${formatSet(resultElements)}`;
      break;
    case 'difference':
      resultElements = setDifference(A, B);
      expression = `A − B = ${formatSet(resultElements)}`;
      break;
    case 'reverse-difference':
      resultElements = setDifference(B, A);
      expression = `B − A = ${formatSet(resultElements)}`;
      break;
    case 'symmetric':
      resultElements = setSymmetricDifference(A, B);
      expression = `A △ B = ${formatSet(resultElements)}`;
      break;
    case 'complement': {
      if (!universal) {
        return { error: 'Enter a universal set U for complement calculations.' };
      }
      const check = isSubsetOf(A, universal);
      if (!check.ok) {
        return {
          error: `A is not a subset of U. Missing from U: ${check.missing.join(', ')}.`,
        };
      }
      const { result } = setComplement(universal, A);
      resultElements = result;
      expression = `Aᶜ = U − A = ${formatSet(resultElements)}`;
      inclusionCheck = `U = ${formatSet(universal)}, |U| = ${universal.length}`;
      break;
    }
    case 'multi-union':
      resultElements = setUnion(...parsedSets);
      expression = `${parsedSets.map((_, i) => String.fromCharCode(65 + i)).join(' ∪ ')} = ${formatSet(resultElements)}`;
      break;
    case 'multi-intersection':
      resultElements = setIntersection(...parsedSets);
      expression = `${parsedSets.map((_, i) => String.fromCharCode(65 + i)).join(' ∩ ')} = ${formatSet(resultElements)}`;
      break;
  }

  const formattedResult = formatSet(resultElements);
  const steps = buildSteps(
    operation,
    formattedSets,
    resultElements,
    intersectionAB,
    unionAB,
    universal,
  );

  let inclusionNote = inclusionCheck;
  if (operation === 'union' || operation === 'intersection') {
    const predicted =
      A.length + B.length - intersectionAB.length;
    inclusionNote = `|A ∪ B| = |A| + |B| − |A ∩ B| = ${A.length} + ${B.length} − ${intersectionAB.length} = ${predicted}`;
  }

  return {
    operation,
    operationLabel: OPERATION_LABELS[operation],
    operationSymbol: operationSymbol(operation),
    formattedSets,
    setCardinalities,
    resultElements,
    formattedResult,
    resultCardinality: resultElements.length,
    intersectionAB,
    unionAB,
    inclusionCheck: inclusionNote,
    venn,
    primaryResult: expression,
    steps,
    secondaryLines: [
      ...formattedSets.map((s, i) => `${String.fromCharCode(65 + i)} = ${s}`),
      expression,
      `|result| = ${resultElements.length}`,
    ],
    explanation: expression,
  };
}

function buildSteps(
  operation: SetOperation,
  formattedSets: readonly string[],
  result: readonly string[],
  intersectionAB: readonly string[],
  unionAB: readonly string[],
  universal: readonly string[] | null,
): string[] {
  const steps = [
    `Step 1 — Sets: ${formattedSets.map((s, i) => `${String.fromCharCode(65 + i)} = ${s}`).join(' · ')}`,
  ];
  switch (operation) {
    case 'union':
      steps.push('Step 2 — Union: elements in A or B (or both)');
      steps.push(`Step 3 — Combine and remove duplicates → ${formatSet(unionAB)}`);
      break;
    case 'intersection':
      steps.push('Step 2 — Intersection: elements in both A and B');
      steps.push(`Step 3 — Common elements → ${formatSet(intersectionAB)}`);
      break;
    case 'difference':
      steps.push('Step 2 — A − B: elements in A but not in B');
      break;
    case 'reverse-difference':
      steps.push('Step 2 — B − A: elements in B but not in A');
      break;
    case 'symmetric':
      steps.push('Step 2 — A △ B = (A − B) ∪ (B − A)');
      break;
    case 'complement':
      steps.push(
        `Step 2 — Universal set U = ${universal ? formatSet(universal) : '∅'}`,
      );
      steps.push('Step 3 — Aᶜ = U − A');
      break;
    case 'multi-union':
      steps.push('Step 2 — Take every distinct element from any set');
      break;
    case 'multi-intersection':
      steps.push('Step 2 — Keep only elements present in every set');
      break;
  }
  steps.push(`Step ${steps.length + 1} — Final answer: ${formatSet(result)}`);
  return steps;
}

export function formatResultSummary(
  result: UnionIntersectionResult,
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
