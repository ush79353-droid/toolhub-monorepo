/**
 * Continuous exponential bacterial growth (task prompt / classic model).
 * N(t)=N(0)·e^(r·t); r=ln(N(t)/N(0))/t; Td=ln(2)/r
 * Omni generation-time page also documents discrete (1+r)^t; we follow the
 * continuous equations specified in the Pending prompt.
 * https://www.omnicalculator.com/biology/bacteria-growth
 */

import type { BacteriaGrowthResult } from './types';

export const SOURCE_NOTE =
  'Continuous exponential: N(t)=N(0)e^(rt); r=ln(Nt/N0)/t; Td=ln(2)/r.';

export const DISCLAIMER =
  'Idealized exponential phase only — nutrient limits and lag/death phases are ignored.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export type BacteriaGrowthNumeric = {
  n0?: number | null;
  nt?: number | null;
  timeHours?: number | null;
  growthRate?: number | null;
  doublingHours?: number | null;
};

export function calculateBacteriaGrowth(
  input: BacteriaGrowthNumeric,
): BacteriaGrowthResult {
  let n0 = input.n0 ?? null;
  let nt = input.nt ?? null;
  let t = input.timeHours ?? null;
  let r = input.growthRate ?? null;
  let td = input.doublingHours ?? null;

  const positive = (v: number | null, label: string) => {
    if (v == null) return;
    if (!(v > 0) || !Number.isFinite(v)) {
      throw new Error(`${label} must be a positive finite number.`);
    }
  };
  positive(n0, 'Initial count N(0)');
  positive(nt, 'Final count N(t)');
  positive(t, 'Elapsed time');
  if (r != null && !Number.isFinite(r)) {
    throw new Error('Growth rate must be finite.');
  }
  if (td != null) positive(td, 'Doubling time');

  // Derive r from Td when needed.
  if (r == null && td != null) {
    r = Math.LN2 / td;
  }
  // Derive Td from r when r > 0.
  if (td == null && r != null && r > 0) {
    td = Math.LN2 / r;
  }

  // Fill missing among n0, nt, t, r using continuous exponential.
  for (let i = 0; i < 4; i += 1) {
    if (n0 != null && nt != null && t != null && r == null && t !== 0) {
      r = Math.log(nt / n0) / t;
    }
    if (n0 != null && nt != null && r != null && t == null && r !== 0) {
      t = Math.log(nt / n0) / r;
    }
    if (n0 != null && r != null && t != null && nt == null) {
      nt = n0 * Math.exp(r * t);
    }
    if (nt != null && r != null && t != null && n0 == null) {
      n0 = nt / Math.exp(r * t);
    }
  }

  if (r != null && r > 0 && td == null) {
    td = Math.LN2 / r;
  }
  if (td != null && r == null) {
    r = Math.LN2 / td;
  }

  if (n0 == null || nt == null || t == null || r == null) {
    throw new Error(
      'Provide enough values to solve (any three of N(0), N(t), time, rate — or rate via doubling time).',
    );
  }
  if (!(n0 > 0) || !(nt > 0) || !(t > 0) || !Number.isFinite(r)) {
    throw new Error('Could not compute a consistent exponential solution.');
  }

  // Zero/negative growth → no finite positive doubling time.
  const doublingHours = r > 0 ? Math.LN2 / r : null;

  return {
    n0: round(n0, 8),
    nt: round(nt, 8),
    timeHours: round(t, 8),
    growthRate: round(r, 10),
    doublingHours: doublingHours == null ? null : round(doublingHours, 8),
    interpretation:
      doublingHours != null
        ? `N(t)=${round(nt, 4)}; r=${round(r, 6)}; Td≈${round(doublingHours, 4)} h.`
        : `N(t)=${round(nt, 4)}; r=${round(r, 6)}; no positive doubling time.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
