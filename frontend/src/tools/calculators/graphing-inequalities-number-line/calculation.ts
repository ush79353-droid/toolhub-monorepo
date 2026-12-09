/**
 * One-variable inequalities → solution rays, interval & set-builder notation.
 */

import {
  DISCLAIMER,
  KIND_LABELS,
  MODEL_NOTE,
  OP_SYMBOL,
  type CompareOp,
  type GraphingInequalitiesResult,
  type InequalityKind,
  type SolutionRay,
} from './types';

export { DISCLAIMER, MODEL_NOTE, KIND_LABELS, OP_SYMBOL };

const EPS = 1e-12;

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

export function formatNum(n: number): string {
  if (!Number.isFinite(n)) return String(n);
  if (Object.is(n, -0) || Math.abs(n) < EPS) return '0';
  const neg = n < 0;
  const abs = Math.abs(n);
  let body: string;
  if (Number.isInteger(abs) || Math.abs(abs - Math.round(abs)) < 1e-10) {
    body = String(Math.round(abs));
  } else {
    body = abs.toPrecision(12).replace(/\.?0+$/, '') || '0';
  }
  return neg ? `−${body}` : body;
}

function flipOp(op: CompareOp): CompareOp {
  switch (op) {
    case 'lt':
      return 'gt';
    case 'gt':
      return 'lt';
    case 'lte':
      return 'gte';
    case 'gte':
      return 'lte';
  }
}

export function kindToOp(kind: InequalityKind): CompareOp | null {
  if (kind === 'lt' || kind === 'gt' || kind === 'lte' || kind === 'gte') {
    return kind;
  }
  return null;
}

/** Solve a*x ⊕ bound  →  ray(s) for x. */
export function solveLinearInequality(
  a: number,
  op: CompareOp,
  bound: number,
): { rays: SolutionRay[]; steps: string[]; display: string } {
  const steps: string[] = [];
  steps.push(
    `Start with ${formatNum(a)}x ${OP_SYMBOL[op]} ${formatNum(bound)}.`,
  );

  if (Math.abs(a) < EPS) {
    // 0*x ⊕ bound
    const ok =
      (op === 'lt' && 0 < bound) ||
      (op === 'gt' && 0 > bound) ||
      (op === 'lte' && 0 <= bound) ||
      (op === 'gte' && 0 >= bound);
    steps.push(
      `Coefficient of x is 0 → constant comparison 0 ${OP_SYMBOL[op]} ${formatNum(bound)}.`,
    );
    if (ok) {
      steps.push('True for all real x.');
      return {
        rays: [
          {
            left: null,
            leftInclusive: false,
            right: null,
            rightInclusive: false,
          },
        ],
        steps,
        display: 'all real x',
      };
    }
    steps.push('False for all x → empty solution set.');
    return { rays: [], steps, display: '∅' };
  }

  let value = bound / a;
  let outOp = op;
  if (a < 0) {
    outOp = flipOp(op);
    steps.push(
      `Divide by ${formatNum(a)} (negative) and reverse the inequality.`,
    );
  } else if (Math.abs(a - 1) > EPS) {
    steps.push(`Divide both sides by ${formatNum(a)}.`);
  }
  // snap tiny float noise
  if (Math.abs(value) < EPS) value = 0;

  steps.push(`x ${OP_SYMBOL[outOp]} ${formatNum(value)}.`);

  let ray: SolutionRay;
  switch (outOp) {
    case 'lt':
      ray = {
        left: null,
        leftInclusive: false,
        right: value,
        rightInclusive: false,
      };
      break;
    case 'lte':
      ray = {
        left: null,
        leftInclusive: false,
        right: value,
        rightInclusive: true,
      };
      break;
    case 'gt':
      ray = {
        left: value,
        leftInclusive: false,
        right: null,
        rightInclusive: false,
      };
      break;
    case 'gte':
      ray = {
        left: value,
        leftInclusive: true,
        right: null,
        rightInclusive: false,
      };
      break;
  }

  return {
    rays: [ray],
    steps,
    display: `x ${OP_SYMBOL[outOp]} ${formatNum(value)}`,
  };
}

