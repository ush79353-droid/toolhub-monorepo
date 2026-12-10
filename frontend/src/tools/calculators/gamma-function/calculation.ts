/**
 * Gamma function Γ(z) — Lanczos approximation + reflection (pure engine).
 * Coefficients: Godfrey / Numerical Recipes style (g = 7, n = 9).
 */

import {
  DISCLAIMER,
  MODE_LABELS,
  MODEL_NOTE,
  type DecimalPrecision,
  type GammaMode,
  type GammaResult,
  type GraphPoint,
} from './types';

export { DISCLAIMER, MODEL_NOTE, MODE_LABELS };

const EPS = 1e-12;
const SQRT_2PI = Math.sqrt(2 * Math.PI);
const PI = Math.PI;

/** Lanczos coefficients (g = 7). */
const LANCZOS_G = 7;
const LANCZOS_P = [
  0.99999999999980993, 676.5203681218851, -1259.1392167224028,
  771.32342877765313, -176.61502916214059, 12.507343278686905,
  -0.13857109526572012, 9.984369654078991e-6, 1.5056327351493116e-7,
] as const;

export interface Complex {
  re: number;
  im: number;
}

export function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const frac = /^(-?\d+(?:\.\d+)?)\s*\/\s*(-?\d+(?:\.\d+)?)$/.exec(t);
  if (frac) {
    const num = Number(frac[1]);
    const den = Number(frac[2]);
    if (!Number.isFinite(num) || !Number.isFinite(den) || den === 0) return null;
    return num / den;
  }
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function formatDec(n: number, precision: DecimalPrecision): string {
  if (!Number.isFinite(n)) return String(n);
  if (Object.is(n, -0) || Math.abs(n) === 0) return (0).toFixed(precision);
  const neg = n < 0;
  const s = Math.abs(n).toFixed(precision);
  return neg ? `−${s}` : s;
}

export function formatNum(n: number): string {
  if (!Number.isFinite(n)) return String(n);
  if (Object.is(n, -0) || Math.abs(n) < EPS) return '0';
  const neg = n < 0;
  const abs = Math.abs(n);
  let body: string;
  if (Number.isInteger(abs) || Math.abs(abs - Math.round(abs)) < 1e-10) {
    body = String(Math.round(abs));
  } else {
    body = abs.toPrecision(12).replace(/\.?0+$/, '') || '0';
  }
  return neg ? `−${body}` : body;
}

export function formatComplex(
  re: number,
  im: number,
  precision: DecimalPrecision,
): string {
  if (!Number.isFinite(re) || !Number.isFinite(im)) {
    return `${re} + ${im}i`;
  }
  if (Math.abs(im) < 10 ** -(precision + 1)) return formatDec(re, precision);
  if (Math.abs(re) < 10 ** -(precision + 1)) {
    if (Math.abs(Math.abs(im) - 1) < 10 ** -(precision + 1)) {
      return im < 0 ? '−i' : 'i';
    }
    return im < 0
      ? `−${formatDec(Math.abs(im), precision)}i`
      : `${formatDec(im, precision)}i`;
  }
  const imagAbs = formatDec(Math.abs(im), precision);
  const imagPart =
    Math.abs(Math.abs(im) - 1) < 10 ** -(precision + 1) ? 'i' : `${imagAbs}i`;
  return im < 0
    ? `${formatDec(re, precision)} − ${imagPart}`
    : `${formatDec(re, precision)} + ${imagPart}`;
}

export function isNonPositiveInteger(x: number): boolean {
  if (!Number.isFinite(x)) return false;
  if (x > EPS) return false;
  return Math.abs(x - Math.round(x)) < 1e-10;
}

export function isComplexPole(z: Complex): boolean {
  return Math.abs(z.im) < 1e-12 && isNonPositiveInteger(z.re);
}

