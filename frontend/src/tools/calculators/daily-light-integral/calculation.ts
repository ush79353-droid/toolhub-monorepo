/**
 * Daily Light Integral (Omni).
 * DLI (mol/m²/day) = PPFD (µmol/s·m²) × light_hours × 3600 / 1_000_000
 * https://www.omnicalculator.com/biology/daily-light-integral-dli
 */

import type { DailyLightIntegralResult } from './types';

export const SOURCE_NOTE =
  'Omni: DLI = PPFD × light_hours × 3600 / 1e6 (mol/m²/day).';

export const DISCLAIMER =
  'Assumes constant PPFD over the photoperiod. Real canopies vary by height and fixture layout.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateDailyLightIntegral(input: {
  lightHours?: number | null;
  ppfd?: number | null;
  dli?: number | null;
}): DailyLightIntegralResult {
  let hours = input.lightHours ?? null;
  let ppfd = input.ppfd ?? null;
  let dli = input.dli ?? null;

  const check = (v: number | null, label: string, allowZero = false) => {
    if (v == null) return;
    if (!Number.isFinite(v) || (allowZero ? v < 0 : !(v > 0))) {
      throw new Error(`${label} must be a${allowZero ? ' non-negative' : ' positive'} finite number.`);
    }
  };
  check(hours, 'Light hours', true);
  check(ppfd, 'PPFD', true);
  check(dli, 'DLI', true);
  if (hours != null && hours > 24) {
    throw new Error('Light hours must be between 0 and 24.');
  }

  for (let i = 0; i < 3; i += 1) {
    if (hours != null && ppfd != null && dli == null) {
      dli = (ppfd * hours * 3600) / 1_000_000;
    }
    if (dli != null && hours != null && hours !== 0 && ppfd == null) {
      ppfd = (dli * 1_000_000) / (hours * 3600);
    }
    if (dli != null && ppfd != null && ppfd !== 0 && hours == null) {
      hours = (dli * 1_000_000) / (ppfd * 3600);
    }
  }

  if (hours == null || ppfd == null || dli == null) {
    throw new Error('Provide any two of light hours, PPFD, and DLI.');
  }
  if (hours > 24) {
    throw new Error('Solved light hours exceed 24 h/day.');
  }

  return {
    lightHours: round(hours, 6),
    ppfd: round(ppfd, 6),
    dli: round(dli, 6),
    interpretation: `DLI ≈ ${round(dli, 3)} mol/m²/day at ${round(ppfd, 2)} µmol/s·m² for ${round(hours, 3)} h.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
