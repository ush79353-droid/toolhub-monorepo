/**
 * Hyperbolic + inverse hyperbolic function engine.
 */

import {
  DISCLAIMER,
  HYPERBOLIC_LABELS,
  INVERSE_LABELS,
  MODE_LABELS,
  MODEL_NOTE,
  type FnResultRow,
  type GraphFnKey,
  type GraphPoint,
  type HyperbolicFunctionsResult,
  type HyperbolicMode,
  type InverseFnKey,
} from './types';

export {
  DISCLAIMER,
  HYPERBOLIC_LABELS,
  INVERSE_LABELS,
  MODE_LABELS,
  MODEL_NOTE,
};

const EPS = 1e-15;
/** Beyond this, exp overflows — use asymptotics. */
const EXP_SAFE = 700;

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

export function formatNum(n: number, precision = 6): string {
  if (!Number.isFinite(n)) return 'undefined';
  const p = Math.max(0, Math.min(12, precision));
  if (Object.is(n, -0) || Math.abs(n) < 10 ** -(p + 2)) return '0';
  const fixed = n.toFixed(p);
  if (!fixed.includes('.')) return fixed === '-0' ? '0' : fixed;
  const stripped = fixed.replace(/\.?0+$/, '');
  return stripped === '-0' ? '0' : stripped;
}

function clampPrecision(p: number): number {
  if (!Number.isFinite(p)) return 6;
  return Math.max(0, Math.min(12, Math.round(p)));
}

export function calculateSinh(x: number): number {
  if (Math.abs(x) > EXP_SAFE) {
    return Math.sign(x) * Infinity;
  }
  return Math.sinh(x);
}

export function calculateCosh(x: number): number {
  if (Math.abs(x) > EXP_SAFE) return Infinity;
  return Math.cosh(x);
}

export function calculateTanh(x: number): number {
  if (x > EXP_SAFE) return 1;
  if (x < -EXP_SAFE) return -1;
  return Math.tanh(x);
}

export function calculateCoth(x: number): number | null {
  if (Math.abs(x) < EPS) return null;
  if (Math.abs(x) > EXP_SAFE) return Math.sign(x);
  const s = Math.sinh(x);
  if (Math.abs(s) < EPS) return null;
  return Math.cosh(x) / s;
}

export function calculateSech(x: number): number {
  if (Math.abs(x) > EXP_SAFE) return 0;
  return 1 / Math.cosh(x);
}

export function calculateCsch(x: number): number | null {
  if (Math.abs(x) < EPS) return null;
  if (Math.abs(x) > EXP_SAFE) return 0;
  const s = Math.sinh(x);
  if (Math.abs(s) < EPS) return null;
  return 1 / s;
}

export function calculateAsinh(x: number): number {
  return Math.asinh(x);
}

export function calculateAcosh(x: number): number | null {
  if (x < 1 - 1e-12) return null;
  return Math.acosh(Math.max(1, x));
}

export function calculateAtanh(x: number): number | null {
  if (!(x > -1 + EPS && x < 1 - EPS)) return null;
  return Math.atanh(x);
}

export function calculateAcoth(x: number): number | null {
  if (!(Math.abs(x) > 1 + EPS * 10)) return null;
  // (1/2) ln((x+1)/(x-1))
  return 0.5 * Math.log((x + 1) / (x - 1));
}

export function calculateAsech(x: number): number | null {
  if (!(x > EPS && x <= 1 + 1e-12)) return null;
  const v = Math.min(1, Math.max(EPS, x));
  return Math.log((1 + Math.sqrt(1 - v * v)) / v);
}

export function calculateAcsch(x: number): number | null {
  if (Math.abs(x) < EPS) return null;
  return Math.log(1 / x + Math.sqrt(1 / (x * x) + 1));
}

function row(
  key: string,
  label: string,
  formula: string,
  value: number | null,
  precision: number,
  note?: string,
): FnResultRow {
  const defined = value != null && Number.isFinite(value);
  return {
    key,
    label,
    formula,
    value: defined ? value : null,
    formatted: defined ? formatNum(value!, precision) : 'undefined',
    defined,
    note,
  };
}

