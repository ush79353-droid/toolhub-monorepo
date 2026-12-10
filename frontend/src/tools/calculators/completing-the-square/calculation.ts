/**
 * Completing the square — pure engine (no React / I/O).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type CompletingTheSquareResult,
  type DecimalPrecision,
  type RootKind,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

const SNAP = 1e12;
const EPS = 1e-12;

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

export function formatDec(n: number, precision: DecimalPrecision): string {
  if (!Number.isFinite(n)) return '—';
  const v = snap(n);
  if (Object.is(v, -0) || v === 0) return (0).toFixed(precision);
  return v.toFixed(precision);
}

export function formatCoeff(n: number): string {
  const v = snap(n);
  if (Object.is(v, -0) || v === 0) return '0';
  if (Number.isInteger(v)) return String(v);
  const s = v.toPrecision(12).replace(/\.?0+$/, '');
  return s || '0';
}

export function formatQuadratic(a: number, b: number, c: number): string {
  const parts: string[] = [];
  // ax²
  if (a === 1) parts.push('x²');
  else if (a === -1) parts.push('−x²');
  else parts.push(`${formatCoeff(a)}x²`);

  if (b !== 0) {
    const abs = Math.abs(b);
    const term = abs === 1 ? 'x' : `${formatCoeff(abs)}x`;
    parts.push(b < 0 ? `− ${term}` : `+ ${term}`);
  }
  if (c !== 0) {
    const abs = Math.abs(c);
    parts.push(c < 0 ? `− ${formatCoeff(abs)}` : `+ ${formatCoeff(abs)}`);
  }
  return `${parts.join(' ')} = 0`;
}

export function calculateDiscriminant(a: number, b: number, c: number): number {
  return snap(b * b - 4 * a * c);
}

/** Largest perfect square factor of n (n > 0 integer). */
function largestSquareFactor(n: number): { square: number; rest: number } {
  let m = Math.round(n);
  if (m <= 0) return { square: 1, rest: m };
  let square = 1;
  for (let i = 2; i * i <= m; i++) {
    while (m % (i * i) === 0) {
      square *= i;
      m /= i * i;
    }
  }
  return { square, rest: m };
}

function formatSqrt(n: number): string {
  if (n < 0) return `√(${formatCoeff(n)})`;
  const r = Math.sqrt(n);
  if (Math.abs(r - Math.round(r)) < 1e-10) return formatCoeff(Math.round(r));
  // try simplify √(square * rest)
  const nearest = Math.round(n);
  if (Math.abs(n - nearest) < 1e-9 && nearest > 0) {
    const { square, rest } = largestSquareFactor(nearest);
    if (square > 1 && rest === 1) return formatCoeff(square);
    if (square > 1) return `${formatCoeff(square)}√${formatCoeff(rest)}`;
    return `√${formatCoeff(rest)}`;
  }
  return `√${formatCoeff(n)}`;
}

export function calculateVertex(
  a: number,
  b: number,
  c: number,
): { h: number; k: number } {
  const h = snap(-b / (2 * a));
  const k = snap(c - (b * b) / (4 * a));
  return { h, k };
}

