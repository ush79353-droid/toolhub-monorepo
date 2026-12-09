/**
 * Interval Notation Calculator — conversion engine.
 */

import {
  DISCLAIMER,
  JOIN_LABELS,
  KIND_LABELS,
  MODE_LABELS,
  MODEL_NOTE,
  OP_SYMBOL,
  type CompareOp,
  type CompoundJoin,
  type InequalityKind,
  type IntervalNotationResult,
  type SolutionRay,
} from './types';

export {
  DISCLAIMER,
  JOIN_LABELS,
  KIND_LABELS,
  MODE_LABELS,
  MODEL_NOTE,
  OP_SYMBOL,
};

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

export function formatRayInterval(ray: SolutionRay): string {
  if (
    ray.left != null &&
    ray.right != null &&
    Math.abs(ray.left - ray.right) < EPS &&
    ray.leftInclusive &&
    ray.rightInclusive
  ) {
    return `{${formatNum(ray.left)}}`;
  }
  const left = ray.left == null ? '−∞' : formatNum(ray.left);
  const right = ray.right == null ? '∞' : formatNum(ray.right);
  const lo = ray.left == null ? '(' : ray.leftInclusive ? '[' : '(';
  const hi = ray.right == null ? ')' : ray.rightInclusive ? ']' : ')';
  return `${lo}${left},${right}${hi}`;
}

