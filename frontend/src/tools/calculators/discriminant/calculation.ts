/**
 * Discriminant / quadratic roots / vertex / axis — pure engine.
 */

import {
  DISCLAIMER,
  MODE_LABELS,
  MODEL_NOTE,
  type DiscriminantMode,
  type DiscriminantResult,
  type RootNature,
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
  const neg = v < 0;
  const abs = Math.abs(v);
  let body: string;
  if (Number.isInteger(abs)) body = String(abs);
  else {
    body = abs.toPrecision(12).replace(/\.?0+$/, '') || '0';
  }
  return neg ? `−${body}` : body;
}

function term(coeff: number, mono: string, first: boolean): string {
  if (Math.abs(coeff) < EPS) return '';
  const abs = Math.abs(coeff);
  const body =
    mono === ''
      ? formatNum(abs)
      : abs === 1
        ? mono
        : `${formatNum(abs)}${mono}`;
  if (first) return coeff < 0 ? `−${body}` : body;
  return coeff < 0 ? ` − ${body}` : ` + ${body}`;
}

export function formatQuadratic(a: number, b: number, c: number): string {
  const parts = [
    term(a, 'x²', true),
    term(b, 'x', false),
    term(c, '', false),
  ].filter(Boolean);
  return `${parts.join('') || '0'} = 0`;
}

export function calculateDiscriminant(a: number, b: number, c: number): number {
  return snap(b * b - 4 * a * c);
}

export function classifyRoots(D: number): RootNature {
  if (D > EPS) return 'two-distinct-real';
  if (Math.abs(D) <= EPS) return 'repeated-real';
  return 'complex';
}

function natureLabel(n: RootNature): string {
  switch (n) {
    case 'two-distinct-real':
      return 'Two distinct real roots (D > 0)';
    case 'repeated-real':
      return 'Two equal real roots (D = 0)';
    case 'complex':
      return 'Two complex conjugate roots (D < 0)';
  }
}

export function formatComplex(re: number, im: number): string {
  const a = Math.abs(re) < EPS ? 0 : snap(re);
  const b = Math.abs(im) < EPS ? 0 : snap(im);
  if (b === 0) return formatNum(a);
  if (a === 0) {
    if (Math.abs(b - 1) < EPS) return 'i';
    if (Math.abs(b + 1) < EPS) return '−i';
    return b < 0 ? `−${formatNum(Math.abs(b))}i` : `${formatNum(b)}i`;
  }
  const imagAbs = formatNum(Math.abs(b));
  const imagPart = Math.abs(Math.abs(b) - 1) < EPS ? 'i' : `${imagAbs}i`;
  return b < 0 ? `${formatNum(a)} − ${imagPart}` : `${formatNum(a)} + ${imagPart}`;
}

export function calculateRoots(
  a: number,
  b: number,
  c: number,
): { root1: string; root2: string | null; nature: RootNature; D: number } {
  const D = calculateDiscriminant(a, b, c);
  const nature = classifyRoots(D);
  const h = snap(-b / (2 * a));

  if (nature === 'repeated-real') {
    return { root1: formatNum(h), root2: formatNum(h), nature, D };
  }
  if (nature === 'two-distinct-real') {
    const sqrtD = Math.sqrt(D);
    const x1 = snap((-b + sqrtD) / (2 * a));
    const x2 = snap((-b - sqrtD) / (2 * a));
    const [lo, hi] = x1 <= x2 ? [x1, x2] : [x2, x1];
    return { root1: formatNum(lo), root2: formatNum(hi), nature, D };
  }
  const imag = snap(Math.sqrt(Math.abs(D)) / (2 * Math.abs(a)));
  // Sign of imag part follows ± ; real part is h
  return {
    root1: formatComplex(h, imag),
    root2: formatComplex(h, -imag),
    nature,
    D,
  };
}

export function calculateVertex(
  a: number,
  b: number,
  c: number,
): { h: number; k: number } {
  const D = calculateDiscriminant(a, b, c);
  const h = snap(-b / (2 * a));
  const k = snap(-D / (4 * a)); // equivalent vertex y for y=ax²+bx+c
  void c;
  return { h, k };
}

export function buildDiscriminantResult(
  a: number,
  b: number,
  c: number,
  mode: DiscriminantMode,
): DiscriminantResult {
  const equation = formatQuadratic(a, b, c);
  const D = calculateDiscriminant(a, b, c);
  const { root1, root2, nature } = calculateRoots(a, b, c);
  const { h, k } = calculateVertex(a, b, c);
  const vertexFormatted = `(${formatNum(h)}, ${formatNum(k)})`;
  const axisFormatted = `x = ${formatNum(h)}`;
  const vertexForm = `y = ${formatNum(a)}(x ${h < 0 ? '+' : '−'} ${formatNum(Math.abs(h))})² ${k < 0 ? '−' : '+'} ${formatNum(Math.abs(k))}`;

  const steps = [
    `Step 1: ${equation}`,
    `Step 2: a = ${formatNum(a)}, b = ${formatNum(b)}, c = ${formatNum(c)}`,
    'Step 3: D = b² − 4ac',
    `Step 4: D = (${formatNum(b)})² − 4(${formatNum(a)})(${formatNum(c)})`,
    `Step 5: D = ${formatNum(b * b)} − ${formatNum(4 * a * c)} = ${formatNum(D)}`,
    `Step 6: ${natureLabel(nature)}`,
  ];

  if (mode === 'roots' || mode === 'discriminant') {
    steps.push(
      `Step 7: Roots → ${root1}${root2 != null ? ` and ${root2}` : ''}`,
    );
  }
  if (mode === 'vertex') {
    steps.push(`Step 7: Vertex h = −b/(2a) = ${formatNum(h)}`);
    steps.push(`Step 8: k = −D/(4a) = ${formatNum(k)} → ${vertexFormatted}`);
  }
  if (mode === 'axis') {
    steps.push(`Step 7: Axis of symmetry x = −b/(2a) = ${formatNum(h)}`);
  }

  let primaryResult = `D = ${formatNum(D)}`;
  if (mode === 'roots') {
    primaryResult =
      root2 != null ? `x₁ = ${root1}, x₂ = ${root2}` : `x = ${root1}`;
  } else if (mode === 'vertex') {
    primaryResult = `Vertex ${vertexFormatted}`;
  } else if (mode === 'axis') {
    primaryResult = axisFormatted;
  }

  return {
    mode,
    a,
    b,
    c,
    equation,
    discriminant: D,
    nature,
    natureLabel: natureLabel(nature),
    root1,
    root2,
    vertexH: h,
    vertexK: k,
    vertexFormatted,
    vertexForm,
    axisFormatted,
    primaryResult,
    steps,
    secondaryLines: [
      equation,
      `Mode: ${MODE_LABELS[mode]}`,
      `D = ${formatNum(D)}`,
      natureLabel(nature),
      primaryResult,
    ],
    explanation: `${natureLabel(nature)}. ${primaryResult}.`,
  };
}

export function formatResultSummary(
  result: DiscriminantResult,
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