export function buildCompletingTheSquareResult(args: {
  a: number;
  b: number;
  c: number;
  complexMode: boolean;
  precision: DecimalPrecision;
}): CompletingTheSquareResult {
  const { a, b, c, complexMode, precision } = args;
  const D = calculateDiscriminant(a, b, c);
  const { h, k } = calculateVertex(a, b, c);
  const equation = formatQuadratic(a, b, c);

  // Normalized: x² + (b/a)x + c/a = 0
  const bp = snap(b / a);
  const cp = snap(c / a);
  const half = snap(bp / 2);
  const halfSq = snap(half * half);
  const rhs = snap(-cp + halfSq); // = D/(4a²) after scale, but after divide by a: D/(4a²)*? 
  // After divide by a: (x + b/(2a))² = D/(4a²)
  const rightExact = snap(D / (4 * a * a));

  const normalized =
    bp === 0 && cp === 0
      ? 'x² = 0'
      : bp === 0
        ? `x² ${cp < 0 ? '−' : '+'} ${formatCoeff(Math.abs(cp))} = 0`
        : `x² ${bp < 0 ? '−' : '+'} ${formatCoeff(Math.abs(bp))}x ${cp < 0 ? '−' : '+'} ${formatCoeff(Math.abs(cp))} = 0`;

  const completedSquare = `(x ${half < 0 ? '−' : '+'} ${formatCoeff(Math.abs(half))})² = ${formatCoeff(rightExact)}`;

  let kind: RootKind;
  if (D > EPS) kind = 'two-real';
  else if (Math.abs(D) <= EPS) kind = 'repeated';
  else kind = complexMode ? 'complex' : 'no-real';

  let root1Exact = '';
  const root2Exact: string | null = null;
  let root1Approx = '';
  let root2Approx: string | null = null;

  const absA = Math.abs(a);
  const sqrtAbsD = Math.sqrt(Math.abs(D));

  if (kind === 'repeated') {
    root1Exact = `x = ${formatCoeff(h)}`;
    root1Approx = formatDec(h, precision);
  } else if (kind === 'two-real') {
    const sqrtD = Math.sqrt(D);
    const x1 = snap((-b + sqrtD) / (2 * a));
    const x2 = snap((-b - sqrtD) / (2 * a));
    root1Approx = formatDec(x1, precision);
    root2Approx = formatDec(x2, precision);
    // From (x − h)² = D/(4a²) → x = h ± √(D)/(2a)
    // When a = 1: x = h ± √(D/4) = h ± √(rightExact)
    root1Exact =
      Math.abs(a - 1) < EPS
        ? `x = ${formatCoeff(h)} ± ${formatSqrt(rightExact)}`
        : Math.abs(a + 1) < EPS
          ? `x = ${formatCoeff(h)} ± ${formatSqrt(rightExact)}`
          : `x = ${formatCoeff(h)} ± ${formatSqrt(D)}/(${formatCoeff(2 * a)})`;
  } else if (kind === 'complex') {
    const imag = snap(sqrtAbsD / (2 * absA));
    root1Exact = `x = ${formatCoeff(h)} ± ${formatCoeff(imag)}i`;
    root1Approx = `${formatDec(h, precision)} ± ${formatDec(imag, precision)}i`;
  } else {
    root1Exact = 'No real solutions';
    root1Approx = '—';
  }

  const steps = generateSteps({
    a,
    b,
    c,
    bp,
    cp,
    half,
    halfSq,
    rightExact,
    D,
    h,
    kind,
    complexMode,
    precision,
    root1Exact,
  });

  const vertexForm = `y = ${formatCoeff(a)}(x ${h < 0 ? '+' : '−'} ${formatCoeff(Math.abs(h))})² ${k < 0 ? '−' : '+'} ${formatCoeff(Math.abs(k))}`;

  return {
    a,
    b,
    c,
    discriminant: D,
    kind,
    h,
    k,
    equation,
    normalized,
    completedSquare,
    root1Exact,
    root2Exact,
    root1Approx,
    root2Approx,
    vertex: `(${formatDec(h, precision)}, ${formatDec(k, precision)})`,
    axis: `x = ${formatDec(h, precision)}`,
    vertexForm,
    steps,
    secondaryLines: [
      `Equation: ${equation}`,
      `Discriminant D = ${formatCoeff(D)}`,
      `Completed square: ${completedSquare}`,
      `Solutions: ${root1Exact}`,
      `Vertex: (${formatCoeff(h)}, ${formatCoeff(k)})`,
    ],
    explanation:
      kind === 'two-real'
        ? `Two real roots: ${root1Exact}`
        : kind === 'repeated'
          ? `Repeated real root: ${root1Exact}`
          : kind === 'complex'
            ? `Complex conjugate roots: ${root1Exact}`
            : `Discriminant D = ${formatCoeff(D)} < 0 — no real solutions (enable Complex number mode for ±i form).`,
  };
}

function generateSteps(args: {
  a: number;
  b: number;
  c: number;
  bp: number;
  cp: number;
  half: number;
  halfSq: number;
  rightExact: number;
  D: number;
  h: number;
  kind: RootKind;
  complexMode: boolean;
  precision: DecimalPrecision;
  root1Exact: string;
}): string[] {
  const {
    a,
    b,
    c,
    bp,
    cp,
    half,
    halfSq,
    rightExact,
    D,
    kind,
    precision,
    root1Exact,
  } = args;
  const steps: string[] = [];
  steps.push(`Step 1: Start with ${formatQuadratic(a, b, c)}`);

  if (Math.abs(a - 1) > EPS) {
    steps.push(
      `Step 2: Divide by a = ${formatCoeff(a)} → x² ${bp < 0 ? '−' : '+'} ${formatCoeff(Math.abs(bp))}x ${cp < 0 ? '−' : '+'} ${formatCoeff(Math.abs(cp))} = 0`,
    );
  } else {
    steps.push(`Step 2: Leading coefficient is 1 — already monic`);
  }

  steps.push(
    `Step 3: Move constant → x² ${bp < 0 ? '−' : '+'} ${formatCoeff(Math.abs(bp))}x = ${formatCoeff(-cp)}`,
  );
  steps.push(
    `Step 4: Half of ${formatCoeff(bp)} is ${formatCoeff(half)}; square → ${formatCoeff(halfSq)}`,
  );
  steps.push(
    `Step 5: Add ${formatCoeff(halfSq)} to both sides → (x ${half < 0 ? '−' : '+'} ${formatCoeff(Math.abs(half))})² = ${formatCoeff(rightExact)}`,
  );
  steps.push(`Step 6: Discriminant D = b² − 4ac = ${formatCoeff(D)}`);

  if (kind === 'two-real' || kind === 'repeated') {
    steps.push(`Step 7: Take square roots → ${root1Exact}`);
    if (kind === 'two-real') {
      const sqrtD = Math.sqrt(D);
      const x1 = snap((-b + sqrtD) / (2 * a));
      const x2 = snap((-b - sqrtD) / (2 * a));
      steps.push(
        `Step 8: Approximate → x₁ ≈ ${formatDec(x1, precision)}, x₂ ≈ ${formatDec(x2, precision)}`,
      );
    }
  } else if (kind === 'complex') {
    steps.push(`Step 7: D < 0 → complex roots ${root1Exact}`);
  } else {
    steps.push(
      `Step 7: D < 0 → no real solutions (enable Complex number mode for ±i)`,
    );
  }

  return steps;
}

export function formatResultSummary(
  result: CompletingTheSquareResult,
  pageUrl: string,
): string {
  return [
    result.equation,
    result.completedSquare,
    result.explanation,
    ...result.secondaryLines,
    ...result.steps,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
