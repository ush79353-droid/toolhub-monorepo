/**
 * Percentage Point — pure engine (no React / I/O).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type DecimalPrecision,
  type PercentagePointResult,
  type PpMode,
  type PpStatus,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

export function parseNumber(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function formatFixed(
  value: number,
  precision: DecimalPrecision,
): string {
  if (!Number.isFinite(value)) return '';
  const factor = 10 ** precision;
  const rounded = Math.round((value + Number.EPSILON) * factor) / factor;
  const normalized = Object.is(rounded, -0) ? 0 : rounded;
  return normalized.toFixed(precision);
}

export function formatSigned(
  value: number,
  precision: DecimalPrecision,
): string {
  const body = formatFixed(Math.abs(value), precision);
  if (value > 0) return `+${body}`;
  if (value < 0) return `-${body}`;
  return body;
}

/** PP = P₂ − P₁ */
export function calculatePercentagePointDifference(
  p1: number,
  p2: number,
): number | null {
  if (!Number.isFinite(p1) || !Number.isFinite(p2)) return null;
  const v = Math.round((p2 - p1) * 1e12) / 1e12;
  return Number.isFinite(v) ? v : null;
}

export function calculateAbsolutePercentagePointDifference(
  p1: number,
  p2: number,
): number | null {
  const d = calculatePercentagePointDifference(p1, p2);
  if (d == null) return null;
  return Math.abs(d);
}

/** Relative % change of the percentage levels. Null if p1 === 0. */
export function calculateRelativePercentageChange(
  p1: number,
  p2: number,
): number | null {
  if (!Number.isFinite(p1) || !Number.isFinite(p2) || p1 === 0) return null;
  const v = ((p2 - p1) / p1) * 100;
  return Number.isFinite(v) ? v : null;
}

export function calculatePercentageFromValues(
  value: number,
  total: number,
): number | null {
  if (!Number.isFinite(value) || !Number.isFinite(total) || total === 0) {
    return null;
  }
  // ponytail: float noise on (v/t)*100; 1e12 snap is enough for % levels
  const v = Math.round(((value / total) * 100) * 1e12) / 1e12;
  return Number.isFinite(v) ? v : null;
}

export function convertPercentagePointsToBasisPoints(
  pp: number,
): number | null {
  if (!Number.isFinite(pp)) return null;
  const v = pp * 100;
  return Number.isFinite(v) ? v : null;
}

export function convertBasisPointsToPercentagePoints(
  bps: number,
): number | null {
  if (!Number.isFinite(bps)) return null;
  const v = bps / 100;
  return Number.isFinite(v) ? v : null;
}

export function convertPercentagePointsToDecimal(
  pp: number,
): number | null {
  if (!Number.isFinite(pp)) return null;
  const v = pp / 100;
  return Number.isFinite(v) ? v : null;
}

function statusFromPp(pp: number): PpStatus {
  if (pp > 0) return 'increase';
  if (pp < 0) return 'decrease';
  return 'none';
}

function pairResult(
  mode: PpMode,
  p1: number,
  p2: number,
  precision: DecimalPrecision,
): PercentagePointResult | null {
  const f = (n: number) => formatFixed(n, precision);
  const s = (n: number) => formatSigned(n, precision);
  const pp = calculatePercentagePointDifference(p1, p2);
  if (pp == null) return null;
  const abs = Math.abs(pp);
  const relative = calculateRelativePercentageChange(p1, p2);
  const bps = convertPercentagePointsToBasisPoints(pp);
  const decimal = convertPercentagePointsToDecimal(pp);
  const status = statusFromPp(pp);

  return {
    mode,
    primary: pp,
    formattedPrimary: s(pp),
    primarySuffix: ' PP',
    status,
    relativeChange: relative,
    formattedRelative: relative == null ? null : s(relative),
    absolutePp: abs,
    formattedAbsolute: f(abs),
    basisPoints: bps,
    formattedBps: bps == null ? null : s(bps),
    decimal,
    formattedDecimal: decimal == null ? null : s(decimal),
    initialPercent: p1,
    finalPercent: p2,
    secondaryLines: [
      `Initial percentage: ${f(p1)}%`,
      `Final percentage: ${f(p2)}%`,
      `Percentage point difference: ${s(pp)} PP`,
      relative == null
        ? 'Relative percentage change: undefined (initial percent is zero)'
        : `Relative percentage change: ${s(relative)}%`,
      bps == null ? '' : `Basis points: ${s(bps)} bps`,
    ].filter(Boolean),
    steps: [
      `Step 1: Initial percentage = ${f(p1)}%`,
      `Step 2: Final percentage = ${f(p2)}%`,
      `Step 3: PP = ${f(p2)} − ${f(p1)} = ${s(pp)}`,
      relative == null
        ? 'Step 4: Relative change undefined (division by zero)'
        : `Step 4: Relative change = (${f(p2)} − ${f(p1)}) / ${f(p1)} × 100 = ${s(relative)}%`,
    ],
    explanation:
      status === 'none'
        ? `No change — ${f(p1)}% to ${f(p2)}% is 0 PP.`
        : status === 'increase'
          ? `${s(pp)} percentage point increase (${f(p1)}% → ${f(p2)}%)`
          : `${s(Math.abs(pp))} percentage point decrease (${f(p1)}% → ${f(p2)}%)`,
  };
}