function cAdd(a: Complex, b: Complex): Complex {
  return { re: a.re + b.re, im: a.im + b.im };
}
function cSub(a: Complex, b: Complex): Complex {
  return { re: a.re - b.re, im: a.im - b.im };
}
function cMul(a: Complex, b: Complex): Complex {
  return {
    re: a.re * b.re - a.im * b.im,
    im: a.re * b.im + a.im * b.re,
  };
}
function cScale(a: Complex, s: number): Complex {
  return { re: a.re * s, im: a.im * s };
}
function cDiv(a: Complex, b: Complex): Complex | null {
  const d = b.re * b.re + b.im * b.im;
  if (d < 1e-300) return null;
  return {
    re: (a.re * b.re + a.im * b.im) / d,
    im: (a.im * b.re - a.re * b.im) / d,
  };
}
function cAbs(z: Complex): number {
  return Math.hypot(z.re, z.im);
}
function cExp(z: Complex): Complex {
  const e = Math.exp(z.re);
  return { re: e * Math.cos(z.im), im: e * Math.sin(z.im) };
}
function cLog(z: Complex): Complex | null {
  const r = cAbs(z);
  if (r < 1e-300) return null;
  return { re: Math.log(r), im: Math.atan2(z.im, z.re) };
}
function cPow(base: Complex, exp: Complex): Complex | null {
  const ln = cLog(base);
  if (!ln) return null;
  return cExp(cMul(exp, ln));
}
function cSin(z: Complex): Complex {
  // sin(x+iy) = sin x cosh y + i cos x sinh y
  return {
    re: Math.sin(z.re) * Math.cosh(z.im),
    im: Math.cos(z.re) * Math.sinh(z.im),
  };
}

/** Exact (n-1)! for positive integer n via recurrence (float). */
export function gammaPositiveInteger(n: number): number {
  const N = Math.round(n);
  if (N < 1) return Number.NaN;
  let acc = 1;
  for (let k = 2; k < N; k++) acc *= k;
  return acc;
}

/** Lanczos for Re(z) > 0.5 */
function lanczosComplex(z: Complex): Complex | null {
  // Γ(z+1) form: use z' = z-1 so we compute Γ(z) with argument z
  // Standard: for z, let x = z, then…
  // Wikipedia: gamma(z+1) with A_g(z)
  const x = cSub(z, { re: 1, im: 0 }); // work with Γ(x+1)
  let a: Complex = { re: LANCZOS_P[0]!, im: 0 };
  for (let i = 1; i < LANCZOS_P.length; i++) {
    const den = cAdd(x, { re: i, im: 0 });
    const term = cDiv({ re: LANCZOS_P[i]!, im: 0 }, den);
    if (!term) return null;
    a = cAdd(a, term);
  }
  const t = cAdd(x, { re: LANCZOS_G + 0.5, im: 0 });
  const half = { re: 0.5, im: 0 };
  const xHalf = cAdd(x, half);
  const pow = cPow(t, xHalf);
  if (!pow) return null;
  const expNeg = cExp(cScale(t, -1));
  const result = cMul(cMul(cScale(pow, SQRT_2PI), expNeg), a);
  // This computed Γ(x+1) = Γ(z); wait — x = z-1 so Γ(x+1)=Γ(z). Good.
  return result;
}

/**
 * Complex Gamma via Lanczos + reflection for Re(z) < 0.5.
 */
export function calculateComplexGamma(z: Complex): Complex | null {
  if (isComplexPole(z)) return null;
  if (z.re < 0.5) {
    // Γ(z) = π / (sin(πz) Γ(1−z))
    const oneMinus = { re: 1 - z.re, im: -z.im };
    const g = calculateComplexGamma(oneMinus);
    if (!g) return null;
    const sinPiZ = cSin(cScale(z, PI));
    const den = cMul(sinPiZ, g);
    const num = { re: PI, im: 0 };
    return cDiv(num, den);
  }
  return lanczosComplex(z);
}

export function calculateRealGamma(x: number): number | null {
  if (!Number.isFinite(x)) return null;
  if (isNonPositiveInteger(x)) return null;

  // Exact integers
  if (x > 0 && Math.abs(x - Math.round(x)) < 1e-12) {
    const n = Math.round(x);
    if (n <= 170) return gammaPositiveInteger(n);
  }

  // Half-integers near known specials (tighten via recurrence from Γ(1/2))
  const half = x - 0.5;
  if (Math.abs(half - Math.round(half)) < 1e-12 && x > 0) {
    // x = n + 1/2
    const n = Math.round(half); // so x = n+0.5
    let g = Math.sqrt(PI); // Γ(1/2)
    // Γ(1/2)=√π; Γ(3/2)=(1/2)Γ(1/2); Γ(5/2)=(3/2)Γ(3/2); …
    // For x = 0.5 + k, k>=0: multiply (0.5)(1.5)...(k-0.5)
    for (let k = 0; k < n; k++) {
      g *= 0.5 + k;
    }
    // If x = 0.5 - m for negative? handled by reflection below via complex path
    if (n >= 0) return g;
  }

  const c = calculateComplexGamma({ re: x, im: 0 });
  if (!c) return null;
  // imag should be ~0
  return c.re;
}

