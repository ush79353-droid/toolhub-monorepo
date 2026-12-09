/**
 * Cross multiplication — pure proportion engine.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type CompareOutcome,
  type XmMode,
  type XmResult,
  type XmUnknown,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

const MAX_ABS = 1e15;
const EPS = 1e-9;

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
  return v
    .toFixed(10)
    .replace(/(\.\d*?[1-9])0+$/, '$1')
    .replace(/\.0+$/, '');
}

export function nearlyEqual(a: number, b: number): boolean {
  const scale = Math.max(1, Math.abs(a), Math.abs(b));
  return Math.abs(a - b) <= EPS * scale;
}

/** Normalize sign so denominator is positive for comparison. */
export function normalizeSign(
  num: number,
  den: number,
): { num: number; den: number } {
  if (den < 0) return { num: -num, den: -den };
  return { num, den };
}

export function solveForA(b: number, c: number, d: number): number | null {
  if (d === 0) return null;
  return (b * c) / d;
}

export function solveForB(a: number, c: number, d: number): number | null {
  if (c === 0) return null;
  return (a * d) / c;
}

export function solveForC(a: number, b: number, d: number): number | null {
  if (b === 0) return null;
  return (a * d) / b;
}

export function solveForD(a: number, b: number, c: number): number | null {
  if (a === 0) return null;
  return (b * c) / a;
}

export function crossProducts(
  a: number,
  b: number,
  c: number,
  d: number,
): { ad: number; bc: number } {
  return { ad: a * d, bc: b * c };
}

export function compareFractions(
  a: number,
  b: number,
  c: number,
  d: number,
): CompareOutcome {
  const left = normalizeSign(a, b);
  const right = normalizeSign(c, d);
  const ad = left.num * right.den;
  const bc = left.den * right.num;
  if (nearlyEqual(ad, bc)) return 'equal';
  return ad > bc ? 'firstGreater' : 'secondGreater';
}

function unknownForMode(mode: XmMode): XmUnknown | null {
  switch (mode) {
    case 'solveA':
      return 'A';
    case 'solveB':
      return 'B';
    case 'solveC':
      return 'C';
    case 'solveD':
      return 'D';
    default:
      return null;
  }
}

export function buildSolveResult(
  mode: XmMode,
  unknown: XmUnknown,
  known: { a?: number; b?: number; c?: number; d?: number },
): XmResult | null {
  let a = known.a;
  let b = known.b;
  let c = known.c;
  let d = known.d;
  let solved: number | null = null;

  if (unknown === 'A' && b != null && c != null && d != null) {
    solved = solveForA(b, c, d);
    if (solved == null) return null;
    a = solved;
  } else if (unknown === 'B' && a != null && c != null && d != null) {
    solved = solveForB(a, c, d);
    if (solved == null) return null;
    b = solved;
  } else if (unknown === 'C' && a != null && b != null && d != null) {
    solved = solveForC(a, b, d);
    if (solved == null) return null;
    c = solved;
  } else if (unknown === 'D' && a != null && b != null && c != null) {
    solved = solveForD(a, b, c);
    if (solved == null) return null;
    d = solved;
  } else {
    return null;
  }

  if (a == null || b == null || c == null || d == null || solved == null) {
    return null;
  }
  if (b === 0 || d === 0) return null;

  const { ad, bc } = crossProducts(a, b, c, d);
  const fa = formatNum(a);
  const fb = formatNum(b);
  const fc = formatNum(c);
  const fd = formatNum(d);
  const fs = formatNum(solved);
  const fad = formatNum(ad);
  const fbc = formatNum(bc);
  const verified = nearlyEqual(ad, bc);

  const steps: string[] = [
    `Step 1 — Write the proportion: ${fa}/${fb} = ${fc}/${fd}`.replace(
      `${unknown === 'A' ? fa : 'X'}/${unknown === 'B' ? fb : 'Y'}`,
      `${unknown === 'A' ? 'x' : fa}/${unknown === 'B' ? 'x' : fb}`,
    ),
  ];

  // Clearer mode-specific steps
  const before = {
    A: unknown === 'A' ? 'x' : fa,
    B: unknown === 'B' ? 'x' : fb,
    C: unknown === 'C' ? 'x' : fc,
    D: unknown === 'D' ? 'x' : fd,
  };
  const stepsClean = [
    `Step 1 — Write the proportion: ${before.A}/${before.B} = ${before.C}/${before.D}`,
    `Step 2 — Cross multiply: ${before.A} × ${before.D} = ${before.B} × ${before.C}`,
  ];

  if (unknown === 'A') {
    stepsClean.push(`Step 3 — ${formatNum(b)} × ${formatNum(c)} = ${formatNum(d)} · x`);
    stepsClean.push(
      `Step 4 — x = (${formatNum(b)} × ${formatNum(c)}) / ${formatNum(d)} = ${fs}`,
    );
  } else if (unknown === 'B') {
    stepsClean.push(`Step 3 — ${formatNum(a)} × ${formatNum(d)} = x · ${formatNum(c)}`);
    stepsClean.push(
      `Step 4 — x = (${formatNum(a)} × ${formatNum(d)}) / ${formatNum(c)} = ${fs}`,
    );
  } else if (unknown === 'C') {
    stepsClean.push(`Step 3 — ${formatNum(a)} × ${formatNum(d)} = ${formatNum(b)} · x`);
    stepsClean.push(
      `Step 4 — x = (${formatNum(a)} × ${formatNum(d)}) / ${formatNum(b)} = ${fs}`,
    );
  } else {
    stepsClean.push(`Step 3 — ${formatNum(a)} · x = ${formatNum(b)} × ${formatNum(c)}`);
    stepsClean.push(
      `Step 4 — x = (${formatNum(b)} × ${formatNum(c)}) / ${formatNum(a)} = ${fs}`,
    );
  }
  stepsClean.push(
    `Step 5 — Verify: ${fa}×${fd}=${fad}, ${fb}×${fc}=${fbc}${verified ? ' ✓' : ''}`,
  );

  void steps;

  return {
    mode,
    unknown,
    a,
    b,
    c,
    d,
    formattedA: fa,
    formattedB: fb,
    formattedC: fc,
    formattedD: fd,
    crossAD: ad,
    crossBC: bc,
    formattedCrossAD: fad,
    formattedCrossBC: fbc,
    solvedValue: solved,
    formattedSolved: fs,
    compareOutcome: null,
    equivalent: verified,
    verified,
    proportionLabel: `${fa}/${fb} = ${fc}/${fd}`,
    primaryResult: `${unknown} = ${fs}`,
    steps: stepsClean,
    secondaryLines: [
      `Proportion: ${fa}/${fb} = ${fc}/${fd}`,
      `Cross products: ${fad} and ${fbc}`,
      verified ? 'Verified successfully' : 'Verification mismatch',
    ],
    explanation: verified
      ? `Solved ${unknown} by cross multiplication and verified the proportion.`
      : `Solved ${unknown}; verification did not match within tolerance.`,
  };
}

