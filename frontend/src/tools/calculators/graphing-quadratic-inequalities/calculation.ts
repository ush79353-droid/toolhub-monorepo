/**
 * Quadratic inequalities → roots, intervals, graph window.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  OP_LABELS,
  OP_SYMBOL,
  type GraphingQuadraticInequalitiesResult,
  type InequalityOp,
  type RootNature,
  type SolutionInterval,
} from './types';

export { DISCLAIMER, MODEL_NOTE, OP_LABELS, OP_SYMBOL };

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
  const aPart = term(a, 'x²', true);
  const bPart = term(b, 'x', !aPart);
  const cPart = term(c, '', !(aPart || bPart));
  return [aPart, bPart, cPart].filter(Boolean).join('') || '0';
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

export function calculateVertex(
  a: number,
  b: number,
  c: number,
): { x: number; y: number } {
  const x = snap(-b / (2 * a));
  const y = evaluateQuadratic(a, b, c, x);
  return { x, y };
}

export function calculateRoots(
  a: number,
  b: number,
  c: number,
): { nature: RootNature; roots: number[]; D: number } {
  const D = calculateDiscriminant(a, b, c);
  if (D > EPS) {
    const sqrtD = Math.sqrt(D);
    const x1 = snap((-b - sqrtD) / (2 * a));
    const x2 = snap((-b + sqrtD) / (2 * a));
    const [lo, hi] = x1 <= x2 ? [x1, x2] : [x2, x1];
    return { nature: 'two-distinct', roots: [lo, hi], D };
  }
  if (Math.abs(D) <= EPS) {
    return { nature: 'repeated', roots: [snap(-b / (2 * a))], D: 0 };
  }
  return { nature: 'none', roots: [], D };
}

function point(x: number): SolutionInterval {
  return {
    left: x,
    leftInclusive: true,
    right: x,
    rightInclusive: true,
  };
}

function allRealsInterval(): SolutionInterval {
  return {
    left: null,
    leftInclusive: false,
    right: null,
    rightInclusive: false,
  };
}

function outside(
  r1: number,
  r2: number,
  inclusive: boolean,
): SolutionInterval[] {
  return [
    {
      left: null,
      leftInclusive: false,
      right: r1,
      rightInclusive: inclusive,
    },
    {
      left: r2,
      leftInclusive: inclusive,
      right: null,
      rightInclusive: false,
    },
  ];
}

function between(
  r1: number,
  r2: number,
  inclusive: boolean,
): SolutionInterval[] {
  return [
    {
      left: r1,
      leftInclusive: inclusive,
      right: r2,
      rightInclusive: inclusive,
    },
  ];
}

function exceptPoint(r: number): SolutionInterval[] {
  return [
    {
      left: null,
      leftInclusive: false,
      right: r,
      rightInclusive: false,
    },
    {
      left: r,
      leftInclusive: false,
      right: null,
      rightInclusive: false,
    },
  ];
}

/**
 * Solve ax² + bx + c ⊕ 0.
 * Opens up (a>0): positive outside roots; opens down: positive between.
 */
