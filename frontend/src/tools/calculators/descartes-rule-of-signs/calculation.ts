/**
 * Descartes' Rule of Signs — pure engine (no React / I/O).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type DescartesRuleOfSignsResult,
  type RootCombination,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

const SNAP = 1e12;
const EPS = 1e-14;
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
  const n = snap(value);
  if (Object.is(n, -0) || n === 0) return '0';
  const abs = Math.abs(n);
  if (Number.isInteger(abs) || Math.abs(abs - Math.round(abs)) < 1e-10) {
    return String(Math.round(n));
  }
  return n.toFixed(6).replace(/\.?0+$/, '') || '0';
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

/** Ascending coeffs → descending display. */
export function formatPolynomial(coeffs: readonly number[]): string {
  const trimmed = [...coeffs.map(snap)];
  while (trimmed.length > 1 && Math.abs(trimmed[trimmed.length - 1]!) < EPS) {
    trimmed.pop();
  }
  if (trimmed.every((c) => Math.abs(c) < EPS)) return '0';

  const parts: string[] = [];
  for (let i = trimmed.length - 1; i >= 0; i--) {
    const c = trimmed[i]!;
    if (Math.abs(c) < EPS) continue;
    const abs = Math.abs(c);
    const body = powerSuffix(i);
    let term: string;
    if (i === 0) term = formatCoeff(abs);
    else if (abs === 1) term = body;
    else term = `${formatCoeff(abs)}${body}`;
    if (parts.length === 0) parts.push(c < 0 ? `−${term}` : term);
    else parts.push(c < 0 ? `− ${term}` : `+ ${term}`);
  }
  return parts.join(' ') || '0';
}

export function getDegree(coeffs: readonly number[]): number {
  let d = coeffs.length - 1;
  while (d > 0 && Math.abs(coeffs[d]!) < EPS) d--;
  return d;
}

/** Sign of nonzero coeff: +1 or −1. */
export function signOf(n: number): 1 | -1 {
  return n < 0 ? -1 : 1;
}

/** Count sign changes among consecutive nonzero coefficients (ascending or any order as given). */
export function countSignChanges(coeffs: readonly number[]): number {
  const nonzero = coeffs.filter((c) => Math.abs(c) >= EPS).map(signOf);
  let changes = 0;
  for (let i = 1; i < nonzero.length; i++) {
    if (nonzero[i] !== nonzero[i - 1]) changes++;
  }
  return changes;
}

/** P(−x): multiply a_k by (−1)^k. */
export function negatePolynomial(coeffs: readonly number[]): number[] {
  return coeffs.map((c, k) => snap(k % 2 === 0 ? c : -c));
}

/** Possible counts: s, s−2, … ≥ 0. */
export function possibleRootCounts(signChanges: number): number[] {
  const out: number[] = [];
  for (let k = signChanges; k >= 0; k -= 2) out.push(k);
  return out;
}

export function zeroMultiplicity(coeffs: readonly number[]): number {
  let m = 0;
  while (m < coeffs.length && Math.abs(coeffs[m]!) < EPS) m++;
  return m;
}

export function buildCombinations(
  possiblePositive: readonly number[],
  possibleNegative: readonly number[],
  zero: number,
): RootCombination[] {
  const rows: RootCombination[] = [];
  for (const positive of possiblePositive) {
    for (const negative of possibleNegative) {
      rows.push({
        positive,
        negative,
        zero,
        totalReal: positive + negative + zero,
      });
    }
  }
  return rows.sort(
    (a, b) =>
      b.totalReal - a.totalReal ||
      b.positive - a.positive ||
      b.negative - a.negative,
  );
}

export function analyzeDescartes(
  coeffsIn: readonly number[],
): DescartesRuleOfSignsResult {
  const coeffs = coeffsIn.map(snap);
  const degree = getDegree(coeffs);
  const trimmed = coeffs.slice(0, degree + 1);
  const negCoeffs = negatePolynomial(trimmed);
  const positiveSignChanges = countSignChanges(trimmed);
  const negativeSignChanges = countSignChanges(negCoeffs);
  const possiblePositive = possibleRootCounts(positiveSignChanges);
  const possibleNegative = possibleRootCounts(negativeSignChanges);
  const zero = zeroMultiplicity(trimmed);
  const combinations = buildCombinations(
    possiblePositive,
    possibleNegative,
    zero,
  );
  const maxPositive = possiblePositive[0] ?? 0;
  const maxNegative = possibleNegative[0] ?? 0;
  const maxReal = Math.min(degree, maxPositive + maxNegative + zero);
  const minNonReal = Math.max(0, degree - maxReal);

  const formattedP = formatPolynomial(trimmed);
  const formattedNegP = formatPolynomial(negCoeffs);

  const nonzeroPos = trimmed
    .filter((c) => Math.abs(c) >= EPS)
    .map((c) => (c < 0 ? '−' : '+'))
    .join(' ');
  const nonzeroNeg = negCoeffs
    .filter((c) => Math.abs(c) >= EPS)
    .map((c) => (c < 0 ? '−' : '+'))
    .join(' ');

  const steps = [
    `Step 1: P(x) = ${formattedP}`,
    `Step 2: Degree n = ${degree}; coefficients (ascending): ${trimmed.map(formatCoeff).join(', ')}`,
    `Step 3: Nonzero signs in P(x): ${nonzeroPos || '(none)'}`,
    `Step 4: Sign changes in P(x) = ${positiveSignChanges} → possible positive roots: ${possiblePositive.join(' or ') || '0'}`,
    `Step 5: P(−x) = ${formattedNegP}`,
    `Step 6: Nonzero signs in P(−x): ${nonzeroNeg || '(none)'}`,
    `Step 7: Sign changes in P(−x) = ${negativeSignChanges} → possible negative roots: ${possibleNegative.join(' or ') || '0'}`,
    `Step 8: Multiplicity of root 0 = ${zero}`,
    `Step 9: Valid (±,0) combinations listed in results`,
    `Step 10: Max real roots ≤ ${maxReal}; min non-real roots ≥ ${minNonReal}`,
  ];

  return {
    degree,
    coeffs: trimmed,
    formattedP,
    formattedNegP,
    negCoeffs,
    positiveSignChanges,
    negativeSignChanges,
    possiblePositive,
    possibleNegative,
    zeroMultiplicity: zero,
    combinations,
    maxPositive,
    maxNegative,
    maxReal,
    minNonReal,
    steps,
    secondaryLines: [
      `P(x) = ${formattedP}`,
      `P(−x) = ${formattedNegP}`,
      `Positive sign changes: ${positiveSignChanges}`,
      `Possible positive: ${possiblePositive.join(', ')}`,
      `Negative sign changes: ${negativeSignChanges}`,
      `Possible negative: ${possibleNegative.join(', ')}`,
      `Zero multiplicity: ${zero}`,
      `Min non-real roots: ${minNonReal}`,
    ],
    explanation: `P(x) may have ${possiblePositive.join(' or ')} positive and ${possibleNegative.join(' or ')} negative real roots${zero > 0 ? ` (plus zero with multiplicity ${zero})` : ''}. Minimum non-real roots: ${minNonReal}.`,
  };
}

export function formatResultSummary(
  result: DescartesRuleOfSignsResult,
  pageUrl: string,
): string {
  return [result.explanation, ...result.secondaryLines, ...result.steps, pageUrl]
    .filter(Boolean)
    .join('\n');
}
