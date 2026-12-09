/**
 * Inverse variation y = k/x — pure engine.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type InverseVariationResult,
  type SolvedVariable,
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

export function formatNum(n: number): string {
  const v = snap(n);
  if (Object.is(v, -0) || v === 0) return '0';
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

export function calculateY(k: number, x: number): number | null {
  if (Math.abs(x) < EPS) return null;
  return snap(k / x);
}

export function calculateX(k: number, y: number): number | null {
  if (Math.abs(y) < EPS) return null;
  return snap(k / y);
}

export function calculateK(x: number, y: number): number {
  return snap(x * y);
}

export function verifyInverseVariation(
  y: number,
  x: number,
  k: number,
): boolean {
  if (Math.abs(x) < EPS) return false;
  return Math.abs(y - k / x) < Math.max(1e-8, Math.abs(y) * 1e-9 + 1e-9);
}

function pack(
  solved: SolvedVariable,
  y: number,
  x: number,
  k: number,
  steps: string[],
  explanation: string,
): InverseVariationResult {
  const fy = formatNum(y);
  const fx = formatNum(x);
  const fk = formatNum(k);
  return {
    solved,
    y,
    x,
    k,
    formattedY: fy,
    formattedX: fx,
    formattedK: fk,
    equation: `${fy} = ${fk} / ${fx}`,
    steps,
    secondaryLines: [
      `k = ${fk}`,
      `x = ${fx}`,
      `y = ${fy}`,
      `y = k/x → ${fy} = ${fk}/${fx}`,
      `xy = k → ${fx}×${fy} = ${fk}`,
    ],
    explanation,
  };
}

export type SolveArgs = {
  y: number | null;
  x: number | null;
  k: number | null;
};

export type SolveOutcome =
  | { ok: true; result: InverseVariationResult }
  | { ok: false; error: string };

export function solveInverseVariation(args: SolveArgs): SolveOutcome {
  const { y, x, k } = args;
  const filled = [y != null, x != null, k != null].filter(Boolean).length;

  if (filled < 2) {
    return { ok: false, error: 'Enter any two of k, x, and y.' };
  }

  if (filled === 3) {
    if (Math.abs(x!) < EPS) {
      return {
        ok: false,
        error: 'x = 0 is undefined for y = k/x. Change x or leave one field blank.',
      };
    }
    if (verifyInverseVariation(y!, x!, k!)) {
      const steps = [
        `Step 1: Given k = ${formatNum(k!)}, x = ${formatNum(x!)}, y = ${formatNum(y!)}`,
        `Step 2: Check y = k/x → ${formatNum(y!)} ≟ ${formatNum(k!)} / ${formatNum(x!)}`,
        `Step 3: Also xy = ${formatNum(x! * y!)} matches k — valid inverse variation`,
      ];
      return {
        ok: true,
        result: pack(
          'verified',
          y!,
          x!,
          k!,
          steps,
          `Valid: ${formatNum(y!)} = ${formatNum(k!)} / ${formatNum(x!)}.`,
        ),
      };
    }
    return {
      ok: false,
      error: `Values do not satisfy y = k/x (expected y = ${formatNum(k! / x!)}). Leave one field blank to solve, or correct the inputs.`,
    };
  }

  // Exactly two known
  if (y == null && x != null && k != null) {
    if (Math.abs(x) < EPS) {
      return {
        ok: false,
        error: 'x cannot be 0 — y = k/x is undefined at x = 0.',
      };
    }
    const yy = calculateY(k, x)!;
    const steps = [
      `Step 1: Constant k = ${formatNum(k)}`,
      `Step 2: Independent x = ${formatNum(x)}`,
      'Step 3: Use y = k/x',
      `Step 4: y = ${formatNum(k)} / ${formatNum(x)}`,
      `Step 5: y = ${formatNum(yy)}`,
    ];
    return {
      ok: true,
      result: pack(
        'y',
        yy,
        x,
        k,
        steps,
        `Dependent variable y = ${formatNum(yy)}.`,
      ),
    };
  }

  if (x == null && y != null && k != null) {
    if (Math.abs(y) < EPS) {
      if (Math.abs(k) < EPS) {
        return {
          ok: false,
          error:
            'When y = 0 and k = 0, every nonzero x works — x is not uniquely determined.',
        };
      }
      return {
        ok: false,
        error:
          'When y = 0 and k ≠ 0, no finite x satisfies y = k/x.',
      };
    }
    const xx = calculateX(k, y)!;
    const steps = [
      `Step 1: Constant k = ${formatNum(k)}`,
      `Step 2: Dependent y = ${formatNum(y)}`,
      'Step 3: Rearrange to x = k/y',
      `Step 4: x = ${formatNum(k)} / ${formatNum(y)}`,
      `Step 5: x = ${formatNum(xx)}`,
    ];
    return {
      ok: true,
      result: pack(
        'x',
        y,
        xx,
        k,
        steps,
        `Independent variable x = ${formatNum(xx)}.`,
      ),
    };
  }

  if (k == null && y != null && x != null) {
    if (Math.abs(x) < EPS) {
      return {
        ok: false,
        error: 'x cannot be 0 when forming k = xy for inverse variation.',
      };
    }
    const kk = calculateK(x, y);
    const steps = [
      `Step 1: Independent x = ${formatNum(x)}`,
      `Step 2: Dependent y = ${formatNum(y)}`,
      'Step 3: Use k = xy',
      `Step 4: k = ${formatNum(x)} × ${formatNum(y)}`,
      `Step 5: k = ${formatNum(kk)}`,
    ];
    return {
      ok: true,
      result: pack(
        'k',
        y,
        x,
        kk,
        steps,
        `Inverse proportionality constant k = ${formatNum(kk)}.`,
      ),
    };
  }

  return { ok: false, error: 'Unable to solve with the given inputs.' };
}

export function generateHyperbolaPoints(
  k: number,
  span: number,
): { left: { x: number; y: number }[]; right: { x: number; y: number }[] } {
  const left: { x: number; y: number }[] = [];
  const right: { x: number; y: number }[] = [];
  const n = 60;
  const gap = Math.max(span * 0.04, 0.15);
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    // right branch: gap → span
    const xr = gap + t * (span - gap);
    right.push({ x: xr, y: k / xr });
    // left branch: −span → −gap
    const xl = -span + t * (span - gap);
    if (Math.abs(xl) >= gap * 0.99) {
      left.push({ x: xl, y: k / xl });
    }
  }
  return { left, right };
}

export function formatResultSummary(
  result: InverseVariationResult,
  pageUrl: string,
): string {
  return [
    'Inverse Variation Calculator',
    result.explanation,
    ...result.secondaryLines,
    ...result.steps,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