export function buildCompareOrEquivalent(
  mode: 'compare' | 'equivalent',
  a: number,
  b: number,
  c: number,
  d: number,
): XmResult {
  const left = normalizeSign(a, b);
  const right = normalizeSign(c, d);
  const ad = left.num * right.den;
  const bc = left.den * right.num;
  const outcome = compareFractions(a, b, c, d);
  const equivalent = outcome === 'equal';
  const fa = formatNum(a);
  const fb = formatNum(b);
  const fc = formatNum(c);
  const fd = formatNum(d);
  const fad = formatNum(ad);
  const fbc = formatNum(bc);

  let primary: string;
  if (mode === 'equivalent') {
    primary = equivalent
      ? 'Fractions are equivalent'
      : 'Fractions are not equivalent';
  } else if (outcome === 'equal') {
    primary = `${fa}/${fb} = ${fc}/${fd}`;
  } else if (outcome === 'firstGreater') {
    primary = `${fa}/${fb} > ${fc}/${fd}`;
  } else {
    primary = `${fa}/${fb} < ${fc}/${fd}`;
  }

  const steps = [
    `Step 1 — Fractions: ${fa}/${fb} and ${fc}/${fd}`,
    `Step 2 — Normalize signs (positive denominators)`,
    `Step 3 — Cross products: ${formatNum(left.num)}×${formatNum(right.den)}=${fad}, ${formatNum(left.den)}×${formatNum(right.num)}=${fbc}`,
    `Step 4 — Compare: ${primary}`,
  ];

  return {
    mode,
    unknown: null,
    a,
    b,
    c,
    d,
    formattedA: fa,
    formattedB: fb,
    formattedC: fc,
    formattedD: fd,
    crossAD: ad,
    crossBC: bc,
    formattedCrossAD: fad,
    formattedCrossBC: fbc,
    solvedValue: null,
    formattedSolved: null,
    compareOutcome: outcome,
    equivalent,
    verified: equivalent,
    proportionLabel: `${fa}/${fb} ? ${fc}/${fd}`,
    primaryResult: primary,
    steps,
    secondaryLines: [
      `A×D = ${fad}`,
      `B×C = ${fbc}`,
      equivalent ? 'Cross products equal' : 'Cross products differ',
    ],
    explanation:
      mode === 'equivalent'
        ? equivalent
          ? 'A×D = B×C, so the fractions are equivalent.'
          : 'A×D ≠ B×C, so the fractions are not equivalent.'
        : 'Fraction comparison uses normalized cross products.',
  };
}

export { unknownForMode };

export function formatResultSummary(
  result: XmResult,
  pageUrl: string,
): string {
  return [
    result.proportionLabel,
    result.primaryResult,
    ...result.secondaryLines,
    ...result.steps,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
