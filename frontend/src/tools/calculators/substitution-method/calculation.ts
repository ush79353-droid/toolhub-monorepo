/**
 * Substitution method for 2×2 linear systems — pure engine.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type SolutionKind,
  type SubstitutionResult,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

const SNAP = 1e12;
const EPS = 1e-10;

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

export function nearZero(n: number): boolean {
  return Math.abs(n) <= EPS;
}

export function formatNum(n: number, precision = 12): string {
  const v = snap(n);
  if (Object.is(v, -0) || nearZero(v)) return '0';
  const neg = v < 0;
  const abs = Math.abs(v);
  let body: string;
  if (Number.isInteger(abs) || Math.abs(abs - Math.round(abs)) < 1e-10) {
    body = String(Math.round(abs));
  } else {
    // Prefer simple fractions for common values
    for (const den of [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 16]) {
      const num = Math.round(abs * den);
      if (Math.abs(abs - num / den) < 1e-9) {
        body = `${num}/${den}`;
        return neg ? `−${body}` : body;
      }
    }
    const p = Math.min(12, Math.max(0, Math.round(precision)));
    body = abs.toFixed(p).replace(/\.?0+$/, '') || '0';
  }
  return neg ? `−${body}` : body;
}

function term(coeff: number, mono: string, first: boolean, precision: number): string {
  if (nearZero(coeff)) return '';
  const abs = Math.abs(coeff);
  const body =
    mono === ''
      ? formatNum(abs, precision)
      : Math.abs(abs - 1) < EPS
        ? mono
        : `${formatNum(abs, precision)}${mono}`;
  if (first) return coeff < 0 ? `−${body}` : body;
  return coeff < 0 ? ` − ${body}` : ` + ${body}`;
}

export function formatLinearEquation(
  a: number,
  b: number,
  c: number,
  precision = 12,
): string {
  const left =
    [term(a, 'x', true, precision), term(b, 'y', false, precision)].filter(
      Boolean,
    ).join('') || '0';
  return `${left} = ${formatNum(c, precision)}`;
}

export function determinants(
  a1: number,
  b1: number,
  c1: number,
  a2: number,
  b2: number,
  c2: number,
): { delta: number; deltaX: number; deltaY: number } {
  return {
    delta: snap(a1 * b2 - a2 * b1),
    deltaX: snap(c1 * b2 - c2 * b1),
    deltaY: snap(a1 * c2 - a2 * c1),
  };
}

export function classifySystem(
  delta: number,
  deltaX: number,
  deltaY: number,
): SolutionKind {
  if (!nearZero(delta)) return 'unique';
  if (nearZero(deltaX) && nearZero(deltaY)) return 'infinite';
  return 'none';
}

function kindLabel(kind: SolutionKind): string {
  switch (kind) {
    case 'unique':
      return 'Unique solution';
    case 'infinite':
      return 'Infinitely many solutions';
    case 'none':
      return 'No solution';
  }
}

/** Prefer isolating a variable with coefficient ±1, else nonzero on eq1 then eq2. */
export function chooseIsolation(
  a1: number,
  b1: number,
  a2: number,
  b2: number,
): { eq: 1 | 2; variable: 'x' | 'y' } | null {
  type Cand = { eq: 1 | 2; variable: 'x' | 'y'; coeff: number; score: number };
  const cands: Cand[] = [];
  const push = (eq: 1 | 2, variable: 'x' | 'y', coeff: number) => {
    if (nearZero(coeff)) return;
    const abs = Math.abs(coeff);
    const score = Math.abs(abs - 1) < EPS ? 0 : abs;
    cands.push({ eq, variable, coeff, score });
  };
  push(1, 'x', a1);
  push(1, 'y', b1);
  push(2, 'x', a2);
  push(2, 'y', b2);
  if (!cands.length) return null;
  cands.sort((a, b) => a.score - b.score || a.eq - b.eq);
  const best = cands[0]!;
  return { eq: best.eq, variable: best.variable };
}