/** AND compound: low ⊕ x ⊕ high (both compare x). */
export function solveCompoundAnd(
  low: number,
  lowOp: CompareOp,
  highOp: CompareOp,
  high: number,
): { rays: SolutionRay[]; steps: string[]; display: string } {
  const steps: string[] = [];
  // Interpret lowOp as relating low and x: e.g. low < x means x > low
  // UI: low  lowOp  x  highOp  high  →  e.g. -2 < x ≤ 5
  const leftBound = low;
  const rightBound = high;
  // Convert lowOp to constraint on x:
  // low < x  → x > low (leftExclusive)
  // low ≤ x  → x ≥ low
  // low > x  → x < low (unusual for "between")
  // We only support “between” style: lowOp in {lt,lte} and highOp in {lt,lte}
  steps.push(
    `Compound AND: ${formatNum(low)} ${OP_SYMBOL[lowOp]} x ${OP_SYMBOL[highOp]} ${formatNum(high)}.`,
  );

  let left: number | null = leftBound;
  let leftInclusive = lowOp === 'lte' || lowOp === 'gte';
  // If lowOp is lt: x > low → not inclusive. If lte: x ≥ low.
  // If user picks gt/gte for lowOp, interpret as low compared from other side.
  if (lowOp === 'lt') {
    leftInclusive = false; // x > low
  } else if (lowOp === 'lte') {
    leftInclusive = true;
  } else if (lowOp === 'gt') {
    // low > x → x < low — treat as upper instead; keep simple between semantics
    leftInclusive = false;
  } else {
    leftInclusive = true;
  }

  let right: number | null = rightBound;
  let rightInclusive = highOp === 'lte' || highOp === 'gte';
  if (highOp === 'lt') rightInclusive = false;
  else if (highOp === 'lte') rightInclusive = true;
  else if (highOp === 'gt') rightInclusive = false;
  else rightInclusive = true;

  // For standard between, lowOp should mean "low is less than x"
  // So leftExclusive when lowOp === 'lt'
  leftInclusive = lowOp === 'lte';
  rightInclusive = highOp === 'lte';

  steps.push(
    `x is between ${formatNum(low)} and ${formatNum(high)} (${leftInclusive ? 'inclusive' : 'exclusive'} left, ${rightInclusive ? 'inclusive' : 'exclusive'} right).`,
  );

  if (low > high + EPS) {
    steps.push('Lower bound exceeds upper bound → empty set.');
    return { rays: [], steps, display: '∅' };
  }
  if (Math.abs(low - high) < EPS) {
    if (leftInclusive && rightInclusive) {
      steps.push(`Degenerate interval → single point x = ${formatNum(low)}.`);
      return {
        rays: [
          {
            left: low,
            leftInclusive: true,
            right: high,
            rightInclusive: true,
          },
        ],
        steps,
        display: `x = ${formatNum(low)}`,
      };
    }
    steps.push('Strict empty point interval → empty set.');
    return { rays: [], steps, display: '∅' };
  }

  const display = `${formatNum(low)} ${OP_SYMBOL[lowOp]} x ${OP_SYMBOL[highOp]} ${formatNum(high)}`;
  return {
    rays: [
      {
        left,
        leftInclusive,
        right,
        rightInclusive,
      },
    ],
    steps,
    display,
  };
}

/** OR: x ⊕ L  OR  x ⊕ R */
export function solveCompoundOr(
  leftOp: CompareOp,
  leftBound: number,
  rightOp: CompareOp,
  rightBound: number,
): { rays: SolutionRay[]; steps: string[]; display: string } {
  const steps: string[] = [];
  const left = solveLinearInequality(1, leftOp, leftBound);
  const right = solveLinearInequality(1, rightOp, rightBound);
  steps.push(
    `OR: x ${OP_SYMBOL[leftOp]} ${formatNum(leftBound)}  or  x ${OP_SYMBOL[rightOp]} ${formatNum(rightBound)}.`,
  );
  steps.push(...left.steps.slice(1));
  steps.push(...right.steps.slice(1));

  const rays = [...left.rays, ...right.rays];
  const display = `x ${OP_SYMBOL[leftOp]} ${formatNum(leftBound)} or x ${OP_SYMBOL[rightOp]} ${formatNum(rightBound)}`;
  return { rays, steps, display };
}

export function formatRayInterval(ray: SolutionRay): string {
  const left =
    ray.left == null
      ? '−∞'
      : formatNum(ray.left);
  const right =
    ray.right == null ? '∞' : formatNum(ray.right);
  const lo = ray.left == null ? '(' : ray.leftInclusive ? '[' : '(';
  const hi = ray.right == null ? ')' : ray.rightInclusive ? ']' : ')';
  return `${lo}${left},${right}${hi}`;
}

export function calculateIntervalNotation(rays: readonly SolutionRay[]): string {
  if (rays.length === 0) return '∅';
  if (
    rays.length === 1 &&
    rays[0]!.left == null &&
    rays[0]!.right == null
  ) {
    return '(−∞,∞)';
  }
  return rays.map(formatRayInterval).join(' ∪ ');
}

