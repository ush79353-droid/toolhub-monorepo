/**
 * Direct variation y = kx — pure engine (no React / I/O).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type DirectVariationResult,
  type SolvedVariable,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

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
  if (Number.isInteger(v)) return String(v);
  const s = v.toPrecision(12).replace(/\.?0+$/, '');
  return s || '0';
}

export function calculateY(k: number, x: number): number {
  return snap(k * x);
}

export function calculateX(y: number, k: number): number | null {
  if (Math.abs(k) < EPS) return null;
  return snap(y / k);
}

export function calculateK(y: number, x: number): number | null {
  if (Math.abs(x) < EPS) return null;
  return snap(y / x);
}

export function verifyDirectVariation(
  y: number,
  x: number,
  k: number,
): boolean {
  return Math.abs(y - k * x) < Math.max(1e-8, Math.abs(y) * 1e-9 + 1e-9);
}

function pack(
  solved: SolvedVariable,
  y: number,
  x: number,
  k: number,
  steps: string[],
  explanation: string,
): DirectVariationResult {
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
    equation: `${fy} = ${fk} × ${fx}`,
    steps,
    secondaryLines: [
      `y = ${fy}`,
      `x = ${fx}`,
      `k = ${fk}`,
      `y = kx → ${fy} = ${fk} × ${fx}`,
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
  | { ok: true; result: DirectVariationResult }
  | { ok: false; error: string };

export function solveDirectVariation(args: SolveArgs): SolveOutcome {
  const { y, x, k } = args;
  const filled = [y != null, x != null, k != null].filter(Boolean).length;

  if (filled < 2) {
    return { ok: false, error: 'Enter any two of y, x, and k.' };
  }

  if (filled === 3) {
    if (verifyDirectVariation(y!, x!, k!)) {
      const steps = [
        `Step 1: Given y = ${formatNum(y!)}, x = ${formatNum(x!)}, k = ${formatNum(k!)}`,
        `Step 2: Check y = kx → ${formatNum(y!)} ≟ ${formatNum(k!)} × ${formatNum(x!)}`,
        `Step 3: ${formatNum(k! * x!)} matches y — valid direct variation`,
      ];
      return {
        ok: true,
        result: pack(
          'verified',
          y!,
          x!,
          k!,
          steps,
          `Valid: ${formatNum(y!)} = ${formatNum(k!)} × ${formatNum(x!)}.`,
        ),
      };
    }
    return {
      ok: false,
      error: `Values do not satisfy y = kx (expected y = ${formatNum(k! * x!)}). Leave one field blank to solve, or correct the inputs.`,
    };
  }

  // Exactly two known
  if (y == null && x != null && k != null) {
    const yy = calculateY(k, x);
    const steps = [
      `Step 1: Independent x = ${formatNum(x)}`,
      `Step 2: Constant k = ${formatNum(k)}`,
      'Step 3: Use y = kx',
      `Step 4: y = ${formatNum(k)} × ${formatNum(x)}`,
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
    if (Math.abs(k) < EPS) {
      if (Math.abs(y) < EPS) {
        return {
          ok: false,
          error:
            'When k = 0 and y = 0, every x works — x is not uniquely determined.',
        };
      }
      return {
        ok: false,
        error: 'When k = 0 and y ≠ 0, no real x satisfies y = kx.',
      };
    }
    const xx = calculateX(y, k)!;
    const steps = [
      `Step 1: Dependent y = ${formatNum(y)}`,
      `Step 2: Constant k = ${formatNum(k)}`,
      'Step 3: Rearrange to x = y/k',
      `Step 4: x = ${formatNum(y)} / ${formatNum(k)}`,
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
      if (Math.abs(y) < EPS) {
        return {
          ok: false,
          error:
            'When x = 0 and y = 0, k cannot be uniquely determined.',
        };
      }
      return {
        ok: false,
        error:
          'When x = 0 and y ≠ 0, no finite proportionality constant k exists.',
      };
    }
    const kk = calculateK(y, x)!;
    const steps = [
      `Step 1: Dependent y = ${formatNum(y)}`,
      `Step 2: Independent x = ${formatNum(x)}`,
      'Step 3: Rearrange to k = y/x',
      `Step 4: k = ${formatNum(y)} / ${formatNum(x)}`,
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
        `Proportionality constant k = ${formatNum(kk)}.`,
      ),
    };
  }

  return { ok: false, error: 'Unable to solve with the given inputs.' };
}

export function formatResultSummary(
  result: DirectVariationResult,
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
