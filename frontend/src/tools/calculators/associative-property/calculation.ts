/**
 * Associative property — independent LHS / RHS for + and ×.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type AssociativeOp,
  type AssociativeResult,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

const MAX_ABS = 1e15;
const MAX_SCALE = 12;
const EQ_TOL = 1e-10;

export function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  if (!/^-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(t)) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  if (Math.abs(n) > MAX_ABS) return null;
  return n;
}

export function decimalScale(raw: string): number {
  const t = raw.trim().replace(/,/g, '').toLowerCase();
  if (t.includes('e')) {
    const [mant = '', expStr = '0'] = t.split('e');
    const exp = Number(expStr);
    const frac = (mant.split('.')[1] ?? '').length;
    return Math.max(0, Math.min(MAX_SCALE, frac - exp));
  }
  const i = t.indexOf('.');
  if (i < 0) return 0;
  return Math.min(MAX_SCALE, t.length - i - 1);
}

export function formatNum(n: number): string {
  if (!Number.isFinite(n)) return '';
  const normalized = Object.is(n, -0) ? 0 : n;
  if (Number.isInteger(normalized)) return String(normalized);
  return normalized
    .toFixed(MAX_SCALE)
    .replace(/(\.\d*?[1-9])0+$/, '$1')
    .replace(/\.0+$/, '');
}

export function addNumbers(
  a: number,
  b: number,
  scaleA = 0,
  scaleB = 0,
): number | null {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
  const scale = Math.min(MAX_SCALE, Math.max(scaleA, scaleB, 0));
  const factor = 10 ** scale;
  const sumInt = Math.round(a * factor) + Math.round(b * factor);
  const sum = sumInt / factor;
  if (!Number.isFinite(sum)) return null;
  return Object.is(sum, -0) ? 0 : sum;
}

export function multiplyNumbers(
  a: number,
  b: number,
  scaleA = 0,
  scaleB = 0,
): number | null {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
  const sA = Math.min(MAX_SCALE, Math.max(scaleA, 0));
  const sB = Math.min(MAX_SCALE, Math.max(scaleB, 0));
  const fA = 10 ** sA;
  const fB = 10 ** sB;
  const product = (Math.round(a * fA) * Math.round(b * fB)) / (fA * fB);
  if (!Number.isFinite(product)) return null;
  return Object.is(product, -0) ? 0 : product;
}

function scaleOf(n: number): number {
  if (!Number.isFinite(n) || Number.isInteger(n)) return 0;
  const s = formatNum(n);
  const i = s.indexOf('.');
  return i < 0 ? 0 : Math.min(MAX_SCALE, s.length - i - 1);
}

export function calculateAdditionLHS(
  a: number,
  b: number,
  c: number,
  sa: number,
  sb: number,
  sc: number,
): { inner: number; result: number } | null {
  const inner = addNumbers(a, b, sa, sb);
  if (inner == null) return null;
  const result = addNumbers(inner, c, scaleOf(inner), sc);
  if (result == null) return null;
  return { inner, result };
}

export function calculateAdditionRHS(
  a: number,
  b: number,
  c: number,
  sa: number,
  sb: number,
  sc: number,
): { inner: number; result: number } | null {
  const inner = addNumbers(b, c, sb, sc);
  if (inner == null) return null;
  const result = addNumbers(a, inner, sa, scaleOf(inner));
  if (result == null) return null;
  return { inner, result };
}

export function calculateMultiplicationLHS(
  a: number,
  b: number,
  c: number,
  sa: number,
  sb: number,
  sc: number,
): { inner: number; result: number } | null {
  const inner = multiplyNumbers(a, b, sa, sb);
  if (inner == null) return null;
  const result = multiplyNumbers(inner, c, scaleOf(inner), sc);
  if (result == null) return null;
  return { inner, result };
}

export function calculateMultiplicationRHS(
  a: number,
  b: number,
  c: number,
  sa: number,
  sb: number,
  sc: number,
): { inner: number; result: number } | null {
  const inner = multiplyNumbers(b, c, sb, sc);
  if (inner == null) return null;
  const result = multiplyNumbers(a, inner, sa, scaleOf(inner));
  if (result == null) return null;
  return { inner, result };
}

export function buildAssociativeResult(
  operation: AssociativeOp,
  a: number,
  b: number,
  c: number,
  aRaw: string,
  bRaw: string,
  cRaw: string,
): AssociativeResult | null {
  const sa = decimalScale(aRaw);
  const sb = decimalScale(bRaw);
  const sc = decimalScale(cRaw);

  const left =
    operation === 'addition'
      ? calculateAdditionLHS(a, b, c, sa, sb, sc)
      : calculateMultiplicationLHS(a, b, c, sa, sb, sc);
  const right =
    operation === 'addition'
      ? calculateAdditionRHS(a, b, c, sa, sb, sc)
      : calculateMultiplicationRHS(a, b, c, sa, sb, sc);

  if (!left || !right) return null;

  const fa = formatNum(a);
  const fb = formatNum(b);
  const fc = formatNum(c);
  const fLhs = formatNum(left.result);
  const fRhs = formatNum(right.result);
  const fInnerL = formatNum(left.inner);
  const fInnerR = formatNum(right.inner);

  const opSym = operation === 'addition' ? '+' : '×';
  const propertyFormula =
    operation === 'addition'
      ? '(a + b) + c = a + (b + c)'
      : '(a × b) × c = a × (b × c)';
  const lhsExpression = `(${fa} ${opSym} ${fb}) ${opSym} ${fc}`;
  const rhsExpression = `${fa} ${opSym} (${fb} ${opSym} ${fc})`;

  const difference = Math.abs(left.result - right.result);
  const equal = difference <= EQ_TOL;

  const steps = [
    `Step 1 — Write the property: ${propertyFormula}`,
    `Step 2 — Substitute: ${lhsExpression} ≟ ${rhsExpression}`,
    `Step 3 — LHS: (${fa} ${opSym} ${fb}) = ${fInnerL}, then ${fInnerL} ${opSym} ${fc} = ${fLhs}`,
    `Step 4 — RHS: (${fb} ${opSym} ${fc}) = ${fInnerR}, then ${fa} ${opSym} ${fInnerR} = ${fRhs}`,
    `Step 5 — Compare: ${fLhs} ${equal ? '=' : '≠'} ${fRhs} · |LHS − RHS| = ${formatNum(difference)}`,
    equal
      ? `Step 6 — Associative property of ${operation} verified.`
      : `Step 6 — Results differ (unexpected for + / × with finite reals).`,
  ];

  return {
    operation,
    a,
    b,
    c,
    formattedA: fa,
    formattedB: fb,
    formattedC: fc,
    lhsInner: left.inner,
    lhs: left.result,
    rhsInner: right.inner,
    rhs: right.result,
    formattedLhs: fLhs,
    formattedRhs: fRhs,
    difference,
    equal,
    lhsExpression,
    rhsExpression,
    propertyFormula,
    primaryResult: equal
      ? `Equal results: LHS = RHS = ${fLhs}`
      : `LHS = ${fLhs}, RHS = ${fRhs}`,
    steps,
    secondaryLines: [
      `Operation: ${operation}`,
      `a = ${fa}, b = ${fb}, c = ${fc}`,
      `LHS ${lhsExpression} = ${fLhs}`,
      `RHS ${rhsExpression} = ${fRhs}`,
      `|LHS − RHS| = ${formatNum(difference)}`,
      equal ? 'Associative property verified' : 'Not equal',
    ],
    explanation: equal
      ? 'The results are equal. This confirms the associative property for the selected operation and numbers.'
      : 'The left-hand and right-hand sides differ.',
  };
}

export function formatResultSummary(
  result: AssociativeResult,
  pageUrl: string,
): string {
  return [
    result.primaryResult,
    ...result.secondaryLines,
    ...result.steps,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
