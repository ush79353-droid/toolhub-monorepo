/**
 * Complex conjugate — pure engine (no React / I/O).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type ComplexConjugateResult,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

const SNAP = 1e12;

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

export function formatNum(n: number): string {
  const v = snap(n);
  if (Object.is(v, -0) || v === 0) return '0';
  if (Number.isInteger(v)) return String(v);
  const s = v.toPrecision(12).replace(/\.?0+$/, '');
  return s || '0';
}

/** Format a+bi without negative zero; omit +0i / 0+ as appropriate. */
export function formatComplex(real: number, imag: number): string {
  const a = snap(real);
  const b = snap(imag);
  if (b === 0) return formatNum(a);
  if (a === 0) {
    if (b === 1) return 'i';
    if (b === -1) return '−i';
    return b < 0 ? `−${formatNum(Math.abs(b))}i` : `${formatNum(b)}i`;
  }
  const imagAbs = formatNum(Math.abs(b));
  const imagPart =
    Math.abs(b) === 1 ? 'i' : `${imagAbs}i`;
  if (b < 0) return `${formatNum(a)} − ${imagPart}`;
  return `${formatNum(a)} + ${imagPart}`;
}

export function calculateComplexConjugate(
  real: number,
  imag: number,
): { real: number; imag: number } {
  return { real: snap(real), imag: snap(-imag) };
}

export function calculateComplexModulus(real: number, imag: number): number {
  return snap(Math.hypot(real, imag));
}

export function buildComplexConjugateResult(
  real: number,
  imag: number,
): ComplexConjugateResult {
  const a = snap(real);
  const b = snap(imag);
  const conj = calculateComplexConjugate(a, b);
  const modulus = calculateComplexModulus(a, b);
  const formattedZ = formatComplex(a, b);
  const formattedConj = formatComplex(conj.real, conj.imag);
  const product = snap(a * a + b * b);

  const steps = [
    `Step 1: Write z = ${formattedZ}`,
    `Step 2: Real part a = ${formatNum(a)} (unchanged)`,
    `Step 3: Imaginary part b = ${formatNum(b)} → reverse sign → ${formatNum(conj.imag)}`,
    `Step 4: Conjugate z̄ = ${formattedConj}`,
    `Step 5: Check z · z̄ = a² + b² = ${formatNum(product)}`,
  ];

  return {
    real: a,
    imag: b,
    conjReal: conj.real,
    conjImag: conj.imag,
    formattedZ,
    formattedConj,
    sum: formatComplex(snap(a + conj.real), snap(b + conj.imag)), // = 2a
    difference: formatComplex(snap(a - conj.real), snap(b - conj.imag)), // = 2bi
    product: formatNum(product),
    modulus,
    formattedModulus: formatNum(modulus),
    steps,
    secondaryLines: [
      `z = ${formattedZ}`,
      `z̄ = ${formattedConj}`,
      `z + z̄ = ${formatNum(snap(2 * a))}`,
      `z − z̄ = ${formatComplex(0, snap(2 * b))}`,
      `z · z̄ = ${formatNum(product)}`,
      `|z| = ${formatNum(modulus)}`,
    ],
    explanation: `The conjugate of ${formattedZ} is ${formattedConj} (reflection across the real axis).`,
  };
}

export function formatResultSummary(
  result: ComplexConjugateResult,
  pageUrl: string,
): string {
  return [
    `z = ${result.formattedZ}`,
    `conjugate = ${result.formattedConj}`,
    result.explanation,
    ...result.secondaryLines,
    ...result.steps,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
