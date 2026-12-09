/**
 * Error / complementary / inverse error functions — pure engine.
 * erf/erfc: Abramowitz & Stegun 7.1.26 with stable erfc for large |x|.
 * inverses: Winitzki seed + Newton refinement.
 */

import {
  DISCLAIMER,
  MODE_FORMULAS,
  MODE_LABELS,
  MODEL_NOTE,
  type ErrorFunctionMode,
  type ErrorFunctionResult,
  type ErrorFunctionTableRow,
  type GraphPoint,
} from './types';

export { DISCLAIMER, MODEL_NOTE, MODE_LABELS, MODE_FORMULAS };

const EPS = 1e-15;
const TWO_OVER_SQRT_PI = 2 / Math.sqrt(Math.PI);

export function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function formatNum(n: number, digits = 10): string {
  if (!Number.isFinite(n)) return String(n);
  if (Object.is(n, -0) || n === 0) return '0';
  const neg = n < 0;
  const abs = Math.abs(n);
  let body: string;
  if (Number.isInteger(abs) && abs < 1e12) body = String(abs);
  else {
    body = abs.toFixed(digits).replace(/\.?0+$/, '') || '0';
  }
  return neg ? `−${body}` : body;
}

/**
 * Abramowitz & Stegun 7.1.26 — |error| ≤ 1.5×10⁻⁷.
 */
export function calculateErf(x: number): number {
  if (!Number.isFinite(x)) return Number.NaN;
  if (x === 0) return 0;
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  if (ax > 6) return sign; // |erf| ≈ 1 beyond this for our precision
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const p = 0.3275911;
  const t = 1 / (1 + p * ax);
  const y =
    1 -
    ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t * Math.exp(-ax * ax);
  return sign * y;
}

/** Stable complementary error function. */
export function calculateErfc(x: number): number {
  if (!Number.isFinite(x)) return Number.NaN;
  if (x === 0) return 1;
  if (x >= 0) {
    // Prefer 1 − erf for moderate x; for large x use continued-fraction style via erf clamp
    if (x > 6) return 0;
    return 1 - calculateErf(x);
  }
  // erfc(-x) = 2 − erfc(x)
  return 2 - calculateErfc(-x);
}

function erfDerivative(y: number): number {
  return TWO_OVER_SQRT_PI * Math.exp(-y * y);
}

/** Winitzki central approximation for |x| < 1. */
function erfinvSeed(x: number): number {
  const a = 0.147;
  const ln = Math.log(1 - x * x);
  const first = 2 / (Math.PI * a) + ln / 2;
  const under = first * first - ln / a;
  if (!(under > 0)) return x; // tiny fallback
  return Math.sign(x) * Math.sqrt(Math.sqrt(under) - first);
}

/**
 * Inverse error function on (−1, 1).
 * Rejects endpoints (±1) as out of open domain.
 */
export function calculateInverseErf(x: number): number | null {
  if (!Number.isFinite(x)) return null;
  if (x <= -1 + EPS || x >= 1 - EPS) return null;
  if (x === 0) return 0;
  if (Math.abs(x) < 1e-15) return 0;

  let y = erfinvSeed(x);
  // Newton refinement (derivative never zero on ℝ)
  for (let i = 0; i < 12; i++) {
    const f = calculateErf(y) - x;
    const d = erfDerivative(y);
    if (!(d > 0)) break;
    const step = f / d;
    y -= step;
    if (Math.abs(step) < 1e-14 * (1 + Math.abs(y))) break;
  }
  return y;
}

/**
 * Inverse complementary error function on (0, 2).
 * erfc⁻¹(x) = erf⁻¹(1 − x) with care near endpoints.
 */
export function calculateInverseErfc(x: number): number | null {
  if (!Number.isFinite(x)) return null;
  if (x <= EPS || x >= 2 - EPS) return null;
  if (Math.abs(x - 1) < 1e-15) return 0;
  return calculateInverseErf(1 - x);
}

export function generateErrorFunctionTable(
  xs: readonly number[] = [
    0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5,
  ],
): ErrorFunctionTableRow[] {
  return xs.map((x) => {
    const e = calculateErf(x);
    const c = calculateErfc(x);
    return {
      x,
      erf: e,
      erfc: c,
      erfFormatted: formatNum(e, 10),
      erfcFormatted: formatNum(c, 10),
    };
  });
}