export function solveQuadraticInequality(
  a: number,
  b: number,
  c: number,
  op: InequalityOp,
): {
  intervals: SolutionInterval[];
  empty: boolean;
  allReals: boolean;
  steps: string[];
} {
  const steps: string[] = [];
  const { nature, roots, D } = calculateRoots(a, b, c);
  const opensUp = a > 0;
  steps.push(
    `Coefficients: a = ${formatNum(a)}, b = ${formatNum(b)}, c = ${formatNum(c)}.`,
  );
  steps.push(`Discriminant Δ = b² − 4ac = ${formatNum(D)}.`);
  steps.push(
    opensUp
      ? 'Leading coefficient a > 0 → parabola opens upward.'
      : 'Leading coefficient a < 0 → parabola opens downward.',
  );

  const wantPositive = op === 'gt' || op === 'gte';
  const inclusive = op === 'gte' || op === 'lte';

  if (nature === 'two-distinct') {
    const [r1, r2] = roots;
    steps.push(`Two real roots: x = ${formatNum(r1!)}, x = ${formatNum(r2!)}.`);
    steps.push(
      opensUp
        ? 'f(x) has the sign of a outside the roots and the opposite sign between them.'
        : 'f(x) has the sign of a between the roots and the opposite sign outside.',
    );

    let intervals: SolutionInterval[];
    if (opensUp) {
      // positive outside, negative between
      if (wantPositive) {
        intervals = outside(r1!, r2!, inclusive);
      } else {
        intervals = between(r1!, r2!, inclusive);
      }
    } else {
      // positive between, negative outside
      if (wantPositive) {
        intervals = between(r1!, r2!, inclusive);
      } else {
        intervals = outside(r1!, r2!, inclusive);
      }
    }
    return {
      intervals,
      empty: false,
      allReals: false,
      steps,
    };
  }

  if (nature === 'repeated') {
    const r = roots[0]!;
    steps.push(`Repeated root (tangent): x = ${formatNum(r)}.`);
    steps.push(
      opensUp
        ? 'f(x) ≥ 0 for all x, and f(x) = 0 only at the root.'
        : 'f(x) ≤ 0 for all x, and f(x) = 0 only at the root.',
    );

    if (opensUp) {
      if (op === 'gt') {
        steps.push('Strict > 0 excludes the root.');
        return {
          intervals: exceptPoint(r),
          empty: false,
          allReals: false,
          steps,
        };
      }
      if (op === 'gte') {
        return {
          intervals: [allRealsInterval()],
          empty: false,
          allReals: true,
          steps,
        };
      }
      if (op === 'lt') {
        return { intervals: [], empty: true, allReals: false, steps };
      }
      // lte
      return {
        intervals: [point(r)],
        empty: false,
        allReals: false,
        steps,
      };
    }

    // a < 0
    if (op === 'lt') {
      steps.push('Strict < 0 excludes the root.');
      return {
        intervals: exceptPoint(r),
        empty: false,
        allReals: false,
        steps,
      };
    }
    if (op === 'lte') {
      return {
        intervals: [allRealsInterval()],
        empty: false,
        allReals: true,
        steps,
      };
    }
    if (op === 'gt') {
      return { intervals: [], empty: true, allReals: false, steps };
    }
    // gte
    return {
      intervals: [point(r)],
      empty: false,
      allReals: false,
      steps,
    };
  }

  // no real roots
  steps.push('No real roots — parabola never crosses the x-axis.');
  const alwaysPositive = opensUp;
  steps.push(
    alwaysPositive
      ? 'f(x) keeps the sign of a > 0 for every real x.'
      : 'f(x) keeps the sign of a < 0 for every real x.',
  );

  const holdsAlways = wantPositive ? alwaysPositive : !alwaysPositive;
  // When no roots, equality never holds, so ≥/≤ behave like >/ < for emptiness
  // but when holdsAlways, ≥/≤ also hold everywhere.
  if (holdsAlways) {
    return {
      intervals: [allRealsInterval()],
      empty: false,
      allReals: true,
      steps,
    };
  }
  return { intervals: [], empty: true, allReals: false, steps };
}

export function formatInterval(iv: SolutionInterval): string {
  if (
    iv.left != null &&
    iv.right != null &&
    Math.abs(iv.left - iv.right) < EPS &&
    iv.leftInclusive &&
    iv.rightInclusive
  ) {
    return `{${formatNum(iv.left)}}`;
  }
  const left = iv.left == null ? '−∞' : formatNum(iv.left);
  const right = iv.right == null ? '∞' : formatNum(iv.right);
  const lo = iv.left == null ? '(' : iv.leftInclusive ? '[' : '(';
  const hi = iv.right == null ? ')' : iv.rightInclusive ? ']' : ')';
  return `${lo}${left},${right}${hi}`;
}

export function calculateIntervalNotation(
  intervals: readonly SolutionInterval[],
): string {
  if (intervals.length === 0) return '∅';
  if (
    intervals.length === 1 &&
    intervals[0]!.left == null &&
    intervals[0]!.right == null
  ) {
    return '(−∞,∞)';
  }
  return intervals.map(formatInterval).join(' ∪ ');
}

