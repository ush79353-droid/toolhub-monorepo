/**
 * System of equations — 2×2 / 3×3 solvers (substitution, elimination, matrix, Gaussian).
 */

import {
  DISCLAIMER,
  METHOD_LABELS,
  MODEL_NOTE,
  type LineGraphData,
  type SolutionKind,
  type SolveMethod,
  type SystemOfEquationsResult,
  type SystemSize,
} from './types';

export { DISCLAIMER, MODEL_NOTE, METHOD_LABELS };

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

function term(
  coeff: number,
  mono: string,
  first: boolean,
  precision: number,
): string {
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

export function formatEq2(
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

export function formatEq3(
  a: number,
  b: number,
  c: number,
  d: number,
  precision = 12,
): string {
  const left =
    [
      term(a, 'x', true, precision),
      term(b, 'y', false, precision),
      term(c, 'z', false, precision),
    ]
      .filter(Boolean)
      .join('') || '0';
  return `${left} = ${formatNum(d, precision)}`;
}

export function det2(
  a1: number,
  b1: number,
  a2: number,
  b2: number,
): number {
  return snap(a1 * b2 - a2 * b1);
}

export function classify2(
  D: number,
  Dx: number,
  Dy: number,
): SolutionKind {
  if (!nearZero(D)) return 'unique';
  if (nearZero(Dx) && nearZero(Dy)) return 'infinite';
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

function lineFromEq(
  a: number,
  b: number,
  c: number,
  precision: number,
): LineGraphData {
  const label = formatEq2(a, b, c, precision);
  if (nearZero(a) && nearZero(b)) return { kind: 'invalid', label };
  if (nearZero(b)) return { kind: 'vertical', xConst: snap(c / a), label };
  if (nearZero(a))
    return { kind: 'horizontal', m: 0, intercept: snap(c / b), label };
  return {
    kind: 'slope',
    m: snap(-a / b),
    intercept: snap(c / b),
    label,
  };
}

function pickAuto2(
  a1: number,
  b1: number,
  a2: number,
  b2: number,
): SolveMethod {
  const easy =
    Math.abs(Math.abs(a1) - 1) < EPS ||
    Math.abs(Math.abs(b1) - 1) < EPS ||
    Math.abs(Math.abs(a2) - 1) < EPS ||
    Math.abs(Math.abs(b2) - 1) < EPS;
  if (easy) return 'substitution';
  return 'elimination';
}

function verify2(
  a1: number,
  b1: number,
  c1: number,
  a2: number,
  b2: number,
  c2: number,
  x: number,
  y: number,
  p: number,
): string {
  const r1 = snap(a1 * x + b1 * y);
  const r2 = snap(a2 * x + b2 * y);
  const ok =
    Math.abs(r1 - c1) < 1e-8 && Math.abs(r2 - c2) < 1e-8;
  return ok
    ? `Verification successful: ${formatNum(r1, p)} = ${formatNum(c1, p)}, ${formatNum(r2, p)} = ${formatNum(c2, p)}.`
    : `Verification residuals: eq1 ${formatNum(r1, p)} (want ${formatNum(c1, p)}), eq2 ${formatNum(r2, p)} (want ${formatNum(c2, p)}).`;
}

function steps2(
  method: SolveMethod,
  a1: number,
  b1: number,
  c1: number,
  a2: number,
  b2: number,
  c2: number,
  kind: SolutionKind,
  x: number | null,
  y: number | null,
  D: number,
  p: number,
): string[] {
  const f = (n: number) => formatNum(n, p);
  const e1 = formatEq2(a1, b1, c1, p);
  const e2 = formatEq2(a2, b2, c2, p);
  const steps = [`Step 1 — System: ${e1}  ·  ${e2}`];

  if (method === 'substitution') {
    // Prefer isolate from eq with ±1
    let isolateX = !nearZero(a2) && Math.abs(Math.abs(a2) - 1) <= Math.abs(Math.abs(a1) - 1);
    if (nearZero(a2) && !nearZero(b2)) isolateX = false;
    if (nearZero(a1) && nearZero(a2)) {
      steps.push('Step 2 — No x coefficient; solve for y from a nonzero equation.');
    } else if (isolateX || (!nearZero(a2) && nearZero(a1))) {
      steps.push(`Step 2 — Isolate x from eq2: x = (${f(c2)} − (${f(b2)})y)/${f(a2)}`);
      steps.push(`Step 3 — Substitute into eq1 and solve for y`);
    } else if (!nearZero(b1)) {
      steps.push(`Step 2 — Isolate y from eq1: y = (${f(c1)} − (${f(a1)})x)/${f(b1)}`);
      steps.push('Step 3 — Substitute into eq2 and solve for x');
    } else {
      steps.push('Step 2 — Isolate a convenient variable and substitute');
      steps.push('Step 3 — Simplify the resulting one-variable equation');
    }
  } else if (method === 'elimination') {
    steps.push('Step 2 — Scale equations to match a coefficient');
    steps.push('Step 3 — Add or subtract to eliminate one variable');
  } else if (method === 'matrix') {
    steps.push(
      `Step 2 — Coefficient matrix A = [[${f(a1)}, ${f(b1)}], [${f(a2)}, ${f(b2)}]]`,
    );
    steps.push(`Step 3 — Constants B = [${f(c1)}, ${f(c2)}] · det(A) = ${f(D)}`);
    steps.push('Step 4 — X = A⁻¹B when det(A) ≠ 0 (Cramer’s rule)');
  } else {
    // gaussian
    steps.push('Step 2 — Form the augmented matrix [A|B]');
    steps.push('Step 3 — Row-reduce to echelon form');
    steps.push('Step 4 — Back-substitute for the unknowns');
  }

  if (kind === 'unique' && x != null && y != null) {
    steps.push(`Step 5 — y = ${f(y)}, x = ${f(x)}`);
    steps.push(`Step 6 — ${verify2(a1, b1, c1, a2, b2, c2, x, y, p)}`);
  } else if (kind === 'infinite') {
    steps.push('Step 5 — Dependent equations (same line) → infinitely many solutions');
  } else {
    steps.push('Step 5 — Inconsistent equations (parallel lines) → no solution');
  }
  return steps;
}

export function solve2x2(
  a1: number,
  b1: number,
  c1: number,
  a2: number,
  b2: number,
  c2: number,
  methodRequested: SolveMethod,
  precision: number,
): SystemOfEquationsResult {
  const p = Math.min(12, Math.max(0, Math.round(precision)));
  const D = det2(a1, b1, a2, b2);
  const Dx = det2(c1, b1, c2, b2);
  const Dy = det2(a1, c1, a2, c2);
  const kind = classify2(D, Dx, Dy);
  const methodUsed =
    methodRequested === 'auto' ? pickAuto2(a1, b1, a2, b2) : methodRequested;

  let x: number | null = null;
  let y: number | null = null;
  if (kind === 'unique') {
    x = snap(Dx / D);
    y = snap(Dy / D);
  }

  const eq1 = formatEq2(a1, b1, c1, p);
  const eq2 = formatEq2(a2, b2, c2, p);
  const fx = x == null ? null : formatNum(x, p);
  const fy = y == null ? null : formatNum(y, p);

  let primaryResult: string;
  if (kind === 'unique') primaryResult = `x = ${fx}, y = ${fy}`;
  else if (kind === 'infinite') primaryResult = 'Infinitely many solutions';
  else primaryResult = 'No solution';

  return {
    size: 2,
    methodRequested,
    methodUsed,
    methodLabel: METHOD_LABELS[methodUsed],
    equations: [eq1, eq2],
    kind,
    kindLabel: kindLabel(kind),
    values: [x, y],
    formattedValues: [fx, fy],
    variableNames: ['x', 'y'],
    determinant: D,
    rankA: null,
    rankAug: null,
    precision: p,
    primaryResult,
    verification:
      kind === 'unique' && x != null && y != null
        ? verify2(a1, b1, c1, a2, b2, c2, x, y, p)
        : null,
    steps: steps2(methodUsed, a1, b1, c1, a2, b2, c2, kind, x, y, D, p),
    secondaryLines: [
      eq1,
      eq2,
      `Method: ${METHOD_LABELS[methodUsed]}`,
      `D = ${formatNum(D, p)}`,
      kindLabel(kind),
    ],
    explanation:
      kind === 'unique'
        ? `${eq1} and ${eq2} → (${fx}, ${fy}) via ${METHOD_LABELS[methodUsed]}.`
        : kind === 'infinite'
          ? 'Dependent system — infinitely many solutions.'
          : 'Inconsistent system — no solution.',
    line1: lineFromEq(a1, b1, c1, p),
    line2: lineFromEq(a2, b2, c2, p),
  };
}

/** Gaussian elimination on n×n augmented matrix; returns solution + ranks. */
export function solveGaussian(
  A: number[][],
  b: number[],
): {
  kind: SolutionKind;
  values: (number | null)[];
  rankA: number;
  rankAug: number;
  steps: string[];
} {
  const n = A.length;
  const M = A.map((row, i) => [...row.map(snap), snap(b[i]!)]);
  const steps: string[] = [];
  let rankA = 0;

  for (let col = 0; col < n; col++) {
    let pivot = col;
    for (let r = col + 1; r < n; r++) {
      if (Math.abs(M[r]![col]!) > Math.abs(M[pivot]![col]!)) pivot = r;
    }
    if (nearZero(M[pivot]![col]!)) continue;
    if (pivot !== col) {
      const tmp = M[col]!;
      M[col] = M[pivot]!;
      M[pivot] = tmp;
      steps.push(`Swap row ${col + 1} with row ${pivot + 1}`);
    }
    const piv = M[col]![col]!;
    rankA += 1;
    for (let r = col + 1; r < n; r++) {
      const factor = snap(M[r]![col]! / piv);
      if (nearZero(factor)) continue;
      for (let c = col; c <= n; c++) {
        M[r]![c] = snap(M[r]![c]! - factor * M[col]![c]!);
      }
      steps.push(`R${r + 1} ← R${r + 1} − (${formatNum(factor)})R${col + 1}`);
    }
  }

  // Rank of augmented: nonzero rows in M
  let rankAug = 0;
  for (let r = 0; r < n; r++) {
    const nonzero = M[r]!.some((v) => !nearZero(v));
    if (nonzero) rankAug += 1;
  }
  // Recompute rankA from left part
  rankA = 0;
  for (let r = 0; r < n; r++) {
    if (M[r]!.slice(0, n).some((v) => !nearZero(v))) rankA += 1;
  }

  if (rankA < rankAug) {
    return {
      kind: 'none',
      values: Array.from({ length: n }, () => null),
      rankA,
      rankAug,
      steps,
    };
  }
  if (rankA < n) {
    return {
      kind: 'infinite',
      values: Array.from({ length: n }, () => null),
      rankA,
      rankAug,
      steps,
    };
  }

  const values = Array.from({ length: n }, () => 0);
  for (let i = n - 1; i >= 0; i--) {
    let sum = M[i]![n]!;
    for (let j = i + 1; j < n; j++) {
      sum = snap(sum - M[i]![j]! * values[j]!);
    }
    const piv = M[i]![i]!;
    if (nearZero(piv)) {
      return {
        kind: 'infinite',
        values: Array.from({ length: n }, () => null),
        rankA,
        rankAug,
        steps,
      };
    }
    values[i] = snap(sum / piv);
  }

  return { kind: 'unique', values, rankA, rankAug, steps };
}

function verify3(
  rows: number[][],
  rhs: number[],
  vals: number[],
  p: number,
): string {
  const parts: string[] = [];
  let ok = true;
  for (let i = 0; i < 3; i++) {
    const got = snap(
      rows[i]![0]! * vals[0]! +
        rows[i]![1]! * vals[1]! +
        rows[i]![2]! * vals[2]!,
    );
    if (Math.abs(got - rhs[i]!) > 1e-7) ok = false;
    parts.push(
      `eq${i + 1}: ${formatNum(got, p)} = ${formatNum(rhs[i]!, p)}`,
    );
  }
  return ok
    ? `Verification successful: ${parts.join('; ')}.`
    : `Verification residuals: ${parts.join('; ')}.`;
}

export function solve3x3(
  coeffs: number[],
  methodRequested: SolveMethod,
  precision: number,
): SystemOfEquationsResult {
  const p = Math.min(12, Math.max(0, Math.round(precision)));
  const rows = [
    [coeffs[0]!, coeffs[1]!, coeffs[2]!],
    [coeffs[4]!, coeffs[5]!, coeffs[6]!],
    [coeffs[8]!, coeffs[9]!, coeffs[10]!],
  ];
  const rhs = [coeffs[3]!, coeffs[7]!, coeffs[11]!];
  const eqs = [
    formatEq3(rows[0]![0]!, rows[0]![1]!, rows[0]![2]!, rhs[0]!, p),
    formatEq3(rows[1]![0]!, rows[1]![1]!, rows[1]![2]!, rhs[1]!, p),
    formatEq3(rows[2]![0]!, rows[2]![1]!, rows[2]![2]!, rhs[2]!, p),
  ];

  // 3×3 always uses Gaussian for the numeric solve; method label reflects request
  const methodUsed: SolveMethod =
    methodRequested === 'auto' ||
    methodRequested === 'substitution' ||
    methodRequested === 'elimination'
      ? 'gaussian'
      : methodRequested;

  const g = solveGaussian(rows, rhs);
  const names = ['x', 'y', 'z'] as const;
  const formatted = g.values.map((v) =>
    v == null ? null : formatNum(v, p),
  );

  let primaryResult: string;
  if (g.kind === 'unique') {
    primaryResult = names
      .map((n, i) => `${n} = ${formatted[i]}`)
      .join(', ');
  } else if (g.kind === 'infinite') {
    primaryResult = 'Infinitely many solutions';
  } else {
    primaryResult = 'No solution';
  }

  const steps = [
    `Step 1 — System: ${eqs.join('  ·  ')}`,
    `Step 2 — Method: ${METHOD_LABELS[methodUsed]} (3×3)`,
    ...g.steps.map((s, i) => `Step ${i + 3} — ${s}`),
    g.kind === 'unique'
      ? `Step ${g.steps.length + 3} — ${primaryResult}`
      : `Step ${g.steps.length + 3} — rank(A)=${g.rankA}, rank([A|B])=${g.rankAug} → ${kindLabel(g.kind)}`,
    g.kind === 'unique'
      ? `Step ${g.steps.length + 4} — ${verify3(rows, rhs, g.values as number[], p)}`
      : `Step ${g.steps.length + 4} — Classification complete`,
  ];

  return {
    size: 3,
    methodRequested,
    methodUsed,
    methodLabel: METHOD_LABELS[methodUsed],
    equations: eqs,
    kind: g.kind,
    kindLabel: kindLabel(g.kind),
    values: g.values,
    formattedValues: formatted,
    variableNames: [...names],
    determinant: null,
    rankA: g.rankA,
    rankAug: g.rankAug,
    precision: p,
    primaryResult,
    verification:
      g.kind === 'unique'
        ? verify3(rows, rhs, g.values as number[], p)
        : null,
    steps,
    secondaryLines: [
      ...eqs,
      `Method: ${METHOD_LABELS[methodUsed]}`,
      kindLabel(g.kind),
    ],
    explanation:
      g.kind === 'unique'
        ? `Unique solution: ${primaryResult}`
        : g.kind === 'infinite'
          ? 'Consistent dependent 3×3 system — infinitely many solutions.'
          : 'Inconsistent 3×3 system — no solution.',
    line1: null,
    line2: null,
  };
}

export function buildSystemResult(
  size: SystemSize,
  nums: number[],
  method: SolveMethod,
  precision: number,
): SystemOfEquationsResult {
  if (size === 2) {
    return solve2x2(
      nums[0]!,
      nums[1]!,
      nums[2]!,
      nums[3]!,
      nums[4]!,
      nums[5]!,
      method,
      precision,
    );
  }
  return solve3x3(nums, method, precision);
}

export function formatResultSummary(
  result: SystemOfEquationsResult,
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
