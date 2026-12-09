/**
 * Compatible numbers — pure estimation engine (not exact equivalence).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  OP_SYMBOLS,
  type CompatibleOp,
  type CompatibleResult,
  type CompatibleSuggestion,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

const MAX_ABS = 1e15;

export function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  if (!/^-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(t)) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  if (Math.abs(n) > MAX_ABS) return null;
  return n;
}

export function formatNum(n: number): string {
  if (!Number.isFinite(n)) return '';
  const v = Object.is(n, -0) ? 0 : n;
  if (Number.isInteger(v)) return String(v);
  const s = v.toFixed(10).replace(/(\.\d*?[1-9])0+$/, '$1').replace(/\.0+$/, '');
  return s;
}

function roundTo(n: number, step: number): number {
  if (step <= 0 || !Number.isFinite(step)) return n;
  return Math.round(n / step) * step;
}

function floorTo(n: number, step: number): number {
  return Math.floor(n / step) * step;
}

function ceilTo(n: number, step: number): number {
  return Math.ceil(n / step) * step;
}

/** Convenience steps by magnitude. */
export function stepSizesFor(n: number): number[] {
  const mag = Math.abs(n);
  if (mag === 0) return [1, 5, 10];
  if (mag < 20) return [1, 5, 10];
  if (mag < 100) return [5, 10, 25];
  if (mag < 500) return [10, 25, 50, 100];
  if (mag < 2000) return [10, 25, 50, 100, 200];
  return [50, 100, 250, 500, 1000];
}

export function convenientCandidates(n: number, limit = 8): number[] {
  const steps = stepSizesFor(n);
  const set = new Set<number>();
  set.add(n);
  for (const step of steps) {
    const r = roundTo(n, step);
    const f = floorTo(n, step);
    const c = ceilTo(n, step);
    for (const v of [r, f, c, r + step, r - step, f - step, c + step]) {
      if (Number.isFinite(v)) set.add(v);
    }
  }
  // Prefer values that look "nice"
  const ranked = [...set]
    .filter((v) => Number.isFinite(v) && Math.abs(v - n) <= Math.max(Math.abs(n) * 0.35, 50))
    .sort((x, y) => {
      const dx = Math.abs(x - n);
      const dy = Math.abs(y - n);
      if (dx !== dy) return dx - dy;
      return easeOf(y) - easeOf(x);
    });
  return ranked.slice(0, limit);
}

/** Higher = easier mental math. */
export function easeOf(n: number): number {
  const a = Math.abs(n);
  if (a === 0) return 40;
  if (a % 1000 === 0) return 100;
  if (a % 100 === 0) return 90;
  if (a % 50 === 0) return 80;
  if (a % 25 === 0) return 70;
  if (a % 10 === 0) return 60;
  if (a % 5 === 0) return 45;
  if (Number.isInteger(a)) return 20;
  return 5;
}

function applyOp(op: CompatibleOp, a: number, b: number): number | null {
  switch (op) {
    case 'addition':
      return a + b;
    case 'subtraction':
      return a - b;
    case 'multiplication':
      return a * b;
    case 'division':
      if (b === 0) return null;
      return a / b;
  }
}

