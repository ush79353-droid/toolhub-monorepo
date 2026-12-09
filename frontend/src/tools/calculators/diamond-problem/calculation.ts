/**
 * Diamond problem — pure engine (no React / I/O).
 */

import {
  DISCLAIMER,
  MODE_LABELS,
  MODEL_NOTE,
  type DiamondMode,
  type DiamondProblemResult,
  type KnownSecondary,
} from './types';

export { DISCLAIMER, MODEL_NOTE, MODE_LABELS };

const SNAP = 1e12;
const EPS = 1e-10;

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

export function calculateProduct(a: number, b: number): number {
  return snap(a * b);
}

export function calculateSum(a: number, b: number): number {
  return snap(a + b);
}

export function calculateDiscriminant(sum: number, product: number): number {
  return snap(sum * sum - 4 * product);
}

export type SolveOutcome =
  | { ok: true; result: DiamondProblemResult }
  | { ok: false; error: string };

function pack(
  mode: DiamondMode,
  a: number,
  b: number,
  steps: string[],
  extras?: {
    discriminant?: number | null;
    equation?: string | null;
    noReal?: boolean;
  },
): DiamondProblemResult {
  const product = calculateProduct(a, b);
  const sum = calculateSum(a, b);
  const fa = formatNum(a);
  const fb = formatNum(b);
  const fp = formatNum(product);
  const fs = formatNum(sum);
  return {
    mode,
    factorA: a,
    factorB: b,
    product,
    sum,
    discriminant: extras?.discriminant ?? null,
    isRepeated: Math.abs(a - b) < EPS,
    noRealSolution: extras?.noReal ?? false,
    formattedA: fa,
    formattedB: fb,
    formattedProduct: fp,
    formattedSum: fs,
    equation: extras?.equation ?? null,
    steps,
    secondaryLines: [
      `Mode: ${MODE_LABELS[mode]}`,
      `Factor A = ${fa}`,
      `Factor B = ${fb}`,
      `Product = ${fp}`,
      `Sum = ${fs}`,
    ],
    explanation: `Factors ${fa} and ${fb}: product ${fp}, sum ${fs}.`,
  };
}

export function solveTwoFactors(a: number, b: number): SolveOutcome {
  const product = calculateProduct(a, b);
  const sum = calculateSum(a, b);
  const steps = [
    `Step 1: Factor A = ${formatNum(a)}`,
    `Step 2: Factor B = ${formatNum(b)}`,
    `Step 3: Product = A × B = ${formatNum(product)}`,
    `Step 4: Sum = A + B = ${formatNum(sum)}`,
    'Step 5: Fill the diamond (product top, sum bottom)',
  ];
  return { ok: true, result: pack('two-factors', a, b, steps) };
}

export function solveOneFactor(
  known: number,
  secondary: KnownSecondary,
  value: number,
): SolveOutcome {
  if (secondary === 'product') {
    if (Math.abs(known) < EPS) {
      return {
        ok: false,
        error: 'Cannot divide by zero — known factor cannot be 0 when product is given.',
      };
    }
    const missing = snap(value / known);
    const steps = [
      `Step 1: Known factor = ${formatNum(known)}`,
      `Step 2: Product = ${formatNum(value)}`,
      `Step 3: Missing factor = Product ÷ known = ${formatNum(missing)}`,
      `Step 4: Sum = ${formatNum(known)} + ${formatNum(missing)} = ${formatNum(known + missing)}`,
      'Step 5: Verify product and fill the diamond',
    ];
    return { ok: true, result: pack('one-factor', known, missing, steps) };
  }
  const missing = snap(value - known);
  const steps = [
    `Step 1: Known factor = ${formatNum(known)}`,
    `Step 2: Sum = ${formatNum(value)}`,
    `Step 3: Missing factor = Sum − known = ${formatNum(missing)}`,
    `Step 4: Product = ${formatNum(known)} × ${formatNum(missing)} = ${formatNum(known * missing)}`,
    'Step 5: Verify sum and fill the diamond',
  ];
  return { ok: true, result: pack('one-factor', known, missing, steps) };
}

export function solveProductSum(product: number, sum: number): SolveOutcome {
  const D = calculateDiscriminant(sum, product);
  const equation = `t² − (${formatNum(sum)})t + (${formatNum(product)}) = 0`;
  if (D < -EPS) {
    const steps = [
      `Step 1: Product P = ${formatNum(product)}, Sum S = ${formatNum(sum)}`,
      `Step 2: Solve t² − St + P = 0 → ${equation}`,
      `Step 3: Discriminant D = S² − 4P = ${formatNum(D)} < 0`,
      'Step 4: No real-number factor pair exists',
    ];
    return {
      ok: true,
      result: {
        mode: 'product-sum',
        factorA: NaN,
        factorB: NaN,
        product,
        sum,
        discriminant: D,
        isRepeated: false,
        noRealSolution: true,
        formattedA: '—',
        formattedB: '—',
        formattedProduct: formatNum(product),
        formattedSum: formatNum(sum),
        equation,
        steps,
        secondaryLines: [
          `Mode: ${MODE_LABELS['product-sum']}`,
          `Product = ${formatNum(product)}`,
          `Sum = ${formatNum(sum)}`,
          `D = ${formatNum(D)}`,
          'No real factor pair',
        ],
        explanation: `No real factors: D = ${formatNum(D)} < 0.`,
      },
    };
  }
  const sqrtD = Math.sqrt(Math.max(0, D));
  const a = snap((sum + sqrtD) / 2);
  const b = snap((sum - sqrtD) / 2);
  // Prefer smaller absolute first for consistency when ordering
  const [fa, fb] =
    a <= b || Math.abs(a - b) < EPS ? [a, b] : [b, a];
  const steps = [
    `Step 1: Product P = ${formatNum(product)}, Sum S = ${formatNum(sum)}`,
    `Step 2: Equation ${equation}`,
    `Step 3: D = S² − 4P = ${formatNum(D)}`,
    `Step 4: t = (S ± √D)/2 → ${formatNum(fa)} and ${formatNum(fb)}`,
    `Step 5: Verify product ${formatNum(fa * fb)} and sum ${formatNum(fa + fb)}`,
    'Step 6: Fill the diamond',
  ];
  return {
    ok: true,
    result: pack('product-sum', fa, fb, steps, {
      discriminant: D,
      equation,
    }),
  };
}

export function formatResultSummary(
  result: DiamondProblemResult,
  pageUrl: string,
): string {
  return [
    result.explanation,
    ...result.secondaryLines,
    ...result.steps,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
