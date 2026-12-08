/**
 * Vertical Exaggeration Calculator — pure engine (no React / HTTP / Mongo).
 */

import {
  DISCLAIMER,
  EQUAL_TOLERANCE,
  MODEL_NOTE,
  type ParsedScale,
  type VeKind,
  type VerticalExaggerationResult,
} from './types';

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

/**
 * Parse map scale strings:
 * - "1/200" or "1:200" → fraction
 * - "0.005" → decimal (0 < value ≤ 1)
 * - "200" → denominator-only → 1/200 (value ≥ 1)
 */
export function parseMapScale(raw: string): ParsedScale | null {
  const trimmed = raw.trim().replace(/\s+/g, '');
  if (!trimmed) return null;

  // Fraction / ratio forms: a/b or a:b
  const fracMatch = trimmed.match(/^(-?\d+(?:\.\d+)?)[/:](-?\d+(?:\.\d+)?)$/);
  if (fracMatch) {
    const num = Number(fracMatch[1]);
    const den = Number(fracMatch[2]);
    if (!Number.isFinite(num) || !Number.isFinite(den)) return null;
    if (!(num > 0) || !(den > 0)) return null;
    const value = clean(num / den);
    if (!(value > 0) || !Number.isFinite(value)) return null;
    return {
      raw: raw.trim(),
      value,
      numerator: num,
      denominator: den,
      form: 'fraction',
    };
  }

  // Reject multiple separators / junk
  if (/[/:]/.test(trimmed)) return null;
  if (!/^-?\d+(?:\.\d+)?$/.test(trimmed)) return null;

  const n = Number(trimmed);
  if (!Number.isFinite(n) || !(n > 0)) return null;

  // Decimal representative fraction (0, 1]
  if (n <= 1) {
    // Express as 1 / (1/n) when close to reciprocal of integer
    const denApprox = clean(1 / n);
    const denRound = Math.round(denApprox);
    if (Math.abs(denApprox - denRound) < 1e-9 && denRound > 0) {
      return {
        raw: raw.trim(),
        value: clean(1 / denRound),
        numerator: 1,
        denominator: denRound,
        form: 'decimal',
      };
    }
    return {
      raw: raw.trim(),
      value: clean(n),
      numerator: n,
      denominator: 1,
      form: 'decimal',
    };
  }

  // Denominator-only: 200 → 1/200
  const den = n;
  const value = clean(1 / den);
  if (!(value > 0) || !Number.isFinite(value)) return null;
  return {
    raw: raw.trim(),
    value,
    numerator: 1,
    denominator: den,
    form: 'denominator',
  };
}

export function verticalExaggeration(
  verticalScale: number,
  horizontalScale: number,
): number {
  if (!(verticalScale > 0) || !(horizontalScale > 0)) return NaN;
  return clean(verticalScale / horizontalScale);
}

export function classifyVe(ve: number): VeKind {
  if (!Number.isFinite(ve) || !(ve > 0)) return 'equal';
  if (Math.abs(ve - 1) <= EQUAL_TOLERANCE) return 'equal';
  return ve > 1 ? 'exaggeration' : 'compression';
}

export function formatVeMultiplier(ve: number): string {
  if (!Number.isFinite(ve) || !(ve > 0)) return '—';
  if (Math.abs(ve - Math.round(ve)) < 1e-9) return `${Math.round(ve)}×`;
  const digits = ve >= 10 ? 2 : ve >= 1 ? 3 : 4;
  return `${Number(ve.toFixed(digits))}×`;
}

export function formatScaleFraction(scale: ParsedScale): string {
  if (scale.form === 'decimal' && scale.denominator === 1 && scale.numerator !== 1) {
    return String(scale.value);
  }
  const g = gcd(scale.numerator, scale.denominator);
  const n = scale.numerator / g;
  const d = scale.denominator / g;
  if (Number.isInteger(n) && Number.isInteger(d)) return `${n}/${d}`;
  return String(scale.value);
}

export function kindLabel(kind: VeKind): string {
  if (kind === 'exaggeration') return 'Vertical exaggeration';
  if (kind === 'compression') return 'Vertical compression';
  return 'No vertical exaggeration';
}

export function interpretationFor(kind: VeKind, veLabel: string): string {
  if (kind === 'exaggeration') {
    return `Vertical exaggeration ${veLabel}. The vertical dimension is stretched relative to the horizontal scale — terrain appears taller/steeper than equal-scale proportions.`;
  }
  if (kind === 'compression') {
    return `Vertical compression ${veLabel}. The vertical dimension is squashed relative to the horizontal scale — terrain appears flatter than equal-scale proportions.`;
  }
  return `No vertical exaggeration (${veLabel}). Vertical and horizontal use the same representative fraction.`;
}

export function formatResultSummary(
  result: VerticalExaggerationResult,
  pageUrl: string,
): string {
  return [
    `VS ${result.vertical.raw} → ${result.vertical.value}`,
    `HS ${result.horizontal.raw} → ${result.horizontal.value}`,
    `VE ${result.veLabel} (${result.kindLabel})`,
    pageUrl,
  ].join('\n');
}

export function buildVerticalExaggerationResult(
  vertical: ParsedScale,
  horizontal: ParsedScale,
): VerticalExaggerationResult {
  const ve = verticalExaggeration(vertical.value, horizontal.value);
  const kind = classifyVe(ve);
  const veLabel = formatVeMultiplier(ve);
  const label = kindLabel(kind);
  const interpretation = interpretationFor(kind, veLabel);

  return {
    vertical,
    horizontal,
    ve,
    veLabel,
    kind,
    kindLabel: label,
    interpretation,
    summaryText: `${veLabel} · ${label}`,
    explanation: `VE = ${vertical.value} / ${horizontal.value} = ${ve}.`,
  };
}

export { DISCLAIMER, MODEL_NOTE };