export function gammaRecurrenceCheck(x: number): boolean {
  if (x <= 0 || x > 50) return true;
  const g = calculateRealGamma(x);
  const g1 = calculateRealGamma(x + 1);
  if (g == null || g1 == null) return true;
  return Math.abs(g1 - x * g) / (1 + Math.abs(g1)) < 1e-8;
}

export function reflectionCheck(x: number): boolean {
  if (x <= 0 || x >= 1) return true;
  if (isNonPositiveInteger(x) || isNonPositiveInteger(1 - x)) return true;
  const g = calculateRealGamma(x);
  const g2 = calculateRealGamma(1 - x);
  if (g == null || g2 == null) return true;
  const lhs = g * g2;
  const rhs = PI / Math.sin(PI * x);
  return Math.abs(lhs - rhs) / (1 + Math.abs(rhs)) < 1e-6;
}

export function generatePositiveGammaGraph(
  xMin = 0.15,
  xMax = 5,
  samples = 120,
): GraphPoint[] {
  const pts: GraphPoint[] = [];
  for (let i = 0; i <= samples; i++) {
    const x = xMin + ((xMax - xMin) * i) / samples;
    const y = calculateRealGamma(x);
    if (y != null && Number.isFinite(y) && Math.abs(y) < 1e6) {
      pts.push({ x, y });
    }
  }
  return pts;
}

/** Graph with gaps at poles — returns segments. */
export function generateExtendedGammaGraph(
  xMin = -3.5,
  xMax = 4,
  samples = 400,
): GraphPoint[][] {
  const segments: GraphPoint[][] = [];
  let current: GraphPoint[] = [];
  const poles = [0, -1, -2, -3];
  for (let i = 0; i <= samples; i++) {
    const x = xMin + ((xMax - xMin) * i) / samples;
    const nearPole = poles.some((p) => Math.abs(x - p) < 0.04);
    if (nearPole || isNonPositiveInteger(x)) {
      if (current.length) {
        segments.push(current);
        current = [];
      }
      continue;
    }
    const y = calculateRealGamma(x);
    if (y == null || !Number.isFinite(y) || Math.abs(y) > 40) {
      if (current.length) {
        segments.push(current);
        current = [];
      }
      continue;
    }
    current.push({ x, y });
  }
  if (current.length) segments.push(current);
  return segments;
}

/** Sample |Γ(z)| on a grid for heatmap visualization. */
export function generateComplexMagnitudeGrid(
  reMin = -2.5,
  reMax = 3.5,
  imMin = -2.5,
  imMax = 2.5,
  n = 36,
): { re: number; im: number; mag: number }[] {
  const out: { re: number; im: number; mag: number }[] = [];
  for (let i = 0; i <= n; i++) {
    for (let j = 0; j <= n; j++) {
      const re = reMin + ((reMax - reMin) * i) / n;
      const im = imMin + ((imMax - imMin) * j) / n;
      if (isComplexPole({ re, im })) continue;
      const g = calculateComplexGamma({ re, im });
      if (!g) continue;
      const mag = cAbs(g);
      if (!Number.isFinite(mag) || mag > 1e6) continue;
      out.push({ re, im, mag });
    }
  }
  return out;
}

function buildIntegerSteps(n: number, result: number): string[] {
  const steps = [`Input: Γ(${formatNum(n)})`];
  steps.push(`For positive integers, Γ(n) = (n − 1)!.`);
  steps.push(`Γ(${formatNum(n)}) = ${formatNum(n - 1)}!`);
  if (n >= 2) {
    const line = `Expand via recurrence Γ(z+1) = z Γ(z):`;
    steps.push(line);
    const factors: string[] = [];
    for (let k = n - 1; k >= 1; k--) factors.push(formatNum(k));
    steps.push(`${factors.join(' × ')} = ${formatNum(result)}`);
  }
  steps.push(`Result: Γ(${formatNum(n)}) = ${formatNum(result)}`);
  return steps;
}

function buildHalfSteps(x: number, result: number): string[] {
  const steps = [`Input: Γ(${formatNum(x)})`];
  steps.push(`Use Γ(1/2) = √π and the recurrence Γ(z+1) = z Γ(z).`);
  steps.push(`Γ(1/2) = √π ≈ ${formatNum(Math.sqrt(PI))}`);
  steps.push(`Computed value ≈ ${formatNum(result)}`);
  return steps;
}