export function calculateIntervalNotation(
  rays: readonly SolutionRay[],
): string {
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

export function rayToInequality(ray: SolutionRay, variable = 'x'): string {
  if (
    ray.left != null &&
    ray.right != null &&
    Math.abs(ray.left - ray.right) < EPS &&
    ray.leftInclusive &&
    ray.rightInclusive
  ) {
    return `${variable} = ${formatNum(ray.left)}`;
  }
  if (ray.left == null && ray.right == null) {
    return `${variable} ∈ ℝ`;
  }
  if (ray.left == null && ray.right != null) {
    return `${variable} ${ray.rightInclusive ? '≤' : '<'} ${formatNum(ray.right)}`;
  }
  if (ray.right == null && ray.left != null) {
    return `${variable} ${ray.leftInclusive ? '≥' : '>'} ${formatNum(ray.left)}`;
  }
  // both finite
  const leftOp = ray.leftInclusive ? '≤' : '<';
  const rightOp = ray.rightInclusive ? '≤' : '<';
  return `${formatNum(ray.left!)} ${leftOp} ${variable} ${rightOp} ${formatNum(ray.right!)}`;
}

export function raysToInequality(
  rays: readonly SolutionRay[],
  variable = 'x',
): string {
  if (rays.length === 0) return '∅ (no real solution)';
  if (
    rays.length === 1 &&
    rays[0]!.left == null &&
    rays[0]!.right == null
  ) {
    return `all real ${variable}`;
  }
  return rays.map((r) => rayToInequality(r, variable)).join(' or ');
}

function endpointSummary(rays: readonly SolutionRay[]): string {
  if (rays.length === 0) return 'Empty set — no endpoints.';
  if (
    rays.length === 1 &&
    rays[0]!.left == null &&
    rays[0]!.right == null
  ) {
    return 'Unbounded both sides (−∞, ∞).';
  }
  const parts: string[] = [];
  rays.forEach((r, i) => {
    const tag = rays.length > 1 ? `Interval ${i + 1}: ` : '';
    const L =
      r.left == null
        ? 'left −∞ (open)'
        : `left ${formatNum(r.left)} (${r.leftInclusive ? 'closed' : 'open'})`;
    const R =
      r.right == null
        ? 'right ∞ (open)'
        : `right ${formatNum(r.right)} (${r.rightInclusive ? 'closed' : 'open'})`;
    parts.push(`${tag}${L}; ${R}`);
  });
  return parts.join(' · ');
}

function viewWindow(rays: readonly SolutionRay[]): {
  min: number;
  max: number;
} {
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
  const anyLeftInf = rays.some((r) => r.left == null);
  const anyRightInf = rays.some((r) => r.right == null);
  return {
    min: anyLeftInf ? lo - pad * 1.5 : lo - pad,
    max: anyRightInf ? hi + pad * 1.5 : hi + pad,
  };
}

export function convertSimple(
  op: CompareOp,
  bound: number,
): { rays: SolutionRay[]; inequality: string; steps: string[] } {
  const steps = [
    `Single inequality: x ${OP_SYMBOL[op]} ${formatNum(bound)}.`,
  ];
  let ray: SolutionRay;
  switch (op) {
    case 'lt':
      ray = {
        left: null,
        leftInclusive: false,
        right: bound,
        rightInclusive: false,
      };
      steps.push('Strict upper bound → open parenthesis on the right.');
      break;
    case 'lte':
      ray = {
        left: null,
        leftInclusive: false,
        right: bound,
        rightInclusive: true,
      };
      steps.push('Inclusive upper bound → square bracket on the right.');
      break;
    case 'gt':
      ray = {
        left: bound,
        leftInclusive: false,
        right: null,
        rightInclusive: false,
      };
      steps.push('Strict lower bound → open parenthesis on the left.');
      break;
    case 'gte':
      ray = {
        left: bound,
        leftInclusive: true,
        right: null,
        rightInclusive: false,
      };
      steps.push('Inclusive lower bound → square bracket on the left.');
      break;
  }
  const inequality = `x ${OP_SYMBOL[op]} ${formatNum(bound)}`;
  return { rays: [ray], inequality, steps };
}

export function convertCompoundAnd(
  low: number,
  lowOp: CompareOp,
  highOp: CompareOp,
  high: number,
): { rays: SolutionRay[]; inequality: string; steps: string[] } {
  const steps = [
    `Compound AND: ${formatNum(low)} ${OP_SYMBOL[lowOp]} x ${OP_SYMBOL[highOp]} ${formatNum(high)}.`,
  ];
  // Only lt/lte make sense for between on each side
  const leftInclusive = lowOp === 'lte' || lowOp === 'gte';
  const rightInclusive = highOp === 'lte' || highOp === 'gte';
  // Standard between: lowOp in {lt,lte}, highOp in {lt,lte}
  const Linc = lowOp === 'lte';
  const Rinc = highOp === 'lte';
  void leftInclusive;
  void rightInclusive;

  const inequality = `${formatNum(low)} ${OP_SYMBOL[lowOp]} x ${OP_SYMBOL[highOp]} ${formatNum(high)}`;

  if (low > high + EPS) {
    steps.push('Lower bound exceeds upper → empty set.');
    return { rays: [], inequality, steps };
  }
  if (Math.abs(low - high) < EPS) {
    if (Linc && Rinc) {
      steps.push(`Equal inclusive bounds → singleton {${formatNum(low)}}.`);
      return {
        rays: [
          {
            left: low,
            leftInclusive: true,
            right: high,
            rightInclusive: true,
          },
        ],
        inequality: `x = ${formatNum(low)}`,
        steps,
      };
    }
    steps.push('Equal strict bounds → empty set.');
    return { rays: [], inequality, steps };
  }

  steps.push(
    `Left endpoint ${Linc ? 'included → [' : 'excluded → ('}; right endpoint ${Rinc ? 'included → ]' : 'excluded → )'}.`,
  );
  return {
    rays: [
      {
        left: low,
        leftInclusive: Linc,
        right: high,
        rightInclusive: Rinc,
      },
    ],
    inequality,
    steps,
  };
}

export function convertCompoundOr(
  leftOp: CompareOp,
  leftBound: number,
  rightOp: CompareOp,
  rightBound: number,
): { rays: SolutionRay[]; inequality: string; steps: string[] } {
  const a = convertSimple(leftOp, leftBound);
  const b = convertSimple(rightOp, rightBound);
  const inequality = `x ${OP_SYMBOL[leftOp]} ${formatNum(leftBound)} or x ${OP_SYMBOL[rightOp]} ${formatNum(rightBound)}`;
  const steps = [
    `Compound OR: ${inequality}.`,
    'Union the two solution rays.',
    ...a.steps.slice(1),
    ...b.steps.slice(1),
  ];
  return { rays: [...a.rays, ...b.rays], inequality, steps };
}

function isMinusInfinity(raw: string): boolean {
  const t = raw.trim().replace(/\u2212/g, '-');
  return /^-(∞|inf(inity)?)$/i.test(t);
}

function isPlusInfinity(raw: string): boolean {
  const t = raw.trim().replace(/\u2212/g, '-');
  return /^(\+?(∞|inf(inity)?))$/i.test(t);
}

/**
 * Parse one interval like (2,8], [3,∞), (−∞,5], {2}
 */
export function parseOneInterval(raw: string): SolutionRay | null {
  const s = raw.trim().replace(/\s+/g, '');
  if (!s) return null;

  // Singleton {a}
  const single = /^\{(.+)\}$/.exec(s);
  if (single) {
    const n = parseNumber(single[1]!.replace(/\u2212/g, '-'));
    if (n == null) return null;
    return {
      left: n,
      leftInclusive: true,
      right: n,
      rightInclusive: true,
    };
  }

  // All reals shortcuts
  if (
    s === '(-∞,∞)' ||
    s === '(-∞,+∞)' ||
    s === '(-inf,inf)' ||
    s === 'R' ||
    s === 'ℝ'
  ) {
    return {
      left: null,
      leftInclusive: false,
      right: null,
      rightInclusive: false,
    };
  }

  const m = /^([\[(])(.+),(.+)([\])])$/.exec(s);
  if (!m) return null;
  const leftBracket = m[1]!;
  const leftRaw = m[2]!.replace(/\u2212/g, '-');
  const rightRaw = m[3]!.replace(/\u2212/g, '-');
  const rightBracket = m[4]!;

  let left: number | null;
  let right: number | null;

  if (isMinusInfinity(leftRaw) || leftRaw === '-∞' || leftRaw === '-inf') {
    left = null;
    if (leftBracket === '[') return null; // ∞ cannot use [
  } else if (isPlusInfinity(leftRaw)) {
    return null;
  } else {
    const n = parseNumber(leftRaw);
    if (n == null) return null;
    left = n;
  }

  if (isPlusInfinity(rightRaw) || rightRaw === '∞' || rightRaw === '+∞' || rightRaw === 'inf') {
    right = null;
    if (rightBracket === ']') return null;
  } else if (isMinusInfinity(rightRaw)) {
    return null;
  } else {
    const n = parseNumber(rightRaw);
    if (n == null) return null;
    right = n;
  }

  return {
    left,
    leftInclusive: left == null ? false : leftBracket === '[',
    right,
    rightInclusive: right == null ? false : rightBracket === ']',
  };
}

/**
 * Parse interval text with optional unions: (a,b] U [c,d) or ∪
 */
export function parseIntervalNotation(text: string): {
  rays: SolutionRay[];
  error?: string;
} {
  const cleaned = text
    .trim()
    .replace(/\u2212/g, '-')
    .replace(/\u222a/gi, 'U')
    .replace(/∪/g, 'U')
    .replace(/\bor\b/gi, 'U');

  if (!cleaned) return { rays: [], error: 'Enter interval notation.' };

  if (
    cleaned === '∅' ||
    cleaned === 'emptyset' ||
    cleaned.toLowerCase() === 'empty' ||
    cleaned === '{}'
  ) {
    return { rays: [] };
  }

  const parts = cleaned.split(/\s*U\s*/i).map((p) => p.trim()).filter(Boolean);
  const rays: SolutionRay[] = [];
  for (const part of parts) {
    const ray = parseOneInterval(part);
    if (!ray) {
      return {
        rays: [],
        error: `Could not parse interval “${part}”. Use forms like (2,8], (−∞,5), [3,∞).`,
      };
    }
    // Validate reversed finite endpoints
    if (
      ray.left != null &&
      ray.right != null &&
      ray.left > ray.right + EPS
    ) {
      return {
        rays: [],
        error: 'Left endpoint cannot exceed right endpoint.',
      };
    }
    if (
      ray.left != null &&
      ray.right != null &&
      Math.abs(ray.left - ray.right) < EPS &&
      !(ray.leftInclusive && ray.rightInclusive)
    ) {
      // (a,a) empty — skip / empty contribution
      continue;
    }
    rays.push(ray);
  }
  return { rays };
}

/** Intersection of two connected rays (empty if disjoint). */
export function intersectRays(
  a: SolutionRay,
  b: SolutionRay,
): SolutionRay[] {
  let left: number | null;
  let leftInclusive: boolean;
  if (a.left == null && b.left == null) {
    left = null;
    leftInclusive = false;
  } else if (a.left == null) {
    left = b.left;
    leftInclusive = b.leftInclusive;
  } else if (b.left == null) {
    left = a.left;
    leftInclusive = a.leftInclusive;
  } else if (a.left > b.left + EPS) {
    left = a.left;
    leftInclusive = a.leftInclusive;
  } else if (b.left > a.left + EPS) {
    left = b.left;
    leftInclusive = b.leftInclusive;
  } else {
    left = a.left;
    leftInclusive = a.leftInclusive && b.leftInclusive;
  }

  let right: number | null;
  let rightInclusive: boolean;
  if (a.right == null && b.right == null) {
    right = null;
    rightInclusive = false;
  } else if (a.right == null) {
    right = b.right;
    rightInclusive = b.rightInclusive;
  } else if (b.right == null) {
    right = a.right;
    rightInclusive = a.rightInclusive;
  } else if (a.right < b.right - EPS) {
    right = a.right;
    rightInclusive = a.rightInclusive;
  } else if (b.right < a.right - EPS) {
    right = b.right;
    rightInclusive = b.rightInclusive;
  } else {
    right = a.right;
    rightInclusive = a.rightInclusive && b.rightInclusive;
  }

  if (left != null && right != null) {
    if (left > right + EPS) return [];
    if (Math.abs(left - right) < EPS) {
      if (leftInclusive && rightInclusive) {
        return [
          {
            left,
            leftInclusive: true,
            right,
            rightInclusive: true,
          },
        ];
      }
      return [];
    }
  }

  return [{ left, leftInclusive, right, rightInclusive }];
}

export function convertCompoundJoin(
  leftOp: CompareOp,
  leftBound: number,
  join: CompoundJoin,
  rightOp: CompareOp,
  rightBound: number,
): { rays: SolutionRay[]; inequality: string; steps: string[] } {
  const a = convertSimple(leftOp, leftBound);
  const b = convertSimple(rightOp, rightBound);
  const inequality = `x ${OP_SYMBOL[leftOp]} ${formatNum(leftBound)} ${join === 'and' ? 'AND' : 'OR'} x ${OP_SYMBOL[rightOp]} ${formatNum(rightBound)}`;
  const steps = [
    `Compound ${JOIN_LABELS[join]}: ${inequality}.`,
    ...a.steps.slice(1),
    ...b.steps.slice(1),
  ];

  if (join === 'or') {
    steps.push('OR → union the solution sets.');
    return { rays: [...a.rays, ...b.rays], inequality, steps };
  }

  steps.push('AND → intersect the solution sets.');
  const rays =
    a.rays.length && b.rays.length
      ? intersectRays(a.rays[0]!, b.rays[0]!)
      : [];
  if (rays.length === 0) {
    steps.push('Intersection is empty.');
  }
  return { rays, inequality, steps };
}

export function convertInequalityToInterval(
  kind: InequalityKind,
  args: {
    simpleOp?: CompareOp;
    bound?: number;
    low?: number;
    lowOp?: CompareOp;
    highOp?: CompareOp;
    high?: number;
    compoundJoin?: CompoundJoin;
    leftOp?: CompareOp;
    leftBound?: number;
    rightOp?: CompareOp;
    rightBound?: number;
  },
): IntervalNotationResult {
  let solved: { rays: SolutionRay[]; inequality: string; steps: string[] };

  if (kind === 'two-sided') {
    solved = convertCompoundAnd(
      args.low!,
      args.lowOp!,
      args.highOp!,
      args.high!,
    );
  } else if (kind === 'compound') {
    solved = convertCompoundJoin(
      args.leftOp!,
      args.leftBound!,
      args.compoundJoin ?? 'or',
      args.rightOp!,
      args.rightBound!,
    );
  } else {
    solved = convertSimple(args.simpleOp!, args.bound!);
  }

  const empty = solved.rays.length === 0;
  const allReals =
    solved.rays.length === 1 &&
    solved.rays[0]!.left == null &&
    solved.rays[0]!.right == null;
  const intervalNotation = calculateIntervalNotation(solved.rays);
  const { min: viewMin, max: viewMax } = viewWindow(solved.rays);
  const steps = [
    `Mode: ${MODE_LABELS['to-interval']}`,
    `Kind: ${KIND_LABELS[kind]}`,
    ...solved.steps,
    `Interval notation: ${intervalNotation}`,
  ];

  return {
    mode: 'to-interval',
    inequalityDisplay: solved.inequality,
    intervalNotation,
    rays: solved.rays,
    empty,
    allReals,
    endpointSummary: endpointSummary(solved.rays),
    primaryResult: intervalNotation,
    steps,
    secondaryLines: [
      solved.inequality,
      intervalNotation,
      endpointSummary(solved.rays),
    ],
    explanation: empty
      ? 'Empty solution set.'
      : allReals
        ? 'All real numbers.'
        : `Interval notation: ${intervalNotation}.`,
    viewMin,
    viewMax,
  };
}

export function convertIntervalToInequality(
  text: string,
): IntervalNotationResult | { error: string } {
  const parsed = parseIntervalNotation(text);
  if (parsed.error) return { error: parsed.error };

  const rays = parsed.rays;
  const empty = rays.length === 0;
  const allReals =
    rays.length === 1 && rays[0]!.left == null && rays[0]!.right == null;
  const intervalNotation = calculateIntervalNotation(rays);
  const inequalityDisplay = raysToInequality(rays);
  const { min: viewMin, max: viewMax } = viewWindow(rays);

  const steps = [
    `Mode: ${MODE_LABELS['to-inequality']}`,
    `Parsed interval: ${intervalNotation}`,
    'Parentheses exclude endpoints; brackets include them.',
    'Infinity always uses parentheses.',
    `Inequality form: ${inequalityDisplay}`,
  ];

  return {
    mode: 'to-inequality',
    inequalityDisplay,
    intervalNotation,
    rays,
    empty,
    allReals,
    endpointSummary: endpointSummary(rays),
    primaryResult: inequalityDisplay,
    steps,
    secondaryLines: [intervalNotation, inequalityDisplay],
    explanation: empty
      ? 'Empty solution set.'
      : allReals
        ? 'All real numbers.'
        : `Inequality: ${inequalityDisplay}.`,
    viewMin,
    viewMax,
  };
}

export function formatResultSummary(
  result: IntervalNotationResult,
  pageUrl: string,
): string {
  return [
    'Interval Notation Calculator',
    result.inequalityDisplay,
    result.intervalNotation,
    result.endpointSummary,
    ...result.steps,
    pageUrl,
  ].join('\n');
}
