/**
 * Continuous exponential cell culture growth (Omni Cell Doubling Time).
 * r = ln(Nt/N0)/t ; Td = ln(2)/r = t·ln(2)/ln(Nt/N0)
 * Reference parameter may be count, concentration, or confluence.
 * https://www.omnicalculator.com/biology/cell-doubling-time
 */

import type { CellDoublingTimeResult } from './types';

export const SOURCE_NOTE =
  'Continuous exponential: r=ln(Nt/N0)/t; Td=ln(2)/r (Omni Cell Doubling Time).';

export const DISCLAIMER =
  'Idealized exponential phase only — lag, nutrient limits, and death phase are ignored.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export type CellDoublingTimeNumeric = {
  n0?: number | null;
  nt?: number | null;
  timeHours?: number | null;
  growthRate?: number | null;
  doublingHours?: number | null;
};

export function calculateCellDoublingTime(
  input: CellDoublingTimeNumeric,
): CellDoublingTimeResult {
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
  positive(n0, 'Initial reference parameter N₀');
  positive(nt, 'Final reference parameter Nₜ');
  positive(t, 'Time duration');
  if (r != null && !Number.isFinite(r)) {
    throw new Error('Growth rate must be finite.');
  }
  if (td != null) positive(td, 'Doubling time');

  if (r == null && td != null) {
    r = Math.LN2 / td;
  }
  if (td == null && r != null && r > 0) {
    td = Math.LN2 / r;
  }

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
      'Provide enough values to solve (any three of N₀, Nₜ, time, rate — or rate via doubling time).',
    );
  }
  if (!(n0 > 0) || !(nt > 0) || !(t > 0) || !Number.isFinite(r)) {
    throw new Error('Could not compute a consistent exponential solution.');
  }

  const doublingHours = r > 0 ? Math.LN2 / r : null;

  return {
    n0: round(n0, 8),
    nt: round(nt, 8),
    timeHours: round(t, 8),
    growthRate: round(r, 10),
    doublingHours: doublingHours == null ? null : round(doublingHours, 8),
    interpretation:
      doublingHours != null
        ? `Nₜ=${round(nt, 4)}; r=${round(r, 6)} /hr; Td≈${round(doublingHours, 4)} h.`
        : `Nₜ=${round(nt, 4)}; r=${round(r, 6)} /hr; no positive doubling time (decline or zero growth).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