export function buildGammaResult(
  mode: GammaMode,
  z: Complex,
  precision: DecimalPrecision,
): GammaResult {
  const formula = 'Γ(z) = ∫₀^∞ t^(z−1) e^(−t) dt  (analytic continuation elsewhere)';
  if (isComplexPole(z)) {
    return {
      mode,
      precision,
      inputLabel:
        mode === 'real'
          ? `x = ${formatNum(z.re)}`
          : `z = ${formatComplex(z.re, z.im, precision)}`,
      isPole: true,
      re: null,
      im: null,
      magnitude: null,
      formattedResult: 'undefined',
      primaryResult: 'Γ is undefined at non-positive integers',
      formula,
      steps: [
        `Argument: ${formatComplex(z.re, z.im, precision)}`,
        'The Gamma function has simple poles at z = 0, −1, −2, −3, …',
        'No finite value exists at this point.',
      ],
      secondaryLines: ['Pole detected'],
      explanation:
        'Gamma function is undefined at non-positive integer arguments.',
      highlightX: mode === 'real' ? z.re : null,
      highlightY: null,
    };
  }

  const g = calculateComplexGamma(z);
  if (!g || (!Number.isFinite(g.re) && !Number.isFinite(g.im))) {
    return {
      mode,
      precision,
      inputLabel: formatComplex(z.re, z.im, precision),
      isPole: false,
      re: null,
      im: null,
      magnitude: null,
      formattedResult: 'overflow',
      primaryResult: 'Result overflowed float64 range',
      formula,
      steps: ['Argument too large for float64 Gamma evaluation.'],
      secondaryLines: [],
      explanation: 'Try a smaller |z| or use log-gamma for extreme values.',
      highlightX: mode === 'real' ? z.re : null,
      highlightY: null,
    };
  }

  const mag = cAbs(g);
  const formatted =
    Math.abs(g.im) < 10 ** -(precision + 1)
      ? formatDec(g.re, precision)
      : formatComplex(g.re, g.im, precision);

  let steps: string[];
  const isReal = Math.abs(z.im) < EPS;
  if (isReal && z.re > 0 && Math.abs(z.re - Math.round(z.re)) < 1e-12) {
    steps = buildIntegerSteps(Math.round(z.re), g.re);
  } else if (
    isReal &&
    z.re > 0 &&
    Math.abs(z.re * 2 - Math.round(z.re * 2)) < 1e-10 &&
    Math.abs(z.re - Math.round(z.re)) > 0.1
  ) {
    steps = buildHalfSteps(z.re, g.re);
  } else {
    steps = [
      `Argument: ${formatComplex(z.re, z.im, precision)}`,
      'Evaluate Γ via Lanczos approximation (with reflection if Re(z) < ½).',
      `Γ(z) ≈ ${formatted}`,
      'Identity check: Γ(z+1) = z Γ(z) (where defined).',
    ];
  }

  const inputLabel =
    mode === 'real'
      ? `x = ${formatDec(z.re, Math.min(precision, 6) as DecimalPrecision)}`
      : `z = ${formatComplex(z.re, z.im, precision)}`;

  return {
    mode,
    precision,
    inputLabel,
    isPole: false,
    re: g.re,
    im: g.im,
    magnitude: mag,
    formattedResult: formatted,
    primaryResult: `Γ(${mode === 'real' ? formatNum(z.re) : formatComplex(z.re, z.im, Math.min(4, precision) as DecimalPrecision)}) ≈ ${formatted}`,
    formula,
    steps,
    secondaryLines: [
      `Precision: ${precision} d.p.`,
      Math.abs(g.im) < 1e-10
        ? `Real result`
        : `|Γ| ≈ ${formatDec(mag, precision)}`,
    ],
    explanation: `Computed Γ at the given argument using Lanczos / reflection (float64).`,
    highlightX: isReal ? z.re : null,
    highlightY: isReal && Math.abs(g.im) < 1e-10 ? g.re : null,
  };
}

export function formatResultSummary(
  result: GammaResult,
  pageUrl: string,
): string {
  return [
    'Gamma Function Calculator',
    result.inputLabel,
    result.primaryResult,
    ...result.steps,
    pageUrl,
  ].join('\n');
}
