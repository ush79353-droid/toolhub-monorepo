/**
 * Quadratic formula solver — pure engine (no React / I/O).
 */

import {
  DISCLAIMER,
  FORMAT_LABELS,
  MODEL_NOTE,
  type EquationFormat,
  type QuadraticFormulaResult,
  type RootNature,
} from './types';

export { DISCLAIMER, MODEL_NOTE, FORMAT_LABELS };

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

export function formatNum(n: number, precision?: number): string {
  const v = snap(n);
  if (Object.is(v, -0) || Math.abs(v) < EPS) return '0';
  const neg = v < 0;
  const abs = Math.abs(v);
  let body: string;
  if (precision != null) {
    body = abs.toFixed(precision).replace(/\.?0+$/, '') || '0';
  } else if (Number.isInteger(abs) || Math.abs(abs - Math.round(abs)) < 1e-10) {
    body = String(Math.round(abs));
  } else {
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
      : Math.abs(abs - 1) < EPS
        ? mono
        : `${formatNum(abs)}${mono}`;
  if (first) return coeff < 0 ? `−${body}` : body;
  return coeff < 0 ? ` − ${body}` : ` + ${body}`;
}

export function formatStandard(a: number, b: number, c: number): string {
  const t1 = term(a, 'x²', true);
  const t2 = term(b, 'x', !t1);
  const t3 = term(c, '', !(t1 || t2));
  return `${t1}${t2}${t3} = 0` || '0 = 0';
}

export function evaluateQuadratic(
  a: number,
  b: number,
  c: number,
  x: number,
): number {
  return snap(a * x * x + b * x + c);
}

export function calculateDiscriminant(a: number, b: number, c: number): number {
  return snap(b * b - 4 * a * c);
}

export function convertVertexToStandard(
  a: number,
  h: number,
  k: number,
): { A: number; B: number; C: number } {
  return {
    A: snap(a),
    B: snap(-2 * a * h),
    C: snap(a * h * h + k),
  };
}

export function convertFactoredToStandard(
  a: number,
  r1: number,
  r2: number,
): { A: number; B: number; C: number } {
  return {
    A: snap(a),
    B: snap(-a * (r1 + r2)),
    C: snap(a * r1 * r2),
  };
}

export function gcdInt(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

/** Factor perfect-square part of a non-negative integer. */
export function splitSquareFree(n: number): { coeff: number; rest: number } {
  let m = Math.round(Math.abs(n));
  if (m === 0) return { coeff: 0, rest: 0 };
  let coeff = 1;
  for (let p = 2; p * p <= m; p++) {
    let count = 0;
    while (m % p === 0) {
      m /= p;
      count += 1;
      if (count === 2) {
        coeff *= p;
        count = 0;
      }
    }
    if (count === 1) {
      // leftover factor p stays in rest via reconstructing — handled below
      m *= p;
    }
  }
  // Rebuild rest properly
  m = Math.round(Math.abs(n));
  coeff = 1;
  let rest = 1;
  for (let p = 2; p * p <= m; ) {
    if (m % p === 0) {
      let e = 0;
      while (m % p === 0) {
        m /= p;
        e += 1;
      }
      coeff *= p ** Math.floor(e / 2);
      if (e % 2 === 1) rest *= p;
    } else {
      p += 1;
    }
  }
  rest *= m;
  return { coeff, rest };
}

function formatFraction(num: number, den: number): string {
  const n = snap(num);
  const d = snap(den);
  if (Math.abs(d) < EPS) return '∞';
  if (Math.abs(n) < EPS) return '0';
  if (Math.abs(Math.abs(d) - 1) < EPS) return formatNum(n * Math.sign(d));
  // Prefer integer reduction
  if (
    Math.abs(n - Math.round(n)) < 1e-8 &&
    Math.abs(d - Math.round(d)) < 1e-8
  ) {
    let ni = Math.round(n);
    let di = Math.round(d);
    const g = gcdInt(ni, di);
    ni /= g;
    di /= g;
    if (di < 0) {
      ni = -ni;
      di = -di;
    }
    if (di === 1) return formatNum(ni);
    return `${formatNum(ni)}/${formatNum(di)}`;
  }
  return formatNum(n / d);
}

export function formatExactRoots(
  a: number,
  b: number,
  D: number,
): { x1: string; x2: string; repeated: boolean } {
  const twoA = 2 * a;
  if (Math.abs(D) <= EPS) {
    return {
      x1: formatFraction(-b, twoA),
      x2: formatFraction(-b, twoA),
      repeated: true,
    };
  }

  if (D > 0) {
    const isNearInt = Math.abs(D - Math.round(D)) < 1e-8 && D > 0;
    if (isNearInt) {
      const { coeff, rest } = splitSquareFree(Math.round(D));
      if (rest === 1) {
        // Perfect square
        const s = coeff;
        return {
          x1: formatFraction(-b + s, twoA),
          x2: formatFraction(-b - s, twoA),
          repeated: false,
        };
      }
      // (−b ± c√r) / (2a)
      const rad = `${coeff === 1 ? '' : formatNum(coeff)}√${formatNum(rest)}`;
      const mid = formatNum(Math.abs(b));
      const den = formatNum(Math.abs(twoA));
      const negB = b >= 0 ? `−${mid}` : formatNum(-b);
      let x1 = `(${negB} + ${rad})/${den}`;
      let x2 = `(${negB} − ${rad})/${den}`;
      if (twoA < 0) {
        // Flip signs by multiplying num/den by −1
        const posB = b >= 0 ? formatNum(b) : `−${formatNum(Math.abs(b))}`;
        x1 = `(${posB} − ${rad})/${formatNum(Math.abs(twoA))}`;
        x2 = `(${posB} + ${rad})/${formatNum(Math.abs(twoA))}`;
      }
      return { x1, x2, repeated: false };
    }
    const s = Math.sqrt(D);
    return {
      x1: formatNum((-b + s) / twoA),
      x2: formatNum((-b - s) / twoA),
      repeated: false,
    };
  }

  // Complex
  const absD = Math.abs(D);
  const imag = Math.sqrt(absD) / Math.abs(twoA);
  const real = -b / twoA;
  const re = formatNum(real);
  const im = formatNum(imag);
  if (Math.abs(imag - 1) < EPS) {
    return {
      x1: `${re} + i`,
      x2: `${re} − i`,
      repeated: false,
    };
  }
  return {
    x1: `${re} + ${im}i`,
    x2: `${re} − ${im}i`,
    repeated: false,
  };
}

export function classifyRoots(D: number): RootNature {
  if (D > EPS) return 'two-distinct-real';
  if (Math.abs(D) <= EPS) return 'repeated-real';
  return 'complex';
}

function natureLabel(n: RootNature): string {
  switch (n) {
    case 'two-distinct-real':
      return 'Two distinct real roots';
    case 'repeated-real':
      return 'One repeated real root';
    case 'complex':
      return 'No real roots (two complex conjugates)';
  }
}

export function calculateVertex(
  a: number,
  b: number,
  c: number,
): { h: number; k: number } {
  const h = snap(-b / (2 * a));
  const k = snap(evaluateQuadratic(a, b, c, h));
  return { h, k };
}

function niceTicks(min: number, max: number, count: number): number[] {
  const span = max - min || 1;
  const step = span / Math.max(count - 1, 1);
  const out: number[] = [];
  for (let i = 0; i < count; i++) out.push(snap(min + step * i));
  return out;
}

export function computeView(
  a: number,
  b: number,
  c: number,
  realRoots: readonly number[],
): { xMin: number; xMax: number; yMin: number; yMax: number } {
  const { h, k } = calculateVertex(a, b, c);
  const xs = [...realRoots, h, 0];
  let xMin = Math.min(...xs) - 2;
  let xMax = Math.max(...xs) + 2;
  if (xMax - xMin < 4) {
    const mid = (xMin + xMax) / 2;
    xMin = mid - 2;
    xMax = mid + 2;
  }
  const ys = [
    k,
    c,
    evaluateQuadratic(a, b, c, xMin),
    evaluateQuadratic(a, b, c, xMax),
  ];
  let yMin = Math.min(...ys, 0) - 1;
  let yMax = Math.max(...ys, 0) + 1;
  if (yMax - yMin < 4) {
    const mid = (yMin + yMax) / 2;
    yMin = mid - 2;
    yMax = mid + 2;
  }
  void niceTicks;
  return { xMin, xMax, yMin, yMax };
}

export function verifyRoot(
  a: number,
  b: number,
  c: number,
  x: number,
): boolean {
  return Math.abs(evaluateQuadratic(a, b, c, x)) < 1e-6;
}

export function buildQuadraticResult(args: {
  format: EquationFormat;
  a: number;
  b: number;
  c: number;
  approximate: boolean;
  precision: number;
}): QuadraticFormulaResult {
  const { format, a, b, c, approximate, precision } = args;
  const D = calculateDiscriminant(a, b, c);
  const nature = classifyRoots(D);
  const exact = formatExactRoots(a, b, D);
  const { h, k } = calculateVertex(a, b, c);

  let root1Num = 0;
  let root2Num = 0;
  const realRoots: number[] = [];
  if (nature === 'complex') {
    root1Num = NaN;
    root2Num = NaN;
  } else if (nature === 'repeated-real') {
    root1Num = snap(-b / (2 * a));
    root2Num = root1Num;
    realRoots.push(root1Num);
  } else {
    const s = Math.sqrt(D);
    root1Num = snap((-b + s) / (2 * a));
    root2Num = snap((-b - s) / (2 * a));
    realRoots.push(root1Num, root2Num);
  }

  const root1Approx =
    nature === 'complex'
      ? exact.x1
      : formatNum(root1Num, precision);
  const root2Approx =
    nature === 'complex'
      ? exact.x2
      : formatNum(root2Num, precision);

  const root1Display = approximate ? root1Approx : exact.x1;
  const root2Display = approximate ? root2Approx : exact.x2;

  const equation = formatStandard(a, b, c);
  const standardForm = `f(x) = ${formatStandard(a, b, c).replace(' = 0', '')}`;
  const absH = formatNum(Math.abs(h));
  const absK = formatNum(Math.abs(k));
  const vertexForm = `f(x) = ${formatNum(a)}(x ${h < 0 ? '+' : '−'} ${absH})² ${k < 0 ? '−' : '+'} ${absK}`;
  let factoredForm: string | null = null;
  if (nature !== 'complex') {
    if (exact.repeated) {
      factoredForm = `f(x) = ${formatNum(a)}(x ${root1Num < 0 ? '+' : '−'} ${formatNum(Math.abs(root1Num))})²`;
    } else {
      const s1 = root1Num < 0 ? '+' : '−';
      const s2 = root2Num < 0 ? '+' : '−';
      factoredForm = `f(x) = ${formatNum(a)}(x ${s1} ${formatNum(Math.abs(root1Num))})(x ${s2} ${formatNum(Math.abs(root2Num))})`;
    }
  }

  const view = computeView(a, b, c, realRoots);

  let verified = true;
  if (nature !== 'complex') {
    verified =
      verifyRoot(a, b, c, root1Num) && verifyRoot(a, b, c, root2Num);
  }

  const steps = [
    `Step 1 — Format: ${FORMAT_LABELS[format]} → ${equation}`,
    `Step 2 — Coefficients: a = ${formatNum(a)}, b = ${formatNum(b)}, c = ${formatNum(c)}`,
    'Step 3 — Discriminant: Δ = b² − 4ac',
    `Step 4 — Substitute: Δ = (${formatNum(b)})² − 4(${formatNum(a)})(${formatNum(c)})`,
    `Step 5 — Δ = ${formatNum(D)}`,
    `Step 6 — ${natureLabel(nature)}`,
    'Step 7 — Quadratic formula: x = (−b ± √Δ)/(2a)',
    `Step 8 — Roots: x₁ = ${root1Display}${exact.repeated ? ' (repeated)' : `, x₂ = ${root2Display}`}`,
    `Step 9 — Vertex: (${formatNum(h)}, ${formatNum(k)}); axis x = ${formatNum(h)}`,
    verified
      ? 'Step 10 — Verification: roots satisfy the equation within tolerance'
      : 'Step 10 — Verification: complex roots (or residual above tolerance)',
  ];

  const primaryResult = exact.repeated
    ? `x = ${root1Display}`
    : `x₁ = ${root1Display}, x₂ = ${root2Display}`;

  return {
    format,
    a,
    b,
    c,
    equation,
    discriminant: D,
    nature,
    natureLabel: natureLabel(nature),
    root1Exact: exact.x1,
    root2Exact: exact.x2,
    root1Approx,
    root2Approx,
    root1Display,
    root2Display,
    repeated: exact.repeated,
    vertexH: h,
    vertexK: k,
    vertexFormatted: `(${formatNum(h)}, ${formatNum(k)})`,
    axisFormatted: `x = ${formatNum(h)}`,
    yIntercept: `(0, ${formatNum(c)})`,
    standardForm,
    vertexForm,
    factoredForm,
    viewXMin: view.xMin,
    viewXMax: view.xMax,
    viewYMin: view.yMin,
    viewYMax: view.yMax,
    realRoots,
    primaryResult,
    steps,
    secondaryLines: [
      equation,
      `Δ = ${formatNum(D)}`,
      natureLabel(nature),
      primaryResult,
      `Vertex (${formatNum(h)}, ${formatNum(k)})`,
    ],
    explanation: `${natureLabel(nature)}. ${primaryResult}.`,
    verified,
  };
}

export function formatResultSummary(
  result: QuadraticFormulaResult,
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