function viewWindow(
  a: number,
  b: number,
  c: number,
  roots: readonly number[],
  vertex: { x: number; y: number },
): { xMin: number; xMax: number; yMin: number; yMax: number } {
  const xs = [...roots, vertex.x, 0];
  let xMin = Math.min(...xs);
  let xMax = Math.max(...xs);
  if (Math.abs(xMax - xMin) < 1) {
    xMin -= 2;
    xMax += 2;
  }
  const padX = Math.max(2, (xMax - xMin) * 0.45);
  xMin -= padX;
  xMax += padX;

  const samples = [xMin, xMax, vertex.x, ...roots];
  for (let i = 0; i <= 20; i++) {
    samples.push(xMin + ((xMax - xMin) * i) / 20);
  }
  const ys = samples.map((x) => evaluateQuadratic(a, b, c, x));
  let yMin = Math.min(...ys, 0);
  let yMax = Math.max(...ys, 0);
  if (Math.abs(yMax - yMin) < 1) {
    yMin -= 1;
    yMax += 1;
  }
  const padY = Math.max(1, (yMax - yMin) * 0.2);
  return {
    xMin,
    xMax,
    yMin: yMin - padY,
    yMax: yMax + padY,
  };
}

export function buildQuadraticInequalityResult(
  a: number,
  b: number,
  c: number,
  op: InequalityOp,
): GraphingQuadraticInequalitiesResult {
  const quadraticDisplay = formatQuadratic(a, b, c);
  const inequalityDisplay = `${quadraticDisplay} ${OP_SYMBOL[op]} 0`;
  const { nature, roots, D } = calculateRoots(a, b, c);
  const vertex = calculateVertex(a, b, c);
  const solved = solveQuadraticInequality(a, b, c, op);
  const intervalNotation = calculateIntervalNotation(solved.intervals);
  const view = viewWindow(a, b, c, roots, vertex);

  const steps = [
    `Inequality: ${inequalityDisplay}`,
    `Operator: ${OP_LABELS[op]}`,
    ...solved.steps,
    `Apply ${OP_SYMBOL[op]} 0 to the sign chart.`,
    `Solution (interval notation): ${intervalNotation}`,
  ];

  const explanation = solved.empty
    ? 'No real x satisfies the inequality.'
    : solved.allReals
      ? 'Every real number satisfies the inequality.'
      : `Solution set: ${intervalNotation}.`;

  return {
    a,
    b,
    c,
    op,
    quadraticDisplay,
    inequalityDisplay,
    discriminant: D,
    rootNature: nature,
    roots,
    rootLabels: roots.map(formatNum),
    vertexX: vertex.x,
    vertexY: vertex.y,
    opensUp: a > 0,
    intervals: solved.intervals,
    intervalNotation,
    empty: solved.empty,
    allReals: solved.allReals,
    primaryResult: intervalNotation,
    steps,
    secondaryLines: [
      inequalityDisplay,
      `Δ = ${formatNum(D)}`,
      roots.length
        ? `Roots: ${roots.map(formatNum).join(', ')}`
        : 'No real roots',
      `Vertex: (${formatNum(vertex.x)}, ${formatNum(vertex.y)})`,
      intervalNotation,
    ],
    explanation,
    viewXMin: view.xMin,
    viewXMax: view.xMax,
    viewYMin: view.yMin,
    viewYMax: view.yMax,
  };
}

export function formatResultSummary(
  result: GraphingQuadraticInequalitiesResult,
  pageUrl: string,
): string {
  return [
    'Graphing Quadratic Inequalities Calculator',
    result.inequalityDisplay,
    `Δ = ${formatNum(result.discriminant)}`,
    result.roots.length
      ? `Roots: ${result.rootLabels.join(', ')}`
      : 'No real roots',
    `Vertex: (${formatNum(result.vertexX)}, ${formatNum(result.vertexY)})`,
    result.intervalNotation,
    ...result.steps,
    pageUrl,
  ].join('\n');
}