function verifyPoint(
  a1: number,
  b1: number,
  c1: number,
  a2: number,
  b2: number,
  c2: number,
  x: number,
  y: number,
  precision: number,
): string {
  const r1 = snap(a1 * x + b1 * y);
  const r2 = snap(a2 * x + b2 * y);
  const ok1 = Math.abs(r1 - c1) < 1e-8;
  const ok2 = Math.abs(r2 - c2) < 1e-8;
  return ok1 && ok2
    ? `Verification: both equations hold (${formatNum(r1, precision)} = ${formatNum(c1, precision)}, ${formatNum(r2, precision)} = ${formatNum(c2, precision)}).`
    : `Verification residuals: eq1 → ${formatNum(r1, precision)} (want ${formatNum(c1, precision)}), eq2 → ${formatNum(r2, precision)} (want ${formatNum(c2, precision)}).`;
}

function buildSubstitutionSteps(
  a1: number,
  b1: number,
  c1: number,
  a2: number,
  b2: number,
  c2: number,
  kind: SolutionKind,
  isolation: { eq: 1 | 2; variable: 'x' | 'y' } | null,
  x: number | null,
  y: number | null,
  precision: number,
): string[] {
  const f = (n: number) => formatNum(n, precision);
  const eq1 = formatLinearEquation(a1, b1, c1, precision);
  const eq2 = formatLinearEquation(a2, b2, c2, precision);
  const steps: string[] = [
    `Step 1 — Write the system: ${eq1}  ·  ${eq2}`,
  ];

  if (!isolation) {
    steps.push(
      'Step 2 — Both left sides are zero; classify via constants only.',
      kind === 'infinite'
        ? 'Step 3 — 0 = 0 identities → infinitely many solutions.'
        : 'Step 3 — Inconsistent constants → no solution.',
    );
    return steps;
  }

  const fromEq = isolation.eq;
  const v = isolation.variable;
  const aa = fromEq === 1 ? a1 : a2;
  const bb = fromEq === 1 ? b1 : b2;
  const cc = fromEq === 1 ? c1 : c2;
  const oa = fromEq === 1 ? a2 : a1;
  const ob = fromEq === 1 ? b2 : b1;
  const oc = fromEq === 1 ? c2 : c1;

  steps.push(
    `Step 2 — Isolate ${v} from equation ${fromEq} (coefficient ${f(v === 'x' ? aa : bb)}).`,
  );

  if (v === 'x') {
    // x = (c − b y) / a
    steps.push(
      `Step 3 — Rearrange: x = (${f(cc)} − (${f(bb)})y) / ${f(aa)}`,
    );
    steps.push(
      `Step 4 — Substitute into the other equation: ${f(oa)}((${f(cc)} − (${f(bb)})y)/${f(aa)}) + (${f(ob)})y = ${f(oc)}`,
    );
    steps.push(
      `Step 5 — Clear denominator: ${f(oa)}(${f(cc)} − (${f(bb)})y) + ${f(aa * ob)}y = ${f(aa * oc)}`,
    );
    const delta = snap(aa * ob - oa * bb); // a_iso * b_other - a_other * b_iso
    const dy = snap(aa * oc - oa * cc);
    steps.push(
      `Step 6 — Collect y terms: (${f(delta)})y = ${f(dy)}`,
    );

    if (kind === 'unique' && y != null && x != null) {
      steps.push(`Step 7 — Solve: y = ${f(y)}`);
      steps.push(
        `Step 8 — Back-substitute: x = (${f(cc)} − (${f(bb)})(${f(y)})) / ${f(aa)} = ${f(x)}`,
      );
      steps.push(
        `Step 9 — ${verifyPoint(a1, b1, c1, a2, b2, c2, x, y, precision)}`,
      );
    } else if (kind === 'infinite') {
      steps.push(
        'Step 7 — Coefficient of y is 0 and the equation is 0 = 0 → infinitely many solutions (same line).',
      );
    } else {
      steps.push(
        'Step 7 — Coefficient of y is 0 with a nonzero constant → no solution (parallel lines).',
      );
    }
  } else {
    // y = (c − a x) / b
    steps.push(
      `Step 3 — Rearrange: y = (${f(cc)} − (${f(aa)})x) / ${f(bb)}`,
    );
    steps.push(
      `Step 4 — Substitute into the other equation: (${f(oa)})x + ${f(ob)}((${f(cc)} − (${f(aa)})x)/${f(bb)}) = ${f(oc)}`,
    );
    steps.push(
      `Step 5 — Clear denominator: ${f(oa * bb)}x + ${f(ob)}(${f(cc)} − (${f(aa)})x) = ${f(bb * oc)}`,
    );
    const delta = snap(oa * bb - ob * aa);
    const dx = snap(bb * oc - ob * cc);
    steps.push(
      `Step 6 — Collect x terms: (${f(delta)})x = ${f(dx)}`,
    );

    if (kind === 'unique' && x != null && y != null) {
      steps.push(`Step 7 — Solve: x = ${f(x)}`);
      steps.push(
        `Step 8 — Back-substitute: y = (${f(cc)} − (${f(aa)})(${f(x)})) / ${f(bb)} = ${f(y)}`,
      );
      steps.push(
        `Step 9 — ${verifyPoint(a1, b1, c1, a2, b2, c2, x, y, precision)}`,
      );
    } else if (kind === 'infinite') {
      steps.push(
        'Step 7 — Coefficient of x is 0 and the equation is 0 = 0 → infinitely many solutions (same line).',
      );
    } else {
      steps.push(
        'Step 7 — Coefficient of x is 0 with a nonzero constant → no solution (parallel lines).',
      );
    }
  }

  return steps;
}