function scoreSuggestion(
  op: CompatibleOp,
  a: number,
  b: number,
  aPrime: number,
  bPrime: number,
  exact: number,
): CompatibleSuggestion | null {
  if (op === 'division' && bPrime === 0) return null;
  const estimated = applyOp(op, aPrime, bPrime);
  if (estimated == null || !Number.isFinite(estimated)) return null;

  const absError = Math.abs(estimated - exact);
  const relError =
    exact !== 0 ? absError / Math.abs(exact) : absError === 0 ? 0 : null;
  const preservesExact = absError < 1e-9;
  const ease = easeOf(aPrime) + easeOf(bPrime);

  // Prefer clean mental results (integers for ÷ when possible)
  let resultEase = 0;
  if (Number.isInteger(estimated)) resultEase += 10;
  if (op === 'multiplication' && (aPrime % 10 === 0 || bPrime % 10 === 0)) {
    resultEase += 15;
  }
  if (op === 'division') {
    // Mental-math division: prefer integer quotients; keep a simple original divisor.
    if (Number.isInteger(estimated)) resultEase += 90;
    if (bPrime === b) resultEase += isSimpleDivisor(b) ? 120 : 40;
    if (easeOf(aPrime) >= 60) resultEase += 20;
    if (aPrime % 10 === 0) resultEase += 15;
    // Prefer the nearest nice multiple of the kept divisor
    if (bPrime === b && Number.isInteger(estimated)) {
      resultEase += Math.max(0, 40 - Math.abs(aPrime - a) * 0.5);
    }
  }

  // Distance penalty for drifting too far from originals
  const drift =
    Math.abs(aPrime - a) / Math.max(Math.abs(a), 1) +
    Math.abs(bPrime - b) / Math.max(Math.abs(b), 1);

  // Changing a simple divisor is costly (198÷9 should stay ÷9, not ÷10)
  const divisorChangePenalty =
    op === 'division' && isSimpleDivisor(b) && bPrime !== b ? 80 : 0;

  const errorWeight = op === 'division' ? 0.02 : 0.15;
  const easeScore =
    ease +
    resultEase -
    absError * errorWeight -
    drift * 40 -
    divisorChangePenalty;

  const sym = OP_SYMBOLS[op];
  return {
    aPrime,
    bPrime,
    estimated,
    absError,
    relError,
    easeScore,
    preservesExact,
    label: `${formatNum(aPrime)} ${sym} ${formatNum(bPrime)} = ${formatNum(estimated)}`,
  };
}

function isSimpleDivisor(b: number): boolean {
  return Number.isInteger(b) && Math.abs(b) > 0 && Math.abs(b) <= 20;
}

function divisionCandidates(a: number, b: number): [number, number][] {
  const pairs: [number, number][] = [];
  const bCands = convenientCandidates(b, 6);
  const divisors = [...new Set([b, ...bCands].filter((d) => d !== 0))];

  for (const d of divisors) {
    const absD = Math.abs(d);
    const k0 = Math.round(a / d);
    for (let dk = -5; dk <= 5; dk++) {
      const k = k0 + dk;
      if (k === 0 && a !== 0) continue;
      const dividend = d * k;
      if (
        Math.abs(dividend - a) <= Math.max(Math.abs(a) * 0.45, absD * 6) ||
        easeOf(dividend) >= 45
      ) {
        pairs.push([dividend, d]);
      }
    }
  }

  // Independent convenient pairs (secondary)
  for (const ap of convenientCandidates(a, 6)) {
    for (const bp of convenientCandidates(b, 5)) {
      if (bp !== 0) pairs.push([ap, bp]);
    }
  }
  return pairs;
}

function generateCandidates(
  op: CompatibleOp,
  a: number,
  b: number,
): [number, number][] {
  if (op === 'division') return divisionCandidates(a, b);

  const aC = convenientCandidates(a, 7);
  const bC = convenientCandidates(b, 7);
  const pairs: [number, number][] = [];
  for (const ap of aC) {
    for (const bp of bC) {
      pairs.push([ap, bp]);
    }
  }

  // Compensating pairs for +/− (common mental strategy)
  if (op === 'addition' || op === 'subtraction') {
    for (const step of stepSizesFor(a)) {
      const ap = roundTo(a, step);
      const delta = a - ap;
      // For addition: if a rounds up, try rounding b down by similar amount
      if (op === 'addition') {
        const bp = roundTo(b - delta, step) || roundTo(b, step);
        pairs.push([ap, bp]);
        pairs.push([ap, roundTo(b, step)]);
      } else {
        pairs.push([ap, roundTo(b, step)]);
        pairs.push([roundTo(a, step), roundTo(b, step)]);
      }
    }
  }

  // Multiplication: prefer 5/10-friendly factors
  if (op === 'multiplication') {
    for (const step of [5, 10, 20, 25, 50, 100]) {
      pairs.push([roundTo(a, step), roundTo(b, step)]);
      pairs.push([roundTo(a, step), roundTo(b, 10)]);
      pairs.push([roundTo(a, 10), roundTo(b, step)]);
    }
  }

  return pairs;
}

