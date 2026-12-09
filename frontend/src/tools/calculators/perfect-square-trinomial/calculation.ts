/**
 * Perfect square trinomial detection + factorization (no React / I/O).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type PerfectSquareStatus,
  type PerfectSquareTrinomialResult,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

const SNAP = 1e12;
const EPS = 1e-9;

export function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function snap(n: number): number {
  if (!Number.isFinite(n)) return n;
  const v = Math.round(n * SNAP) / SNAP;
  return Object.is(v, -0) ? 0 : v;
}

export function formatNum(n: number): string {
  const v = snap(n);
  if (Object.is(v, -0) || Math.abs(v) < EPS) return '0';
  const neg = v < 0;
  const abs = Math.abs(v);
  let body: string;
  if (Number.isInteger(abs) || Math.abs(abs - Math.round(abs)) < 1e-10) {
    body = String(Math.round(abs));
  } else {
    body = abs.toPrecision(12).replace(/\.?0+$/, '') || '0';
  }
  return neg ? `−${body}` : body;
}

function term(coeff: number, mono: string, first: boolean): string {
  if (Math.abs(coeff) < EPS) return '';
  const abs = Math.abs(coeff);
  const body =
    mono === ''
      ? formatNum(abs)
      : Math.abs(abs - 1) < EPS
        ? mono
        : `${formatNum(abs)}${mono}`;
  if (first) return coeff < 0 ? `−${body}` : body;
  return coeff < 0 ? ` − ${body}` : ` + ${body}`;
}

export function formatTrinomial(a: number, b: number, c: number): string {
  const t1 = term(a, 'x²', true);
  const t2 = term(b, 'x', !t1);
  const t3 = term(c, '', !(t1 || t2));
  return `${t1}${t2}${t3}` || '0';
}

export function calculateDiscriminant(a: number, b: number, c: number): number {
  return snap(b * b - 4 * a * c);
}

/** Prefer exact integer roots when within tolerance. */
export function niceSqrt(n: number): number {
  if (n < 0) return Number.NaN;
  const s = Math.sqrt(n);
  const r = Math.round(s);
  if (Math.abs(s - r) < 1e-10 && Math.abs(r * r - n) < 1e-8) return r;
  return snap(s);
}

export function formatSqrtDisplay(n: number): string {
  const s = niceSqrt(n);
  if (!Number.isFinite(s)) return `√(${formatNum(n)})`;
  const r = Math.round(s);
  if (Math.abs(s - r) < EPS && Math.abs(r * r - n) < 1e-8) {
    return formatNum(r);
  }
  return `√${formatNum(n)}`;
}

/**
 * Format (p x + q)² with p ≥ 0.
 * q may be negative (minus sign absorbed into ±).
 */
export function formatBinomialSquare(p: number, q: number): string {
  const pp = snap(p);
  const qq = snap(q);
  let left: string;
  if (Math.abs(pp) < EPS) {
    left = '0';
  } else if (Math.abs(pp - 1) < EPS) {
    left = 'x';
  } else {
    left = `${formatNum(pp)}x`;
  }

  if (Math.abs(qq) < EPS) {
    return `(${left})²`;
  }

  const absQ = formatNum(Math.abs(qq));
  const sign = qq < 0 ? '−' : '+';
  return `(${left} ${sign} ${absQ})²`;
}