export function calculateSetBuilder(
  rays: readonly SolutionRay[],
  simplified: string,
): string {
  if (rays.length === 0) return '∅';
  if (
    rays.length === 1 &&
    rays[0]!.left == null &&
    rays[0]!.right == null
  ) {
    return '{ x ∈ ℝ }';
  }
  return `{ x ∈ ℝ | ${simplified} }`;
}

function viewWindow(rays: readonly SolutionRay[]): { min: number; max: number } {
  const pts: number[] = [];
  for (const r of rays) {
    if (r.left != null) pts.push(r.left);
    if (r.right != null) pts.push(r.right);
  }
  if (pts.length === 0) return { min: -5, max: 5 };
  let lo = Math.min(...pts);
  let hi = Math.max(...pts);
  if (Math.abs(hi - lo) < 1) {
    lo -= 2;
    hi += 2;
  }
  const pad = Math.max(2, (hi - lo) * 0.35);
  // If unbounded left/right, extend view
  const anyLeftInf = rays.some((r) => r.left == null);
  const anyRightInf = rays.some((r) => r.right == null);
  return {
    min: anyLeftInf ? lo - pad * 1.5 : lo - pad,
    max: anyRightInf ? hi + pad * 1.5 : hi + pad,
  };
}

export function buildInequalityResult(
  kind: InequalityKind,
  args: {
    coeff?: number;
    bound?: number;
    low?: number;
    lowOp?: CompareOp;
    highOp?: CompareOp;
    high?: number;
    leftOp?: CompareOp;
    leftBound?: number;
    rightOp?: CompareOp;
    rightBound?: number;
  },
): GraphingInequalitiesResult {
  let solved: { rays: SolutionRay[]; steps: string[]; display: string };
  let inequalityDisplay: string;

  if (kind === 'compound-and') {
    inequalityDisplay = `${formatNum(args.low!)} ${OP_SYMBOL[args.lowOp!]} x ${OP_SYMBOL[args.highOp!]} ${formatNum(args.high!)}`;
    solved = solveCompoundAnd(
      args.low!,
      args.lowOp!,
      args.highOp!,
      args.high!,
    );
  } else if (kind === 'compound-or') {
    inequalityDisplay = `x ${OP_SYMBOL[args.leftOp!]} ${formatNum(args.leftBound!)} or x ${OP_SYMBOL[args.rightOp!]} ${formatNum(args.rightBound!)}`;
    solved = solveCompoundOr(
      args.leftOp!,
      args.leftBound!,
      args.rightOp!,
      args.rightBound!,
    );
  } else {
    const op = kindToOp(kind)!;
    const a = args.coeff ?? 1;
    const b = args.bound!;
    inequalityDisplay =
      Math.abs(a - 1) < EPS
        ? `x ${OP_SYMBOL[op]} ${formatNum(b)}`
        : Math.abs(a + 1) < EPS
          ? `−x ${OP_SYMBOL[op]} ${formatNum(b)}`
          : `${formatNum(a)}x ${OP_SYMBOL[op]} ${formatNum(b)}`;
    solved = solveLinearInequality(a, op, b);
  }

  const empty = solved.rays.length === 0;
  const allReals =
    solved.rays.length === 1 &&
    solved.rays[0]!.left == null &&
    solved.rays[0]!.right == null;
  const intervalNotation = calculateIntervalNotation(solved.rays);
  const setBuilder = calculateSetBuilder(solved.rays, solved.display);
  const { min: viewMin, max: viewMax } = viewWindow(solved.rays);

  const steps = [
    `Selected: ${KIND_LABELS[kind]}`,
    `Inequality: ${inequalityDisplay}`,
    ...solved.steps,
    `Interval notation: ${intervalNotation}`,
    `Set-builder: ${setBuilder}`,
  ];

  return {
    kind,
    inequalityDisplay,
    simplifiedDisplay: solved.display,
    rays: solved.rays,
    intervalNotation,
    setBuilder,
    empty,
    allReals,
    primaryResult: intervalNotation,
    steps,
    secondaryLines: [
      inequalityDisplay,
      `Simplified: ${solved.display}`,
      intervalNotation,
    ],
    explanation: empty
      ? 'No real x satisfies the inequality.'
      : allReals
        ? 'Every real number is a solution.'
        : `Solution set: ${intervalNotation}.`,
    viewMin,
    viewMax,
  };
}

export function formatResultSummary(
  result: GraphingInequalitiesResult,
  pageUrl: string,
): string {
  return [
    'Graphing Inequalities on a Number Line Calculator',
    result.inequalityDisplay,
    result.simplifiedDisplay,
    result.intervalNotation,
    result.setBuilder,
    ...result.steps,
    pageUrl,
  ].join('\n');
}