export function suggestCompatible(
  op: CompatibleOp,
  a: number,
  b: number,
): CompatibleSuggestion[] {
  const exact = applyOp(op, a, b);
  if (exact == null || !Number.isFinite(exact)) return [];

  const seen = new Set<string>();
  const suggestions: CompatibleSuggestion[] = [];

  for (const [ap, bp] of generateCandidates(op, a, b)) {
    // Skip identical-to-original unless it's already convenient
    const key = `${ap}|${bp}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const s = scoreSuggestion(op, a, b, ap, bp, exact);
    if (!s) continue;
    // Prefer actually changing at least one number into something nicer,
    // but allow keep-as-is if already easy and exact.
    if (ap === a && bp === b && easeOf(a) + easeOf(b) < 80) continue;
    suggestions.push(s);
  }

  // Combined score: ease dominates for mental math; error still matters
  suggestions.sort((x, y) => {
    const errScale = op === 'division' ? 40 : 120;
    const score = (s: CompatibleSuggestion) =>
      s.easeScore -
      (s.relError ?? (s.absError === 0 ? 0 : 1)) * errScale -
      s.absError * (op === 'division' ? 0.02 : 0.08);
    return score(y) - score(x);
  });

  return suggestions.slice(0, 5);
}

export function calculateExact(
  op: CompatibleOp,
  a: number,
  b: number,
): number | null {
  return applyOp(op, a, b);
}

export function buildCompatibleResult(
  op: CompatibleOp,
  a: number,
  b: number,
): CompatibleResult | null {
  const exact = calculateExact(op, a, b);
  if (exact == null || !Number.isFinite(exact)) return null;

  const alts = suggestCompatible(op, a, b);
  const best =
    alts[0] ??
    scoreSuggestion(op, a, b, a, b, exact);
  if (!best) return null;

  const sym = OP_SYMBOLS[op];
  const fa = formatNum(a);
  const fb = formatNum(b);
  const fap = formatNum(best.aPrime);
  const fbp = formatNum(best.bPrime);
  const fe = formatNum(exact);
  const fest = formatNum(best.estimated);
  const ferr = formatNum(best.absError);

  const steps = [
    `Step 1 — Original numbers: a = ${fa}, b = ${fb}`,
    `Step 2 — Select convenient nearby numbers: ${fa} ≈ ${fap}, ${fb} ≈ ${fbp}`,
    `Step 3 — Simplified calculation: ${fap} ${sym} ${fbp} = ${fest}`,
    `Step 4 — Exact result: ${fa} ${sym} ${fb} = ${fe}`,
    `Step 5 — Absolute difference: |${fest} − ${fe}| = ${ferr}`,
  ];

  return {
    operation: op,
    a,
    b,
    formattedA: fa,
    formattedB: fb,
    aPrime: best.aPrime,
    bPrime: best.bPrime,
    formattedAPrime: fap,
    formattedBPrime: fbp,
    exact,
    estimated: best.estimated,
    formattedExact: fe,
    formattedEstimated: fest,
    absError: best.absError,
    formattedAbsError: ferr,
    relError: best.relError,
    preservesExact: best.preservesExact,
    originalExpression: `${fa} ${sym} ${fb}`,
    compatibleExpression: `${fap} ${sym} ${fbp}`,
    primaryResult: `${fap} ${sym} ${fbp} = ${fest}`,
    steps,
    secondaryLines: [
      `Original: ${fa} ${sym} ${fb} = ${fe}`,
      `Compatible: ${fap} ${sym} ${fbp} = ${fest}`,
      `Estimated result: ${fest}`,
      `Exact result: ${fe}`,
      `Difference: ${ferr}`,
      best.preservesExact
        ? 'Estimate matches the exact result'
        : 'Estimate — not an exact equivalent',
    ],
    explanation: best.preservesExact
      ? 'These compatible numbers produce the same result as the original expression.'
      : 'Compatible numbers give a mental-math estimate; compare with the exact result.',
    alternatives: alts.slice(1),
  };
}

export function formatResultSummary(
  result: CompatibleResult,
  pageUrl: string,
): string {
  return [
    result.originalExpression,
    result.compatibleExpression,
    result.primaryResult,
    ...result.secondaryLines,
    ...result.steps,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
