/**
 * Elimination method for 2×2 linear systems — pure engine.
 */

import {
  DISCLAIMER,
  ELIMINATE_LABELS,
  MODEL_NOTE,
  type EliminateTarget,
  type EliminationResult,
  type LineGraphData,
  type SolutionKind,
} from './types';

export { DISCLAIMER, MODEL_NOTE, ELIMINATE_LABELS };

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
  else body = abs.toPrecision(12).replace(/\.?0+$/, '') || '0';
  return neg ? `−${body}` : body;
}

function nearZero(n: number): boolean {
  return Math.abs(n) <= EPS;
}

function term(coeff: number, mono: string, first: boolean): string {
  if (nearZero(coeff)) return '';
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

export function formatLinearEquation(
  a: number,
  b: number,
  c: number,
): string {
  const left =
    [term(a, 'x', true), term(b, 'y', false)].filter(Boolean).join('') || '0';
  return `${left} = ${formatNum(c)}`;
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

/** Prefer the variable with already-matching |coeffs|, else smaller multipliers. */
export function chooseEliminateTarget(
  a1: number,
  b1: number,
  a2: number,
  b2: number,
): 'x' | 'y' {
  const axReady =
    !nearZero(a1) && !nearZero(a2) && nearZero(Math.abs(a1) - Math.abs(a2));
  const byReady =
    !nearZero(b1) && !nearZero(b2) && nearZero(Math.abs(b1) - Math.abs(b2));
  if (axReady && !byReady) return 'x';
  if (byReady && !axReady) return 'y';
  if (nearZero(a1) && nearZero(a2) && (!nearZero(b1) || !nearZero(b2))) {
    return 'x'; // x already gone
  }
  if (nearZero(b1) && nearZero(b2) && (!nearZero(a1) || !nearZero(a2))) {
    return 'y'; // y already gone
  }
  // Cost proxy: |m1| + |m2| for making opposite coeffs
  const costX =
    nearZero(a1) && nearZero(a2)
      ? Number.POSITIVE_INFINITY
      : Math.abs(a2) + Math.abs(a1);
  const costY =
    nearZero(b1) && nearZero(b2)
      ? Number.POSITIVE_INFINITY
      : Math.abs(b2) + Math.abs(b1);
  if (costY < costX) return 'y';
  return 'x';
}

function lineFromEquation(a: number, b: number, c: number): LineGraphData {
  const label = formatLinearEquation(a, b, c);
  if (nearZero(a) && nearZero(b)) {
    return { kind: 'invalid', label };
  }
  if (nearZero(b)) {
    return { kind: 'vertical', xConst: snap(c / a), label };
  }
  if (nearZero(a)) {
    return { kind: 'horizontal', m: 0, intercept: snap(c / b), label };
  }
  return {
    kind: 'slope',
    m: snap(-a / b),
    intercept: snap(c / b),
    label,
  };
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
): string {
  const r1 = snap(a1 * x + b1 * y);
  const r2 = snap(a2 * x + b2 * y);
  const ok1 = nearZero(r1 - c1) || Math.abs(r1 - c1) < 1e-8;
  const ok2 = nearZero(r2 - c2) || Math.abs(r2 - c2) < 1e-8;
  return ok1 && ok2
    ? `Verification: both equations hold (${formatNum(r1)} = ${formatNum(c1)}, ${formatNum(r2)} = ${formatNum(c2)}).`
    : `Verification residuals: eq1 → ${formatNum(r1)} (want ${formatNum(c1)}), eq2 → ${formatNum(r2)} (want ${formatNum(c2)}).`;
}

function buildStepsEliminateX(
  a1: number,
  b1: number,
  c1: number,
  a2: number,
  b2: number,
  c2: number,
  kind: SolutionKind,
  x: number | null,
  y: number | null,
): string[] {
  const steps: string[] = [];
  steps.push(`System: ${formatLinearEquation(a1, b1, c1)}`);
  steps.push(`        ${formatLinearEquation(a2, b2, c2)}`);
  steps.push('Eliminate x.');

  if (nearZero(a1) && nearZero(a2)) {
    steps.push('Both x-coefficients are already 0 — x is already eliminated.');
  } else if (nearZero(a1 - a2) && !nearZero(a1)) {
    steps.push(
      `Coefficients of x are equal (${formatNum(a1)}). Subtract equation 2 from equation 1.`,
    );
    const by = snap(b1 - b2);
    const cy = snap(c1 - c2);
    steps.push(
      `(${formatLinearEquation(a1, b1, c1)}) − (${formatLinearEquation(a2, b2, c2)})`,
    );
    steps.push(`${formatLinearEquation(0, by, cy)}`);
  } else if (nearZero(a1 + a2) && !nearZero(a1)) {
    steps.push(
      `Coefficients of x are opposite (${formatNum(a1)} and ${formatNum(a2)}). Add the equations.`,
    );
    const by = snap(b1 + b2);
    const cy = snap(c1 + c2);
    steps.push(
      `(${formatLinearEquation(a1, b1, c1)}) + (${formatLinearEquation(a2, b2, c2)})`,
    );
    steps.push(`${formatLinearEquation(0, by, cy)}`);
  } else {
    const m1 = a2;
    const m2 = -a1;
    steps.push(
      `Multiply equation 1 by ${formatNum(m1)} and equation 2 by ${formatNum(m2)}.`,
    );
    const A1 = snap(m1 * a1);
    const B1 = snap(m1 * b1);
    const C1 = snap(m1 * c1);
    const A2 = snap(m2 * a2);
    const B2 = snap(m2 * b2);
    const C2 = snap(m2 * c2);
    steps.push(`→ ${formatLinearEquation(A1, B1, C1)}`);
    steps.push(`→ ${formatLinearEquation(A2, B2, C2)}`);
    steps.push('Add the scaled equations:');
    const by = snap(B1 + B2);
    const cy = snap(C1 + C2);
    steps.push(`${formatLinearEquation(0, by, cy)}`);
  }

  if (kind === 'unique' && y != null && x != null) {
    steps.push(`Solve for y: y = ${formatNum(y)}`);
    steps.push(
      `Substitute into equation 1: ${formatNum(a1)}x + ${formatNum(b1)}(${formatNum(y)}) = ${formatNum(c1)}`,
    );
    steps.push(`x = ${formatNum(x)}`);
    steps.push(`Final answer: (x, y) = (${formatNum(x)}, ${formatNum(y)})`);
  } else if (kind === 'infinite') {
    steps.push(
      'The resulting identity shows the equations are dependent — infinitely many solutions.',
    );
  } else {
    steps.push(
      'The resulting contradiction shows the system is inconsistent — no solution.',
    );
  }
  return steps;
}

function buildStepsEliminateY(
  a1: number,
  b1: number,
  c1: number,
  a2: number,
  b2: number,
  c2: number,
  kind: SolutionKind,
  x: number | null,
  y: number | null,
): string[] {
  const steps: string[] = [];
  steps.push(`System: ${formatLinearEquation(a1, b1, c1)}`);
  steps.push(`        ${formatLinearEquation(a2, b2, c2)}`);
  steps.push('Eliminate y.');

  if (nearZero(b1) && nearZero(b2)) {
    steps.push('Both y-coefficients are already 0 — y is already eliminated.');
  } else if (nearZero(b1 - b2) && !nearZero(b1)) {
    steps.push(
      `Coefficients of y are equal (${formatNum(b1)}). Subtract equation 2 from equation 1.`,
    );
    const ax = snap(a1 - a2);
    const cx = snap(c1 - c2);
    steps.push(
      `(${formatLinearEquation(a1, b1, c1)}) − (${formatLinearEquation(a2, b2, c2)})`,
    );
    steps.push(`${formatLinearEquation(ax, 0, cx)}`);
  } else if (nearZero(b1 + b2) && !nearZero(b1)) {
    steps.push(
      `Coefficients of y are opposite (${formatNum(b1)} and ${formatNum(b2)}). Add the equations.`,
    );
    const ax = snap(a1 + a2);
    const cx = snap(c1 + c2);
    steps.push(
      `(${formatLinearEquation(a1, b1, c1)}) + (${formatLinearEquation(a2, b2, c2)})`,
    );
    steps.push(`${formatLinearEquation(ax, 0, cx)}`);
  } else {
    const m1 = b2;
    const m2 = -b1;
    steps.push(
      `Multiply equation 1 by ${formatNum(m1)} and equation 2 by ${formatNum(m2)}.`,
    );
    const A1 = snap(m1 * a1);
    const B1 = snap(m1 * b1);
    const C1 = snap(m1 * c1);
    const A2 = snap(m2 * a2);
    const B2 = snap(m2 * b2);
    const C2 = snap(m2 * c2);
    steps.push(`→ ${formatLinearEquation(A1, B1, C1)}`);
    steps.push(`→ ${formatLinearEquation(A2, B2, C2)}`);
    steps.push('Add the scaled equations:');
    const ax = snap(A1 + A2);
    const cx = snap(C1 + C2);
    steps.push(`${formatLinearEquation(ax, 0, cx)}`);
  }

  if (kind === 'unique' && y != null && x != null) {
    steps.push(`Solve for x: x = ${formatNum(x)}`);
    steps.push(
      `Substitute into equation 1: ${formatNum(a1)}(${formatNum(x)}) + ${formatNum(b1)}y = ${formatNum(c1)}`,
    );
    steps.push(`y = ${formatNum(y)}`);
    steps.push(`Final answer: (x, y) = (${formatNum(x)}, ${formatNum(y)})`);
  } else if (kind === 'infinite') {
    steps.push(
      'The resulting identity shows the equations are dependent — infinitely many solutions.',
    );
  } else {
    steps.push(
      'The resulting contradiction shows the system is inconsistent — no solution.',
    );
  }
  return steps;
}

export function buildEliminationResult(
  a1: number,
  b1: number,
  c1: number,
  a2: number,
  b2: number,
  c2: number,
  eliminate: EliminateTarget,
): EliminationResult {
  const { delta, deltaX, deltaY } = determinants(a1, b1, c1, a2, b2, c2);
  const kind = classifySystem(delta, deltaX, deltaY);
  const eliminateUsed =
    eliminate === 'auto'
      ? chooseEliminateTarget(a1, b1, a2, b2)
      : eliminate;

  let x: number | null = null;
  let y: number | null = null;
  if (kind === 'unique') {
    x = snap(deltaX / delta);
    y = snap(deltaY / delta);
  }

  const eq1 = formatLinearEquation(a1, b1, c1);
  const eq2 = formatLinearEquation(a2, b2, c2);
  const steps =
    eliminateUsed === 'x'
      ? buildStepsEliminateX(a1, b1, c1, a2, b2, c2, kind, x, y)
      : buildStepsEliminateY(a1, b1, c1, a2, b2, c2, kind, x, y);

  let primaryResult: string;
  let explanation: string;
  let verification: string | null = null;
  const secondaryLines: string[] = [
    `Δ = a₁b₂ − a₂b₁ = ${formatNum(delta)}`,
    `Δx = ${formatNum(deltaX)}, Δy = ${formatNum(deltaY)}`,
    `Eliminated: ${eliminateUsed}${eliminate === 'auto' ? ' (automatic)' : ''}`,
  ];

  if (kind === 'unique' && x != null && y != null) {
    primaryResult = `(x, y) = (${formatNum(x)}, ${formatNum(y)})`;
    explanation = `Since Δ ≠ 0, the lines intersect at one point. Eliminating ${eliminateUsed} yields x = ${formatNum(x)}, y = ${formatNum(y)}.`;
    verification = verifyPoint(a1, b1, c1, a2, b2, c2, x, y);
    secondaryLines.push(`x = ${formatNum(x)}`, `y = ${formatNum(y)}`);
  } else if (kind === 'infinite') {
    primaryResult = 'Infinitely many solutions';
    explanation =
      'Δ = 0 and the equations are proportional (including constants) — both represent the same line.';
  } else {
    primaryResult = 'No solution';
    explanation =
      'Δ = 0 but the constants are inconsistent — the lines are parallel and never meet.';
  }

  return {
    a1,
    b1,
    c1,
    a2,
    b2,
    c2,
    eliminateRequested: eliminate,
    eliminateUsed,
    delta,
    deltaX,
    deltaY,
    kind,
    kindLabel: kindLabel(kind),
    x,
    y,
    formattedX: x == null ? null : formatNum(x),
    formattedY: y == null ? null : formatNum(y),
    eq1,
    eq2,
    primaryResult,
    verification,
    steps,
    secondaryLines,
    explanation,
    line1: lineFromEquation(a1, b1, c1),
    line2: lineFromEquation(a2, b2, c2),
  };
}

export function formatResultSummary(
  result: EliminationResult,
  pageUrl: string,
): string {
  const lines = [
    'Elimination Method Calculator',
    result.eq1,
    result.eq2,
    `Eliminate: ${result.eliminateUsed}`,
    result.kindLabel,
    result.primaryResult,
    ...result.steps,
    pageUrl,
  ];
  return lines.join('\n');
}
