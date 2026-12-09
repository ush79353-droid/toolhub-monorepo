/**
 * Square of a binomial — (a±b)² and (ax+b)² expansions + optional solver.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type BinomialForm,
  type SquareOfBinomialResult,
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
    // Prefer simple fractions for common halves/quarters
    for (const den of [2, 3, 4, 5, 6, 8, 10, 12, 16]) {
      const num = Math.round(abs * den);
      if (Math.abs(abs - num / den) < 1e-10) {
        body = `${num}/${den}`;
        return neg ? `−${body}` : body;
      }
    }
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

export function formatQuadratic(c1: number, c2: number, c3: number): string {
  const t1 = coeffPrefix(c1, 'x²', true);
  const t2 = coeffPrefix(c2, 'x', !t1);
  const t3 = coeffPrefix(c3, '', !(t1 || t2));
  return `${t1}${t2}${t3}` || '0';
}

export function formatLinearTerm(coeff: number): string {
  if (Math.abs(coeff) < EPS) return '0';
  if (Math.abs(coeff - 1) < EPS) return 'x';
  if (Math.abs(coeff + 1) < EPS) return '−x';
  return `${formatNum(coeff)}x`;
}

export function formatBinomialDisplay(
  a: number,
  b: number,
  form: BinomialForm,
  withX: boolean,
): string {
  const left = withX ? formatLinearTerm(a) : formatNum(a);
  if (Math.abs(b) < EPS) return `(${left})²`;
  const sign =
    form === 'diff' ? (b >= 0 ? '−' : '+') : b >= 0 ? '+' : '−';
  const absB = formatNum(Math.abs(b));
  // For sum form with negative b, show a − |b|; for diff with negative b, a + |b|
  if (form === 'sum') {
    return `(${left} ${b >= 0 ? '+' : '−'} ${formatNum(Math.abs(b))})²`;
  }
  return `(${left} ${b >= 0 ? '−' : '+'} ${absB})²`;
}

/** (a±b)² with numeric a, b → scalar or keep as a²±2ab+b² string when needed. */
export function expandSimple(
  a: number,
  b: number,
  form: BinomialForm,
): SquareOfBinomialResult {
  const aa = snap(a);
  const bb = snap(b);
  const sign = form === 'diff' ? -1 : 1;
  const a2 = snap(aa * aa);
  const middle = snap(sign * 2 * aa * bb);
  const b2 = snap(bb * bb);
  const total = snap(a2 + middle + b2);
  const original = formatBinomialDisplay(aa, bb, form, false);
  const identity =
    form === 'sum'
      ? '(a + b)² = a² + 2ab + b²'
      : '(a − b)² = a² − 2ab + b²';
  const substitution = `${formatNum(aa)}² ${sign > 0 ? '+' : '−'} 2(${formatNum(aa)})(${formatNum(bb)}) + ${formatNum(bb)}²`;
  const expandedParts = [
    formatNum(a2),
    middle === 0
      ? ''
      : middle > 0
        ? ` + ${formatNum(middle)}`
        : ` − ${formatNum(Math.abs(middle))}`,
    b2 === 0
      ? ''
      : ` + ${formatNum(b2)}`,
  ].join('');
  const expanded = `${expandedParts} = ${formatNum(total)}`;

  return {
    mode: 'simple',
    form,
    original,
    identity,
    substitution,
    expanded: formatNum(total),
    primaryResult: formatNum(total),
    a2,
    middle,
    b2,
    solvedValues: [],
    steps: [
      `Step 1 — Binomial: ${original}`,
      `Step 2 — Identity: ${identity}`,
      `Step 3 — Substitute: ${substitution}`,
      `Step 4 — First square: ${formatNum(aa)}² = ${formatNum(a2)}`,
      `Step 5 — Middle term: ${sign > 0 ? '+' : '−'}2·${formatNum(aa)}·${formatNum(bb)} = ${formatNum(middle)}`,
      `Step 6 — Second square: ${formatNum(bb)}² = ${formatNum(b2)}`,
      `Step 7 — Combine: ${formatNum(a2)} ${middle >= 0 ? '+' : '−'} ${formatNum(Math.abs(middle))} + ${formatNum(b2)} = ${formatNum(total)}`,
      `Step 8 — Final answer: ${formatNum(total)}`,
    ],
    secondaryLines: [original, identity, expanded],
    explanation: `${original} = ${formatNum(total)}`,
  };
}