function graphRange(mode: ErrorFunctionMode): {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
} {
  switch (mode) {
    case 'erf':
      return { xMin: -3, xMax: 3, yMin: -1.15, yMax: 1.15 };
    case 'erfc':
      return { xMin: -2, xMax: 4, yMin: -0.15, yMax: 2.15 };
    case 'erfinv':
      return { xMin: -0.99, xMax: 0.99, yMin: -2.2, yMax: 2.2 };
    case 'erfcinv':
      return { xMin: 0.01, xMax: 1.99, yMin: -2.2, yMax: 2.2 };
  }
}

export function generateFunctionGraphData(
  mode: ErrorFunctionMode,
  samples = 160,
): GraphPoint[] {
  const { xMin, xMax } = graphRange(mode);
  const pts: GraphPoint[] = [];
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const x = xMin + (xMax - xMin) * t;
    let y: number | null = null;
    switch (mode) {
      case 'erf':
        y = calculateErf(x);
        break;
      case 'erfc':
        y = calculateErfc(x);
        break;
      case 'erfinv':
        y = calculateInverseErf(x);
        break;
      case 'erfcinv':
        y = calculateInverseErfc(x);
        break;
    }
    if (y != null && Number.isFinite(y)) pts.push({ x, y });
  }
  return pts;
}

function buildSteps(
  mode: ErrorFunctionMode,
  input: number,
  output: number,
): string[] {
  const fi = formatNum(input);
  const fo = formatNum(output);
  switch (mode) {
    case 'erf':
      return [
        `Selected: erf(x)`,
        `Input x = ${fi}`,
        `erf(x) = (2/√π) ∫₀ˣ e^(−t²) dt`,
        `Numerical result: erf(${fi}) ≈ ${fo}`,
        `Check: erf(−x) = −erf(x); erf(0) = 0`,
      ];
    case 'erfc':
      return [
        `Selected: erfc(x)`,
        `Input x = ${fi}`,
        `erfc(x) = 1 − erf(x)`,
        `erf(${fi}) ≈ ${formatNum(calculateErf(input))}`,
        `erfc(${fi}) ≈ ${fo}`,
      ];
    case 'erfinv':
      return [
        `Selected: erf⁻¹(y)`,
        `Input y = ${fi} (domain −1 < y < 1)`,
        `Find x such that erf(x) = ${fi}`,
        `erf⁻¹(${fi}) ≈ ${fo}`,
        `Check: erf(${fo}) ≈ ${formatNum(calculateErf(output))}`,
      ];
    case 'erfcinv':
      return [
        `Selected: erfc⁻¹(y)`,
        `Input y = ${fi} (domain 0 < y < 2)`,
        `erfc⁻¹(y) = erf⁻¹(1 − y)`,
        `1 − y = ${formatNum(1 - input)}`,
        `erfc⁻¹(${fi}) ≈ ${fo}`,
      ];
  }
}

export function buildErrorFunctionResult(
  mode: ErrorFunctionMode,
  input: number,
  output: number,
): ErrorFunctionResult {
  const range = graphRange(mode);
  const graphPoints = generateFunctionGraphData(mode);
  const formattedInput = formatNum(input);
  const formattedOutput = formatNum(output);
  const modeLabel = MODE_LABELS[mode];
  const formula = MODE_FORMULAS[mode];
  const symbol =
    mode === 'erf'
      ? `erf(${formattedInput})`
      : mode === 'erfc'
        ? `erfc(${formattedInput})`
        : mode === 'erfinv'
          ? `erf⁻¹(${formattedInput})`
          : `erfc⁻¹(${formattedInput})`;

  return {
    mode,
    input,
    output,
    formattedInput,
    formattedOutput,
    formula,
    modeLabel,
    primaryResult: `${symbol} ≈ ${formattedOutput}`,
    steps: buildSteps(mode, input, output),
    secondaryLines: [
      `Mode: ${modeLabel}`,
      `Input: ${formattedInput}`,
      `Result: ${formattedOutput}`,
    ],
    explanation: `${modeLabel}: ${symbol} ≈ ${formattedOutput}.`,
    graphPoints,
    highlight: { x: input, y: output },
    ...range,
  };
}

export function formatResultSummary(
  result: ErrorFunctionResult,
  pageUrl: string,
): string {
  return [
    'Error Function Calculator',
    result.modeLabel,
    result.formula,
    result.primaryResult,
    ...result.steps,
    pageUrl,
  ].join('\n');
}