export function calculateAllHyperbolicFunctions(
  x: number,
  precision: number,
): FnResultRow[] {
  const p = clampPrecision(precision);
  return [
    row('sinh', HYPERBOLIC_LABELS.sinh, '(eˣ − e⁻ˣ)/2', calculateSinh(x), p),
    row('cosh', HYPERBOLIC_LABELS.cosh, '(eˣ + e⁻ˣ)/2', calculateCosh(x), p),
    row('tanh', HYPERBOLIC_LABELS.tanh, 'sinh/cosh', calculateTanh(x), p),
    row(
      'coth',
      HYPERBOLIC_LABELS.coth,
      'cosh/sinh',
      calculateCoth(x),
      p,
      Math.abs(x) < EPS ? 'undefined at x = 0' : undefined,
    ),
    row('sech', HYPERBOLIC_LABELS.sech, '1/cosh', calculateSech(x), p),
    row(
      'csch',
      HYPERBOLIC_LABELS.csch,
      '1/sinh',
      calculateCsch(x),
      p,
      Math.abs(x) < EPS ? 'undefined at x = 0' : undefined,
    ),
  ];
}

export function calculateAllInverseHyperbolicFunctions(
  x: number,
  precision: number,
): FnResultRow[] {
  const p = clampPrecision(precision);
  return [
    row(
      'asinh',
      INVERSE_LABELS.asinh,
      'ln(x + √(x²+1))',
      calculateAsinh(x),
      p,
    ),
    row(
      'acosh',
      INVERSE_LABELS.acosh,
      'ln(x + √(x²−1))',
      calculateAcosh(x),
      p,
      x < 1 ? 'requires x ≥ 1' : undefined,
    ),
    row(
      'atanh',
      INVERSE_LABELS.atanh,
      '½ ln((1+x)/(1−x))',
      calculateAtanh(x),
      p,
      !(x > -1 && x < 1) ? 'requires −1 < x < 1' : undefined,
    ),
    row(
      'acoth',
      INVERSE_LABELS.acoth,
      '½ ln((x+1)/(x−1))',
      calculateAcoth(x),
      p,
      Math.abs(x) <= 1 ? 'requires |x| > 1' : undefined,
    ),
    row(
      'asech',
      INVERSE_LABELS.asech,
      'ln((1+√(1−x²))/x)',
      calculateAsech(x),
      p,
      !(x > 0 && x <= 1) ? 'requires 0 < x ≤ 1' : undefined,
    ),
    row(
      'acsch',
      INVERSE_LABELS.acsch,
      'ln(1/x + √(1/x²+1))',
      calculateAcsch(x),
      p,
      Math.abs(x) < EPS ? 'requires x ≠ 0' : undefined,
    ),
  ];
}

function generateSteps(
  mode: HyperbolicMode,
  x: number,
  rows: readonly FnResultRow[],
  precision: number,
): string[] {
  const fx = formatNum(x, precision);
  const steps: string[] = [
    `Mode: ${MODE_LABELS[mode]}`,
    `Input: x = ${fx}`,
  ];

  if (mode === 'hyperbolic') {
    steps.push(`sinh(x) = (eˣ − e⁻ˣ)/2 → ${rows[0]!.formatted}`);
    steps.push(`cosh(x) = (eˣ + e⁻ˣ)/2 → ${rows[1]!.formatted}`);
    steps.push(`tanh(x) = sinh/cosh → ${rows[2]!.formatted}`);
    steps.push(
      `coth(x) = cosh/sinh → ${rows[3]!.formatted}${rows[3]!.note ? ` (${rows[3]!.note})` : ''}`,
    );
    steps.push(`sech(x) = 1/cosh → ${rows[4]!.formatted}`);
    steps.push(
      `csch(x) = 1/sinh → ${rows[5]!.formatted}${rows[5]!.note ? ` (${rows[5]!.note})` : ''}`,
    );
    if (Math.abs(x) < 40) {
      const ep = Math.exp(x);
      const em = Math.exp(-x);
      steps.push(
        `Check: eˣ ≈ ${formatNum(ep, precision)}, e⁻ˣ ≈ ${formatNum(em, precision)}.`,
      );
    } else {
      steps.push('Large |x|: overflow-safe asymptotic limits applied.');
    }
  } else {
    for (const r of rows) {
      steps.push(
        r.defined
          ? `${r.label} = ${r.formula} → ${r.formatted}`
          : `${r.label}: undefined${r.note ? ` — ${r.note}` : ''}`,
      );
    }
  }
  return steps;
}

export function evaluateHyperbolicFn(
  key: GraphFnKey,
  x: number,
): number | null {
  switch (key) {
    case 'sinh':
      return calculateSinh(x);
    case 'cosh':
      return calculateCosh(x);
    case 'tanh':
      return calculateTanh(x);
    case 'coth':
      return calculateCoth(x);
    case 'sech':
      return calculateSech(x);
    case 'csch':
      return calculateCsch(x);
  }
}