export function analyzePerfectSquare(
  a: number,
  b: number,
  c: number,
): PerfectSquareTrinomialResult {
  const aa = snap(a);
  const bb = snap(b);
  const cc = snap(c);
  const polynomial = formatTrinomial(aa, bb, cc);
  const discriminant = calculateDiscriminant(aa, bb, cc);

  if (Math.abs(aa) < EPS) {
    return buildResult({
      a: aa,
      b: bb,
      c: cc,
      polynomial,
      discriminant,
      status: 'not-quadratic',
      isPerfect: false,
      sqrtA: null,
      sqrtC: null,
      expectedMiddle: null,
      middleSign: null,
      factored: null,
      primaryResult: 'Not a quadratic trinomial',
      explanation:
        'The expression is not a quadratic trinomial because the x² coefficient is zero.',
      steps: [
        `Step 1 — Coefficients: a = ${formatNum(aa)}, b = ${formatNum(bb)}, c = ${formatNum(cc)}`,
        `Step 2 — Expression: ${polynomial}`,
        'Step 3 — a = 0, so there is no x² term. This is not a quadratic trinomial.',
        'Step 4 — Conclusion: not a perfect square trinomial.',
      ],
    });
  }

  if (aa < 0) {
    return buildResult({
      a: aa,
      b: bb,
      c: cc,
      polynomial,
      discriminant,
      status: 'negative-leading',
      isPerfect: false,
      sqrtA: null,
      sqrtC: cc >= 0 ? niceSqrt(cc) : null,
      expectedMiddle: null,
      middleSign: null,
      factored: null,
      primaryResult: 'Not a real squared binomial',
      explanation:
        'A negative leading coefficient cannot be written as the square of a real linear binomial.',
      steps: [
        `Step 1 — Coefficients: a = ${formatNum(aa)}, b = ${formatNum(bb)}, c = ${formatNum(cc)}`,
        `Step 2 — Discriminant: D = b² − 4ac = ${formatNum(discriminant)}`,
        `Step 3 — a = ${formatNum(aa)} < 0, so √a is not real.`,
        'Step 4 — Conclusion: not a perfect square of a real linear binomial.',
      ],
    });
  }

  const sqrtA = niceSqrt(aa);
  const sqrtC = cc >= 0 ? niceSqrt(cc) : Number.NaN;
  const expectedAbs =
    cc >= 0 && Number.isFinite(sqrtA) && Number.isFinite(sqrtC)
      ? snap(2 * sqrtA * sqrtC)
      : aa > 0
        ? snap(2 * Math.sqrt(aa) * Math.sqrt(Math.max(cc, 0)))
        : null;

  const dIsZero = Math.abs(discriminant) <= EPS;

  if (!dIsZero) {
    const expectedPlus =
      expectedAbs != null && Number.isFinite(expectedAbs) ? expectedAbs : null;
    const expectedMinus =
      expectedPlus != null ? snap(-expectedPlus) : null;
    return buildResult({
      a: aa,
      b: bb,
      c: cc,
      polynomial,
      discriminant,
      status: 'not-perfect',
      isPerfect: false,
      sqrtA: Number.isFinite(sqrtA) ? sqrtA : null,
      sqrtC: Number.isFinite(sqrtC) ? sqrtC : null,
      expectedMiddle: expectedPlus,
      middleSign: null,
      factored: null,
      primaryResult: 'This trinomial is not a perfect square',
      explanation: `D = ${formatNum(discriminant)} ≠ 0, so ${polynomial} is not a perfect square trinomial.`,
      steps: [
        `Step 1 — Identify: a = ${formatNum(aa)}, b = ${formatNum(bb)}, c = ${formatNum(cc)}; ${polynomial}`,
        `Step 2 — Discriminant: D = (${formatNum(bb)})² − 4(${formatNum(aa)})(${formatNum(cc)}) = ${formatNum(discriminant)}`,
        'Step 3 — Perfect-square condition requires D = 0 and a > 0.',
        `Step 4 — D ≠ 0, so the condition fails.`,
        expectedPlus != null
          ? `Step 5 — Expected middle for ±2√(ac): ${formatNum(expectedPlus)} or ${formatNum(expectedMinus!)}; actual b = ${formatNum(bb)}.`
          : `Step 5 — Actual middle coefficient b = ${formatNum(bb)}.`,
        'Step 6 — Conclusion: not a perfect square trinomial.',
      ],
    });
  }

  // a > 0 and D = 0 → perfect square over reals
  const p = niceSqrt(aa);
  const q = snap(bb / (2 * p));
  const factored = formatBinomialSquare(p, q);
  const middleSign: '+' | '-' | '0' =
    Math.abs(q) < EPS ? '0' : q > 0 ? '+' : '-';
  const expectedMiddle = snap(2 * p * Math.abs(q));

  return buildResult({
    a: aa,
    b: bb,
    c: cc,
    polynomial,
    discriminant,
    status: 'perfect',
    isPerfect: true,
    sqrtA: p,
    sqrtC: Math.abs(q),
    expectedMiddle,
    middleSign,
    factored,
    primaryResult: factored,
    explanation: `${polynomial} = ${factored}`,
    steps: [
      `Step 1 — Identify: a = ${formatNum(aa)}, b = ${formatNum(bb)}, c = ${formatNum(cc)}; ${polynomial}`,
      `Step 2 — Discriminant: D = (${formatNum(bb)})² − 4(${formatNum(aa)})(${formatNum(cc)}) = ${formatNum(discriminant)}`,
      `Step 3 — a > 0 and D = 0 → perfect square over the reals.`,
      `Step 4 — √a = ${formatSqrtDisplay(aa)}; constant part = b/(2√a) = ${formatNum(q)}`,
      middleSign === '0'
        ? 'Step 5 — Middle term is 0 (pure square of a linear monomial).'
        : `Step 5 — Middle sign: b = ${middleSign === '+' ? '+' : '−'}2√(ac) → ${middleSign === '+' ? 'plus' : 'minus'} form.`,
      `Step 6 — Binomial square: ${factored}`,
      `Step 7 — Verify: expand ${factored} → ${polynomial}`,
    ],
  });
}

function buildResult(
  args: Omit<PerfectSquareTrinomialResult, 'secondaryLines'> & {
    status: PerfectSquareStatus;
  },
): PerfectSquareTrinomialResult {
  const secondaryLines = [
    `Expression: ${args.polynomial}`,
    `a = ${formatNum(args.a)}, b = ${formatNum(args.b)}, c = ${formatNum(args.c)}`,
    `Discriminant D = ${formatNum(args.discriminant)}`,
    args.sqrtA != null ? `√a ≈ ${formatNum(args.sqrtA)}` : '',
    args.sqrtC != null ? `√c (or |v|) ≈ ${formatNum(args.sqrtC)}` : '',
    args.expectedMiddle != null
      ? `Expected |middle| for ±2√(ac): ${formatNum(args.expectedMiddle)}`
      : '',
    args.factored ? `Factored: ${args.factored}` : args.primaryResult,
    args.explanation,
  ].filter(Boolean);

  return { ...args, secondaryLines };
}

export function formatResultSummary(
  result: PerfectSquareTrinomialResult,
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
