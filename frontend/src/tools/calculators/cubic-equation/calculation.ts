/**
 * Cubic equation solver — pure engine (no React / I/O).
 * Depressed cubic + trig (three real) or Cardano (one real + complex).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type CubicEquationResult,
  type CubicRoot,
  type CubicRootKind,
  type DecimalPrecision,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

const SNAP = 1e12;
const EPS = 1e-10;
const ZERO_TOL = 1e-9;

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

export function formatComplex(
  re: number,
  im: number,
  precision: DecimalPrecision,
): string {
  const a = Math.abs(re) < ZERO_TOL ? 0 : snap(re);
  const b = Math.abs(im) < ZERO_TOL ? 0 : snap(im);
  if (b === 0) return formatDec(a, precision);
  if (a === 0) {
    if (Math.abs(b - 1) < ZERO_TOL) return 'i';
    if (Math.abs(b + 1) < ZERO_TOL) return '−i';
    return b < 0
      ? `−${formatDec(Math.abs(b), precision)}i`
      : `${formatDec(b, precision)}i`;
  }
  const imagAbs = formatDec(Math.abs(b), precision);
  const imagPart = Math.abs(Math.abs(b) - 1) < ZERO_TOL ? 'i' : `${imagAbs}i`;
  if (b < 0) return `${formatDec(a, precision)} − ${imagPart}`;
  return `${formatDec(a, precision)} + ${imagPart}`;
}

function term(coeff: number, mono: string, first: boolean): string {
  if (Math.abs(coeff) < ZERO_TOL) return '';
  const abs = Math.abs(coeff);
  const body =
    mono === ''
      ? formatCoeff(abs)
      : abs === 1
        ? mono
        : `${formatCoeff(abs)}${mono}`;
  if (first) return coeff < 0 ? `−${body}` : body;
  return coeff < 0 ? ` − ${body}` : ` + ${body}`;
}

export function formatCubic(
  a: number,
  b: number,
  c: number,
  d: number,
): string {
  const parts = [
    term(a, 'x³', true),
    term(b, 'x²', false),
    term(c, 'x', false),
    term(d, '', false),
  ].filter(Boolean);
  return `${parts.join('') || '0'} = 0`;
}

export function cbrtReal(x: number): number {
  if (x === 0) return 0;
  return Math.sign(x) * Math.pow(Math.abs(x), 1 / 3);
}

export function evaluateCubic(
  a: number,
  b: number,
  c: number,
  d: number,
  re: number,
  im: number,
): number {
  // |a z³ + b z² + c z + d| for z = re + i im
  const z2re = re * re - im * im;
  const z2im = 2 * re * im;
  const z3re = re * z2re - im * z2im;
  const z3im = re * z2im + im * z2re;
  const fre = a * z3re + b * z2re + c * re + d;
  const fim = a * z3im + b * z2im + c * im;
  return Math.hypot(fre, fim);
}

function kindLabel(kind: CubicRootKind): string {
  switch (kind) {
    case 'three-distinct-real':
      return 'Three distinct real roots';
    case 'multiple-real':
      return 'Three real roots with multiplicity (repeated root)';
    case 'triple-real':
      return 'One triple real root';
    case 'one-real-two-complex':
      return 'One real root and two complex conjugate roots';
  }
}

function sortRoots(roots: CubicRoot[]): CubicRoot[] {
  const real = roots.filter((r) => r.isReal).sort((x, y) => x.re - y.re);
  const complex = roots
    .filter((r) => !r.isReal)
    .sort((x, y) => x.im - y.im || x.re - y.re);
  return [...real, ...complex];
}

export type SolveArgs = {
  a: number;
  b: number;
  c: number;
  d: number;
  precision: DecimalPrecision;
};

export function solveCubicEquation(args: SolveArgs): CubicEquationResult {
  const { a, b, c, d, precision } = args;
  const A = b / a;
  const B = c / a;
  const C = d / a;
  const p = B - (A * A) / 3;
  const q = (2 * A * A * A) / 27 - (A * B) / 3 + C;
  const cardanoD = (q / 2) * (q / 2) + (p / 3) * (p / 3) * (p / 3);
  const delta = -4 * p * p * p - 27 * q * q;
  const shift = A / 3;

  const equation = formatCubic(a, b, c, d);
  const normalized = formatCubic(1, A, B, C);

  type Raw = { re: number; im: number };
  let raw: Raw[] = [];
  let kind: CubicRootKind;

  const dIsZero = Math.abs(cardanoD) < EPS;
  const pIsZero = Math.abs(p) < EPS;

  if (dIsZero) {
    if (pIsZero) {
      // t³ = 0 → triple root t = 0
      raw = [
        { re: 0, im: 0 },
        { re: 0, im: 0 },
        { re: 0, im: 0 },
      ];
      kind = 'triple-real';
    } else {
      // t0 = 2∛(-q/2), t1 = t2 = −∛(-q/2)
      const u = cbrtReal(-q / 2);
      raw = [
        { re: 2 * u, im: 0 },
        { re: -u, im: 0 },
        { re: -u, im: 0 },
      ];
      kind = 'multiple-real';
    }
  } else if (cardanoD > 0) {
    // One real, two complex
    const sqrtD = Math.sqrt(cardanoD);
    let u = cbrtReal(-q / 2 + sqrtD);
    let v = cbrtReal(-q / 2 - sqrtD);
    // Enforce uv = −p/3 for numerical consistency
    if (Math.abs(u) > ZERO_TOL) {
      v = -p / (3 * u);
    } else if (Math.abs(v) > ZERO_TOL) {
      u = -p / (3 * v);
    }
    const t0 = u + v;
    // ω = −1/2 + i√3/2, ω² = −1/2 − i√3/2 → ωu + ω²v when u,v real
    const t1re = -0.5 * (u + v);
    const t1im = (Math.sqrt(3) / 2) * (u - v);
    const t2re = -0.5 * (u + v);
    const t2im = -(Math.sqrt(3) / 2) * (u - v);
    raw = [
      { re: t0, im: 0 },
      { re: t1re, im: t1im },
      { re: t2re, im: t2im },
    ];
    kind = 'one-real-two-complex';
  } else {
    // Three distinct real — trigonometric (casus irreducibilis)
    const m = 2 * Math.sqrt(-p / 3);
    const denom = Math.pow(Math.sqrt(-p / 3), 3);
    const cosArg = Math.max(-1, Math.min(1, -q / 2 / denom));
    const phi = Math.acos(cosArg);
    raw = [0, 1, 2].map((k) => ({
      re: m * Math.cos((phi + 2 * Math.PI * k) / 3),
      im: 0,
    }));
    kind = 'three-distinct-real';
  }

  // Shift back: x = t − A/3
  const shifted = raw.map((t) => ({
    re: snap(t.re - shift),
    im: snap(t.im),
  }));

  // Clean tiny imaginaries / reals
  const cleaned = shifted.map((z) => ({
    re: Math.abs(z.re) < ZERO_TOL ? 0 : z.re,
    im: Math.abs(z.im) < ZERO_TOL ? 0 : z.im,
  }));

  let roots: CubicRoot[] = cleaned.map((z) => {
    const isReal = Math.abs(z.im) < ZERO_TOL;
    const residual = evaluateCubic(a, b, c, d, z.re, isReal ? 0 : z.im);
    return {
      re: z.re,
      im: isReal ? 0 : z.im,
      formatted: formatComplex(z.re, isReal ? 0 : z.im, precision),
      isReal,
      residual: snap(residual),
    };
  });

  roots = sortRoots(roots);

  // Refine distinct count
  const distinctKeys = new Set(
    roots.map(
      (r) =>
        `${formatDec(r.re, 8)}|${formatDec(r.im, 8)}`,
    ),
  );
  const distinctCount = distinctKeys.size;
  if (kind === 'multiple-real' && distinctCount === 1) {
    kind = 'triple-real';
  }

  const realCount = roots.filter((r) => r.isReal).length;
  const complexCount = roots.length - realCount;

  const steps = [
    `Step 1: ${equation}`,
    `Step 2: Coefficients a=${formatCoeff(a)}, b=${formatCoeff(b)}, c=${formatCoeff(c)}, d=${formatCoeff(d)}`,
    `Step 3: Normalize → ${normalized}`,
    `Step 4: A=${formatDec(A, precision)}, B=${formatDec(B, precision)}, C=${formatDec(C, precision)}`,
    `Step 5: Depress with x = t − A/3 → t³ + pt + q = 0`,
    `Step 6: p = ${formatDec(p, precision)}, q = ${formatDec(q, precision)}`,
    `Step 7: Cardano D = (q/2)² + (p/3)³ = ${formatDec(cardanoD, precision)}`,
    `Step 8: Discriminant Δ = −4p³ − 27q² = ${formatDec(delta, precision)}`,
    `Step 9: Classification — ${kindLabel(kind)}`,
    `Step 10: Roots: ${roots.map((r) => r.formatted).join(', ')}`,
    `Step 11: Residuals |f(x)| ≈ ${roots.map((r) => formatDec(r.residual, Math.min(precision, 4) as DecimalPrecision)).join(', ')}`,
  ];

  return {
    a,
    b,
    c,
    d,
    equation,
    normalized,
    A: snap(A),
    B: snap(B),
    C: snap(C),
    p: snap(p),
    q: snap(q),
    cardanoD: snap(cardanoD),
    delta: snap(delta),
    kind,
    kindLabel: kindLabel(kind),
    realCount,
    complexCount,
    distinctCount,
    roots,
    steps,
    secondaryLines: [
      equation,
      `Δ = ${formatDec(delta, precision)}`,
      kindLabel(kind),
      ...roots.map((r, i) => `x${i + 1} = ${r.formatted}`),
    ],
    explanation: `${kindLabel(kind)}. Roots: ${roots.map((r) => r.formatted).join(', ')}.`,
  };
}

export function formatResultSummary(
  result: CubicEquationResult,
  pageUrl: string,
): string {
  return [
    result.explanation,
    ...result.secondaryLines,
    ...result.steps,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