export function generateHyperbolicGraphData(
  key: GraphFnKey,
): {
  points: GraphPoint[];
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
} {
  let xMin = -3;
  let xMax = 3;
  let yMin = -2;
  let yMax = 2;
  const gap = 0.08; // skip near asymptote for coth/csch

  switch (key) {
    case 'sinh':
      xMin = -3;
      xMax = 3;
      yMin = -10;
      yMax = 10;
      break;
    case 'cosh':
      xMin = -3;
      xMax = 3;
      yMin = 0;
      yMax = 10;
      break;
    case 'tanh':
      xMin = -4;
      xMax = 4;
      yMin = -1.3;
      yMax = 1.3;
      break;
    case 'coth':
      xMin = -4;
      xMax = 4;
      yMin = -4;
      yMax = 4;
      break;
    case 'sech':
      xMin = -4;
      xMax = 4;
      yMin = -0.1;
      yMax = 1.2;
      break;
    case 'csch':
      xMin = -4;
      xMax = 4;
      yMin = -4;
      yMax = 4;
      break;
  }

  const points: GraphPoint[] = [];
  const n = 160;
  for (let i = 0; i <= n; i++) {
    const x = xMin + ((xMax - xMin) * i) / n;
    if ((key === 'coth' || key === 'csch') && Math.abs(x) < gap) {
      // break the polyline across the asymptote
      if (points.length && Number.isFinite(points[points.length - 1]!.y)) {
        points.push({ x, y: NaN });
      }
      continue;
    }
    const y = evaluateHyperbolicFn(key, x);
    if (y == null || !Number.isFinite(y)) {
      points.push({ x, y: NaN });
      continue;
    }
    // clip extreme spikes for graphing
    const clipped = Math.max(yMin - 1, Math.min(yMax + 1, y));
    points.push({ x, y: clipped });
  }

  return { points, xMin, xMax, yMin, yMax };
}

export function buildHyperbolicResult(
  mode: HyperbolicMode,
  x: number,
  precision: number,
  graphFn: GraphFnKey,
): HyperbolicFunctionsResult {
  const p = clampPrecision(precision);
  const rows =
    mode === 'hyperbolic'
      ? calculateAllHyperbolicFunctions(x, p)
      : calculateAllInverseHyperbolicFunctions(x, p);

  const graph = generateHyperbolicGraphData(graphFn);
  let highlight: GraphPoint | null = null;
  if (mode === 'hyperbolic') {
    const y = evaluateHyperbolicFn(graphFn, x);
    if (y != null && Number.isFinite(y)) {
      highlight = { x, y };
    }
  }

  const definedCount = rows.filter((r) => r.defined).length;
  const primary = rows
    .filter((r) => r.defined)
    .map((r) => `${r.key}(${formatNum(x, p)}) = ${r.formatted}`)
    .slice(0, 3)
    .join(' · ');

  const steps = generateSteps(mode, x, rows, p);

  return {
    mode,
    input: x,
    precision: p,
    formattedInput: formatNum(x, p),
    rows,
    primaryResult: primary || 'No defined real values',
    steps,
    secondaryLines: rows.map(
      (r) => `${r.label} = ${r.formatted}${r.note ? ` (${r.note})` : ''}`,
    ),
    explanation:
      definedCount === rows.length
        ? `All ${rows.length} ${mode === 'hyperbolic' ? 'hyperbolic' : 'inverse'} values are defined at x = ${formatNum(x, p)}.`
        : `${definedCount} of ${rows.length} functions are defined at x = ${formatNum(x, p)}; others are out of domain or undefined.`,
    graphFn,
    graphPoints: graph.points,
    highlight,
    xMin: graph.xMin,
    xMax: graph.xMax,
    yMin: graph.yMin,
    yMax: graph.yMax,
  };
}

export function formatResultSummary(
  result: HyperbolicFunctionsResult,
  pageUrl: string,
): string {
  return [
    'Hyperbolic Functions Calculator',
    `Mode: ${MODE_LABELS[result.mode]}`,
    `x = ${result.formattedInput}`,
    ...result.secondaryLines,
    ...result.steps.slice(0, 8),
    pageUrl,
  ].join('\n');
}

// silence unused type import in some bundlers
export type { InverseFnKey };