export function buildPercentagePointResult(args: {
  mode: PpMode;
  precision: DecimalPrecision;
  p1?: number;
  p2?: number;
  initialValue?: number;
  initialTotal?: number;
  finalValue?: number;
  finalTotal?: number;
  amount?: number;
  from?: 'pp' | 'bps' | 'decimal';
}): PercentagePointResult | null {
  const { mode, precision } = args;
  const f = (n: number) => formatFixed(n, precision);
  const s = (n: number) => formatSigned(n, precision);

  if (mode === 'points') {
    if (args.p1 == null || args.p2 == null) return null;
    return pairResult(mode, args.p1, args.p2, precision);
  }

  if (mode === 'numeric') {
    const {
      initialValue,
      initialTotal,
      finalValue,
      finalTotal,
    } = args;
    if (
      initialValue == null ||
      initialTotal == null ||
      finalValue == null ||
      finalTotal == null
    ) {
      return null;
    }
    const p1 = calculatePercentageFromValues(initialValue, initialTotal);
    const p2 = calculatePercentageFromValues(finalValue, finalTotal);
    if (p1 == null || p2 == null) return null;
    const base = pairResult(mode, p1, p2, precision);
    if (!base) return null;
    return {
      ...base,
      secondaryLines: [
        `Initial: ${f(initialValue)} / ${f(initialTotal)} = ${f(p1)}%`,
        `Final: ${f(finalValue)} / ${f(finalTotal)} = ${f(p2)}%`,
        ...base.secondaryLines.slice(2),
      ],
      steps: [
        `Step 1: Initial % = ${f(initialValue)} / ${f(initialTotal)} × 100 = ${f(p1)}%`,
        `Step 2: Final % = ${f(finalValue)} / ${f(finalTotal)} × 100 = ${f(p2)}%`,
        ...base.steps.slice(2),
      ],
    };
  }

  // convert
  const amount = args.amount;
  const from = args.from ?? 'pp';
  if (amount == null) return null;

  let pp: number | null = null;
  let bps: number | null = null;
  let decimal: number | null = null;

  if (from === 'pp') {
    pp = amount;
    bps = convertPercentagePointsToBasisPoints(amount);
    decimal = convertPercentagePointsToDecimal(amount);
  } else if (from === 'bps') {
    bps = amount;
    pp = convertBasisPointsToPercentagePoints(amount);
    decimal = pp == null ? null : convertPercentagePointsToDecimal(pp);
  } else {
    decimal = amount;
    pp = amount * 100;
    bps = convertPercentagePointsToBasisPoints(pp);
  }

  if (pp == null || bps == null || decimal == null) return null;

  return {
    mode,
    primary: pp,
    formattedPrimary: f(pp),
    primarySuffix: ' PP',
    status: 'result',
    relativeChange: null,
    formattedRelative: null,
    absolutePp: Math.abs(pp),
    formattedAbsolute: f(Math.abs(pp)),
    basisPoints: bps,
    formattedBps: f(bps),
    decimal,
    formattedDecimal: f(decimal),
    initialPercent: null,
    finalPercent: null,
    secondaryLines: [
      `Percentage points: ${f(pp)} PP`,
      `Basis points: ${f(bps)} bps`,
      `Decimal: ${f(decimal)}`,
    ],
    steps: [
      from === 'pp'
        ? `Step 1: Start with ${f(amount)} PP`
        : from === 'bps'
          ? `Step 1: Start with ${f(amount)} bps → PP = bps / 100`
          : `Step 1: Start with decimal ${f(amount)} → PP = decimal × 100`,
      `Step 2: ${f(pp)} PP = ${f(bps)} bps = ${f(decimal)} as a decimal`,
    ],
    explanation: `${f(pp)} PP ↔ ${f(bps)} bps ↔ ${f(decimal)} decimal`,
  };
}

export function formatResultSummary(
  result: PercentagePointResult,
  pageUrl: string,
): string {
  return [
    `${result.formattedPrimary}${result.primarySuffix}`,
    result.explanation,
    ...result.secondaryLines,
    ...result.steps,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
