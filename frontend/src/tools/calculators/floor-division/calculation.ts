/**
 * Floor division — BigInt floor for integers; scaled rationals for decimals (pure).
 */

import {
  DISCLAIMER,
  MAX_ABS_DIGITS,
  MAX_SCALE,
  MODEL_NOTE,
  type FloorDivisionResult,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

export type Scaled =
  | { ok: true; coeff: bigint; scale: number; display: string }
  | {
      ok: false;
      reason: 'empty' | 'invalid' | 'too_large' | 'too_precise';
    };

/** Parse a finite decimal/integer into coeff / 10^scale (exact). */
export function parseScaled(raw: string): Scaled {
  const t = raw.trim().replace(/,/g, '').replace(/\s+/g, '');
  if (!t) return { ok: false, reason: 'empty' };
  if (/e/i.test(t)) return { ok: false, reason: 'invalid' };
  if (!/^-?(?:\d+\.?\d*|\.\d+)$/.test(t)) return { ok: false, reason: 'invalid' };

  const neg = t.startsWith('-');
  const body = neg ? t.slice(1) : t;
  const [intPartRaw, fracRaw = ''] = body.split('.');
  const intPart = (intPartRaw || '0').replace(/^0+(?=\d)/, '') || '0';
  const frac = fracRaw.slice(0, MAX_SCALE);
  if (fracRaw.length > MAX_SCALE) return { ok: false, reason: 'too_precise' };

  const digits = `${intPart}${frac}`.replace(/^0+(?=\d)/, '') || '0';
  if (digits.length > MAX_ABS_DIGITS) return { ok: false, reason: 'too_large' };

  const scale = frac.length;
  let coeff = BigInt(digits);
  if (neg && coeff !== 0n) coeff = -coeff;

  const display =
    scale === 0
      ? `${neg && coeff !== 0n ? '-' : ''}${intPart}`
      : `${neg && coeff !== 0n ? '-' : ''}${intPart}.${frac}`;

  return { ok: true, coeff, scale, display };
}

export function isIntegerScaled(s: { coeff: bigint; scale: number }): boolean {
  if (s.scale === 0) return true;
  const mod = 10n ** BigInt(s.scale);
  return s.coeff % mod === 0n;
}

/** Truncating BigInt division (toward 0) — JS default. */
export function truncDivBigInt(a: bigint, b: bigint): bigint {
  if (b === 0n) throw new Error('Division by zero');
  return a / b;
}

/**
 * Mathematical floor division for BigInt:
 * q = ⌊a/b⌋, adjusting JS truncating division when signs differ.
 */
export function floorDivBigInt(a: bigint, b: bigint): bigint {
  if (b === 0n) throw new Error('Division by zero');
  let q = a / b;
  const r = a % b;
  if (r !== 0n && (a < 0n) !== (b < 0n)) {
    q -= 1n;
  }
  return q;
}

export function floorRemBigInt(a: bigint, b: bigint): bigint {
  const q = floorDivBigInt(a, b);
  return a - q * b;
}

export function formatBigIntDecimal(coeff: bigint, scale: number): string {
  if (scale <= 0) return coeff.toString();
  const neg = coeff < 0n;
  const abs = neg ? -coeff : coeff;
  const mod = 10n ** BigInt(scale);
  const intPart = abs / mod;
  let frac = (abs % mod).toString().padStart(scale, '0');
  frac = frac.replace(/0+$/, '');
  const core =
    frac.length === 0 ? intPart.toString() : `${intPart.toString()}.${frac}`;
  return neg && (intPart !== 0n || frac.length > 0) ? `-${core}` : core;
}

function pow10(n: number): bigint {
  return 10n ** BigInt(n);
}

/**
 * Floor(a/b) and remainder for scaled values a = A/10^sa, b = B/10^sb.
 * q is always an integer (floor). Remainder r = a − q·b as scaled decimal.
 */
export function floorDivideScaled(
  a: { coeff: bigint; scale: number },
  b: { coeff: bigint; scale: number },
): { q: bigint; rCoeff: bigint; rScale: number } {
  if (b.coeff === 0n) throw new Error('Division by zero');

  // a/b = (A · 10^sb) / (B · 10^sa)
  const num = a.coeff * pow10(b.scale);
  const den = b.coeff * pow10(a.scale);
  const q = floorDivBigInt(num, den);

  // r = a − q·b with common scale S
  const S = Math.max(a.scale, b.scale);
  const rCoeff =
    a.coeff * pow10(S - a.scale) - q * b.coeff * pow10(S - b.scale);
  return { q, rCoeff, rScale: S };
}

/** Approximate ordinary quotient string for display (finite decimals). */
export function ordinaryQuotientDisplay(
  a: { coeff: bigint; scale: number },
  b: { coeff: bigint; scale: number },
  places = 6,
): string {
  if (b.coeff === 0n) return 'undefined';
  const num = Number(formatBigIntDecimal(a.coeff, a.scale));
  const den = Number(formatBigIntDecimal(b.coeff, b.scale));
  if (!Number.isFinite(num) || !Number.isFinite(den) || den === 0) {
    // Fall back to truncated rational string
    const n = a.coeff * pow10(b.scale);
    const d = b.coeff * pow10(a.scale);
    const trunc = truncDivBigInt(n, d);
    const rem = n - trunc * d;
    if (rem === 0n) return trunc.toString();
    return `${trunc}…`;
  }
  const q = num / den;
  if (!Number.isFinite(q)) return 'undefined';
  if (Number.isInteger(q)) return String(q);
  return q
    .toFixed(places)
    .replace(/(\.\d*?[1-9])0+$/, '$1')
    .replace(/\.0+$/, '');
}

export function truncQuotientDisplay(
  a: { coeff: bigint; scale: number },
  b: { coeff: bigint; scale: number },
): string {
  const num = a.coeff * pow10(b.scale);
  const den = b.coeff * pow10(a.scale);
  return truncDivBigInt(num, den).toString();
}

export function buildFloorDivisionResult(
  a: { coeff: bigint; scale: number; display: string },
  b: { coeff: bigint; scale: number; display: string },
): FloorDivisionResult | null {
  if (b.coeff === 0n) return null;

  const { q, rCoeff, rScale } = floorDivideScaled(a, b);
  const qFormatted = q.toString();
  const rFormatted = formatBigIntDecimal(rCoeff, rScale);
  const ordinary = ordinaryQuotientDisplay(a, b);
  const trunc = truncQuotientDisplay(a, b);
  const usedIntegerPath = isIntegerScaled(a) && isIntegerScaled(b);
  const isExactDivision = rCoeff === 0n;

  const identityFormatted = `${a.display} = (${qFormatted})×(${b.display}) + (${rFormatted})`;

  const steps = [
    `Step 1 — Identify values: a = ${a.display}, b = ${b.display}`,
    `Step 2 — Ordinary division: ${a.display} ÷ ${b.display} ≈ ${ordinary}`,
    `Step 3 — Apply floor: ⌊${ordinary}⌋ = ${qFormatted}`,
    `Step 4 — Remainder: r = a − q·b = ${a.display} − (${qFormatted})×(${b.display}) = ${rFormatted}`,
    `Step 5 — Identity check: ${identityFormatted}`,
  ];

  if (trunc !== qFormatted) {
    steps.push(
      `Note — Truncation toward zero would give ${trunc}, but floor is ${qFormatted}`,
    );
  }

  return {
    aFormatted: a.display,
    bFormatted: b.display,
    quotientFormatted: qFormatted,
    remainderFormatted: rFormatted,
    ordinaryFormatted: ordinary,
    truncFormatted: trunc,
    identityFormatted,
    usedIntegerPath,
    isExactDivision,
    primaryResult: `${a.display} // ${b.display} = ${qFormatted}`,
    steps,
    secondaryLines: [
      `Quotient q = ${qFormatted}`,
      `Remainder r = ${rFormatted}`,
      `Ordinary ≈ ${ordinary}`,
      usedIntegerPath ? 'Exact integer floor path' : 'Scaled decimal floor path',
    ],
    explanation: isExactDivision
      ? 'Exact floor division — remainder is 0.'
      : 'Floor quotient with nonzero remainder; a = q·b + r.',
  };
}

export function formatResultSummary(
  result: FloorDivisionResult,
  pageUrl: string,
): string {
  return `${result.primaryResult}\n${result.identityFormatted}\n${pageUrl}`;
}
