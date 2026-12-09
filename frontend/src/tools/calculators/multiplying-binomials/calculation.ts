/**
 * Multiply (a₁x+b₁)(a₂x+b₂) — FOIL + combine like terms.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type FoilStep,
  type MultiplyingBinomialsResult,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

const EPS = 1e-12;
const SNAP = 1e12;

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

export function snap(n: number): number {
  if (!Number.isFinite(n)) return n;
  const v = Math.round(n * SNAP) / SNAP;
  return Object.is(v, -0) ? 0 : v;
}

export function formatNum(n: number): string {
  const v = snap(n);
  if (Object.is(v, -0) || Math.abs(v) < EPS) return '0';
  const neg = v < 0;
  const abs = Math.abs(v);
  let body: string;
  if (Number.isInteger(abs) || Math.abs(abs - Math.round(abs)) < 1e-10) {
    body = String(Math.round(abs));
  } else {
    body = abs.toPrecision(12).replace(/\.?0+$/, '') || '0';
  }
  return neg ? `−${body}` : body;
}

function coeffPrefix(coeff: number, mono: string, first: boolean): string {
  if (Math.abs(coeff) < EPS) return '';
  const abs = Math.abs(coeff);
  let mid: string;
  if (!mono) {
    mid = formatNum(abs);
  } else if (Math.abs(abs - 1) < EPS) {
    mid = mono;
  } else {
    mid = `${formatNum(abs)}${mono}`;
  }
  if (first) return coeff < 0 ? `−${mid}` : mid;
  return coeff < 0 ? ` − ${mid}` : ` + ${mid}`;
}

export function formatBinomial(a: number, b: number): string {
  const t1 = coeffPrefix(a, 'x', true);
  const t2 = coeffPrefix(b, '', !t1);
  return `${t1}${t2}` || '0';
}

export function formatQuadratic(c1: number, c2: number, c3: number): string {
  const t1 = coeffPrefix(c1, 'x²', true);
  const t2 = coeffPrefix(c2, 'x', !t1);
  const t3 = coeffPrefix(c3, '', !(t1 || t2));
  return `${t1}${t2}${t3}` || '0';
}

export function calculateC1(a1: number, a2: number): number {
  return snap(a1 * a2);
}

export function calculateC2(
  a1: number,
  b1: number,
  a2: number,
  b2: number,
): number {
  return snap(a1 * b2 + a2 * b1);
}

export function calculateC3(b1: number, b2: number): number {
  return snap(b1 * b2);
}

function termAx(coeff: number): string {
  if (Math.abs(coeff) < EPS) return '0';
  if (Math.abs(coeff - 1) < EPS) return 'x';
  if (Math.abs(coeff + 1) < EPS) return '−x';
  return `${formatNum(coeff)}x`;
}

export function multiplyBinomials(
  a1: number,
  b1: number,
  a2: number,
  b2: number,
): MultiplyingBinomialsResult {
  const c1 = calculateC1(a1, a2);
  const outer = snap(a1 * b2);
  const inner = snap(a2 * b1);
  const c2 = snap(outer + inner);
  const c3 = calculateC3(b1, b2);

  const firstBinomial = formatBinomial(a1, b1);
  const secondBinomial = formatBinomial(a2, b2);
  const productDisplay = `(${firstBinomial})(${secondBinomial})`;
  const polynomial = formatQuadratic(c1, c2, c3);

  const e1 = coeffPrefix(c1, 'x²', true);
  const e2 = coeffPrefix(outer, 'x', !e1);
  const e3 = coeffPrefix(inner, 'x', !(e1 || e2));
  const e4 = coeffPrefix(c3, '', !(e1 || e2 || e3));
  const expandedClean = [e1, e2, e3, e4].filter(Boolean).join('') || '0';

  const foilSteps: FoilStep[] = [
    {
      label: 'First',
      detail: `${termAx(a1)} × ${termAx(a2)} = ${Math.abs(c1) < EPS ? '0' : coeffPrefix(c1, 'x²', true)}`,
    },
    {
      label: 'Outer',
      detail: `${termAx(a1)} × ${formatNum(b2)} = ${Math.abs(outer) < EPS ? '0' : coeffPrefix(outer, 'x', true)}`,
    },
    {
      label: 'Inner',
      detail: `${formatNum(b1)} × ${termAx(a2)} = ${Math.abs(inner) < EPS ? '0' : coeffPrefix(inner, 'x', true)}`,
    },
    {
      label: 'Last',
      detail: `${formatNum(b1)} × ${formatNum(b2)} = ${formatNum(c3)}`,
    },
    {
      label: 'Combine',
      detail: `${expandedClean} → ${polynomial}`,
    },
  ];

  const steps = [
    `Product: ${productDisplay}`,
    `c₁ = a₁a₂ = ${formatNum(a1)} × ${formatNum(a2)} = ${formatNum(c1)}`,
    `c₂ = a₁b₂ + a₂b₁ = ${formatNum(a1)}×${formatNum(b2)} + ${formatNum(a2)}×${formatNum(b1)} = ${formatNum(c2)}`,
    `c₃ = b₁b₂ = ${formatNum(b1)} × ${formatNum(b2)} = ${formatNum(c3)}`,
    ...foilSteps.map((s) => `${s.label}: ${s.detail}`),
    `Final: ${polynomial}`,
  ];

  return {
    a1,
    b1,
    a2,
    b2,
    c1,
    c2,
    c3,
    formattedC1: formatNum(c1),
    formattedC2: formatNum(c2),
    formattedC3: formatNum(c3),
    firstBinomial,
    secondBinomial,
    productDisplay,
    expandedBeforeCombine: expandedClean,
    polynomial,
    foilSteps,
    primaryResult: polynomial,
    steps,
    secondaryLines: [
      productDisplay,
      `c₁ = ${formatNum(c1)}, c₂ = ${formatNum(c2)}, c₃ = ${formatNum(c3)}`,
      polynomial,
    ],
    explanation: `${productDisplay} = ${polynomial}`,
  };
}

export function formatResultSummary(
  result: MultiplyingBinomialsResult,
  pageUrl: string,
): string {
  return [
    'Multiplying Binomials Calculator',
    result.productDisplay,
    result.polynomial,
    ...result.steps,
    pageUrl,
  ].join('\n');
}