export function buildSubstitutionResult(
  a1: number,
  b1: number,
  c1: number,
  a2: number,
  b2: number,
  c2: number,
  precision: number,
): SubstitutionResult {
  const p = Math.min(12, Math.max(0, Math.round(precision)));
  const { delta, deltaX, deltaY } = determinants(a1, b1, c1, a2, b2, c2);
  const kind = classifySystem(delta, deltaX, deltaY);
  const isolation = chooseIsolation(a1, b1, a2, b2);
  const eq1 = formatLinearEquation(a1, b1, c1, p);
  const eq2 = formatLinearEquation(a2, b2, c2, p);

  let x: number | null = null;
  let y: number | null = null;
  if (kind === 'unique') {
    x = snap(deltaX / delta);
    y = snap(deltaY / delta);
  }

  const formattedX = x == null ? null : formatNum(x, p);
  const formattedY = y == null ? null : formatNum(y, p);

  let primaryResult: string;
  let explanation: string;
  if (kind === 'unique') {
    primaryResult = `x = ${formattedX}, y = ${formattedY}`;
    explanation = `Unique solution of ${eq1} and ${eq2}: (${formattedX}, ${formattedY}).`;
  } else if (kind === 'infinite') {
    primaryResult = 'Infinitely many solutions';
    explanation =
      'Both equations represent the same line (dependent system).';
  } else {
    primaryResult = 'No solution';
    explanation =
      'The equations are inconsistent (parallel distinct lines).';
  }

  const verification =
    kind === 'unique' && x != null && y != null
      ? verifyPoint(a1, b1, c1, a2, b2, c2, x, y, p)
      : null;

  const steps = buildSubstitutionSteps(
    a1,
    b1,
    c1,
    a2,
    b2,
    c2,
    kind,
    isolation,
    x,
    y,
    p,
  );

  return {
    a1,
    b1,
    c1,
    a2,
    b2,
    c2,
    delta,
    deltaX,
    deltaY,
    kind,
    kindLabel: kindLabel(kind),
    x,
    y,
    formattedX,
    formattedY,
    eq1,
    eq2,
    isolatedVar: isolation?.variable ?? null,
    isolatedFrom: isolation?.eq ?? null,
    precision: p,
    primaryResult,
    verification,
    steps,
    secondaryLines: [
      eq1,
      eq2,
      `D = ${formatNum(delta, p)}`,
      kindLabel(kind),
      primaryResult,
    ],
    explanation,
  };
}

export function formatResultSummary(
  result: SubstitutionResult,
  pageUrl: string,
): string {
  return [
    result.primaryResult,
    ...result.secondaryLines,
    result.verification,
    ...result.steps,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
