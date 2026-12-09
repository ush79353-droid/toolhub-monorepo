/**
 * Adding / subtracting polynomials — pure engine (no React / I/O).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type AddingSubtractingPolynomialsResult,
  type PolyOperation,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

const SNAP = 1e12;
const SUPERSCRIPTS: Record<number, string> = {
  0: '⁰',
  1: '¹',
  2: '²',
  3: '³',
  4: '⁴',
  5: '⁵',
  6: '⁶',
  7: '⁷',
  8: '⁸',
  9: '⁹',
};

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

export function formatCoeff(value: number): string {
  if (!Number.isFinite(value)) return '';
  const n = snap(value);
  if (Object.is(n, -0) || n === 0) return '0';
  const abs = Math.abs(n);
  if (Number.isInteger(abs) || Math.abs(abs - Math.round(abs)) < 1e-10) {
    return String(Math.round(n));
  }
  const fixed = n.toFixed(6).replace(/\.?0+$/, '');
  return fixed || '0';
}

function powerSuffix(power: number): string {
  if (power === 0) return '';
  if (power === 1) return 'x';
  const digits = String(power)
    .split('')
    .map((d) => SUPERSCRIPTS[Number(d)] ?? d)
    .join('');
  return `x${digits}`;
}

/** Ascending coeffs → simplified descending display string. */
export function formatPolynomial(coeffs: readonly number[]): string {
  const trimmed = trimLeadingZeros(coeffs.map(snap));
  if (trimmed.length === 0 || trimmed.every((c) => c === 0)) return '0';

  const parts: string[] = [];
  for (let i = trimmed.length - 1; i >= 0; i--) {
    const c = trimmed[i]!;
    if (c === 0) continue;
    const abs = Math.abs(c);
    const body = powerSuffix(i);
    let term: string;
    if (i === 0) {
      term = formatCoeff(abs);
    } else if (abs === 1) {
      term = body;
    } else {
      term = `${formatCoeff(abs)}${body}`;
    }
    if (parts.length === 0) {
      parts.push(c < 0 ? `−${term}` : term);
    } else {
      parts.push(c < 0 ? `− ${term}` : `+ ${term}`);
    }
  }
  return parts.join(' ') || '0';
}

export function trimLeadingZeros(coeffs: readonly number[]): number[] {
  const out = coeffs.map(snap);
  while (out.length > 1 && out[out.length - 1] === 0) out.pop();
  if (out.length === 0 || out.every((c) => c === 0)) return [0];
  return out;
}

export function getPolynomialDegree(coeffs: readonly number[]): number {
  const t = trimLeadingZeros(coeffs);
  if (t.length === 1 && t[0] === 0) return -1; // zero polynomial
  return t.length - 1;
}

export function addPolynomials(
  p: readonly number[],
  q: readonly number[],
): number[] {
  const n = Math.max(p.length, q.length);
  const out = Array.from({ length: n }, (_, i) =>
    snap((p[i] ?? 0) + (q[i] ?? 0)),
  );
  return trimLeadingZeros(out);
}

export function subtractPolynomials(
  p: readonly number[],
  q: readonly number[],
): number[] {
  const n = Math.max(p.length, q.length);
  const out = Array.from({ length: n }, (_, i) =>
    snap((p[i] ?? 0) - (q[i] ?? 0)),
  );
  return trimLeadingZeros(out);
}

export function stringsToCoeffs(raw: readonly string[]): {
  coeffs: number[];
  invalidIndex: number | null;
  allBlank: boolean;
} {
  let allBlank = true;
  const coeffs: number[] = [];
  let invalidIndex: number | null = null;
  for (let i = 0; i < raw.length; i++) {
    const s = raw[i] ?? '';
    if (s.trim()) allBlank = false;
    if (!s.trim()) {
      coeffs.push(0);
      continue;
    }
    const n = parseNumber(s);
    if (n == null) {
      invalidIndex = i;
      coeffs.push(0);
    } else {
      coeffs.push(snap(n));
    }
  }
  return { coeffs, invalidIndex, allBlank };
}

export function buildPolynomialResult(args: {
  operation: PolyOperation;
  coeffsP: readonly number[];
  coeffsQ: readonly number[];
}): AddingSubtractingPolynomialsResult {
  const { operation, coeffsP, coeffsQ } = args;
  const coeffs =
    operation === 'add'
      ? addPolynomials(coeffsP, coeffsQ)
      : subtractPolynomials(coeffsP, coeffsQ);

  const formatted = formatPolynomial(coeffs);
  const formattedP = formatPolynomial(coeffsP);
  const formattedQ = formatPolynomial(coeffsQ);
  const opSym = operation === 'add' ? '+' : '−';
  const expression = `P(x) ${opSym} Q(x) = ${formatted}`;
  const degree = getPolynomialDegree(coeffs);

  return {
    operation,
    coeffs,
    degree,
    formatted,
    formattedP,
    formattedQ,
    expression,
    secondaryLines: [
      `P(x) = ${formattedP}`,
      `Q(x) = ${formattedQ}`,
      `${operation === 'add' ? 'Sum' : 'Difference'}: ${formatted}`,
      degree < 0 ? 'Degree: undefined (zero polynomial)' : `Degree: ${degree}`,
    ],
    steps: [
      `Step 1: P(x) = ${formattedP}`,
      `Step 2: Q(x) = ${formattedQ}`,
      `Step 3: Combine like terms for P(x) ${opSym} Q(x)`,
      `Step 4: Result = ${formatted}`,
    ],
    explanation:
      operation === 'add'
        ? `P(x) + Q(x) = ${formatted}`
        : `P(x) − Q(x) = ${formatted}`,
  };
}

export function formatResultSummary(
  result: AddingSubtractingPolynomialsResult,
  pageUrl: string,
): string {
  return [
    result.expression,
    ...result.secondaryLines,
    ...result.steps,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}

/** Template like a₃x³+a₂x²+a₁x+a₀ for display. */
export function polynomialTemplate(
  letter: 'a' | 'b',
  degree: number,
): string {
  if (degree < 0) return `${letter}₀`;
  const parts: string[] = [];
  for (let i = degree; i >= 0; i--) {
    const sub = String(i)
      .split('')
      .map((d) =>
        ({
          '0': '₀',
          '1': '₁',
          '2': '₂',
          '3': '₃',
          '4': '₄',
          '5': '₅',
          '6': '₆',
          '7': '₇',
          '8': '₈',
          '9': '₉',
        })[d] ?? d,
      )
      .join('');
    const coeff = `${letter}${sub}`;
    if (i === 0) parts.push(coeff);
    else if (i === 1) parts.push(`${coeff}x`);
    else parts.push(`${coeff}${powerSuffix(i)}`);
  }
  return parts.join('+');
}

export function coeffLabel(letter: 'a' | 'b', power: number): string {
  const sub = String(power)
    .split('')
    .map(
      (d) =>
        ({
          '0': '₀',
          '1': '₁',
          '2': '₂',
          '3': '₃',
          '4': '₄',
          '5': '₅',
          '6': '₆',
          '7': '₇',
          '8': '₈',
          '9': '₉',
        })[d] ?? d,
    )
    .join('');
  return `${letter}${sub}`;
}