/** (ax+b)² → a²x² + 2abx + b² (b may be negative for ax−|b|). */
export function expandLinear(a: number, b: number): SquareOfBinomialResult {
  const aa = snap(a);
  const bb = snap(b);
  const a2 = snap(aa * aa);
  const middle = snap(2 * aa * bb);
  const b2 = snap(bb * bb);
  const original = formatBinomialDisplay(aa, bb, 'sum', true);
  const identity = '(ax + b)² = a²x² + 2abx + b²';
  const left = formatLinearTerm(aa);
  const substitution = `(${left})² + 2(${left})(${formatNum(bb)}) + (${formatNum(bb)})²`;
  const expanded = formatQuadratic(a2, middle, b2);

  return {
    mode: 'linear',
    form: 'sum',
    original,
    identity,
    substitution,
    expanded,
    primaryResult: expanded,
    a2,
    middle,
    b2,
    solvedValues: [],
    steps: [
      `Step 1 — Binomial: ${original}`,
      `Step 2 — Identity: ${identity}`,
      `Step 3 — Substitute: ${substitution}`,
      `Step 4 — a²x²: (${formatNum(aa)})²x² = ${formatNum(a2)}x²`,
      `Step 5 — Middle: 2·${formatNum(aa)}·${formatNum(bb)}x = ${formatNum(middle)}x`,
      `Step 6 — b²: (${formatNum(bb)})² = ${formatNum(b2)}`,
      `Step 7 — Combine: ${expanded}`,
      `Step 8 — Final answer: ${expanded}`,
    ],
    secondaryLines: [original, identity, expanded],
    explanation: `${original} = ${expanded}`,
  };
}

export type SolveLinearInput = {
  a: number | null;
  b: number | null;
  middleM: number | null;
  constantC: number | null;
  target: 'a' | 'b';
};

export function solveLinearUnknown(
  input: SolveLinearInput,
): { values: number[]; message: string } | { error: string } {
  const { a, b, middleM, constantC, target } = input;

  if (target === 'b') {
    if (a == null || Math.abs(a) < EPS) {
      return { error: 'Enter a nonzero coefficient a to solve for b.' };
    }
    const fromM =
      middleM != null ? [snap(middleM / (2 * a))] : null;
    const fromC =
      constantC != null
        ? constantC < -EPS
          ? ('neg' as const)
          : constantC < EPS
            ? [0]
            : [snap(Math.sqrt(constantC)), snap(-Math.sqrt(constantC))]
        : null;
    if (fromC === 'neg') {
      return { error: 'Constant term c = b² cannot be negative for real b.' };
    }
    if (!fromM && !fromC) {
      return {
        error:
          'Provide the middle coefficient m = 2ab and/or the constant c = b².',
      };
    }
    if (fromM && fromC) {
      const match = fromC.filter(
        (v) => Math.abs(v - fromM[0]!) < 1e-8,
      );
      if (!match.length) {
        return {
          error: `Inconsistent data: m/(2a) = ${formatNum(fromM[0]!)} but ±√c = ${fromC.map(formatNum).join(', ')}.`,
        };
      }
      return {
        values: match,
        message: `b = ${match.map(formatNum).join(' or ')} (consistent with m and c)`,
      };
    }
    if (fromM) {
      return {
        values: fromM,
        message: `b = m/(2a) = ${formatNum(fromM[0]!)}`,
      };
    }
    return {
      values: fromC!,
      message: `b = ±√c = ${fromC!.map(formatNum).join(' or ')}`,
    };
  }

  // target a
  if (b == null) {
    return { error: 'Enter b to solve for a.' };
  }
  if (Math.abs(b) < EPS && middleM != null && Math.abs(middleM) > EPS) {
    return { error: 'If b = 0 then m = 2ab must be 0.' };
  }
  if (middleM == null) {
    return {
      error: 'Provide the middle coefficient m = 2ab to solve for a.',
    };
  }
  if (Math.abs(b) < EPS) {
    return {
      values: [],
      message: 'With b = 0 and m = 0, a is free (any real).',
    };
  }
  const val = snap(middleM / (2 * b));
  if (constantC != null) {
    const expect = snap(b * b);
    if (Math.abs(expect - constantC) > 1e-8) {
      return {
        error: `Inconsistent: b² = ${formatNum(expect)} ≠ c = ${formatNum(constantC)}.`,
      };
    }
  }
  return {
    values: [val],
    message: `a = m/(2b) = ${formatNum(val)}`,
  };
}

export function buildSolvedLinearResult(
  a: number,
  b: number,
  solvedNote: string,
  solvedValues: string[],
): SquareOfBinomialResult {
  const base = expandLinear(a, b);
  return {
    ...base,
    solvedValues,
    primaryResult: `${base.expanded} · ${solvedNote}`,
    explanation: `${solvedNote}. Then ${base.original} = ${base.expanded}`,
    steps: [
      `Step 1 — Solve unknown: ${solvedNote}`,
      ...base.steps.map((s, i) =>
        s.replace(/^Step (\d+)/, (_, n) => `Step ${Number(n) + 1}`),
      ),
    ],
    secondaryLines: [solvedNote, ...base.secondaryLines],
  };
}

export function formatResultSummary(
  result: SquareOfBinomialResult,
  pageUrl: string,
): string {
  return [
    result.primaryResult,
    result.original,
    result.identity,
    result.substitution,
    result.expanded,
    ...result.solvedValues,
    ...result.steps,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
