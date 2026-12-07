/**
 * Rafter length / truss count (Omni).
 * Rafter: L = √(rise² + run²); pitch% → rise = run × (pitch/100)
 * Truss count: ceil(roofLength/spacing + 1)
 * Source: https://www.omnicalculator.com/construction/rafter-length
 */

import type { RafterGoal, RafterLengthResult, RiseOrPitch } from './types';

export const SOURCE_NOTE =
  'Omni rafter: √(rise²+run²); pitch% as rise/run×100; trusses = ceil(L/s+1).';

export const DISCLAIMER =
  'Educational roof estimate. Run is half-span; verify overhang and local code.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateRafterLength(input: {
  goal: RafterGoal;
  basis?: RiseOrPitch;
  riseM?: number | null;
  runM?: number | null;
  pitchPercent?: number | null;
  roofLengthM?: number | null;
  spacingM?: number | null;
  trussPrice?: number | null;
}): RafterLengthResult {
  if (input.goal === 'trussCount') {
    const roofLengthM = input.roofLengthM;
    const spacingM = input.spacingM;
    if (roofLengthM == null || !(roofLengthM > 0)) {
      throw new Error('Roof length must be positive.');
    }
    if (spacingM == null || !(spacingM > 0)) {
      throw new Error('On-center spacing must be positive.');
    }
    const trussCount = Math.ceil(roofLengthM / spacingM + 1 - 1e-12);
    const price = input.trussPrice ?? null;
    if (price !== null && price < 0) {
      throw new Error('Truss price must be non-negative.');
    }
    const totalCost = price === null ? null : trussCount * price;
    return {
      goal: 'trussCount',
      riseM: null,
      runM: null,
      pitchRatio: null,
      rafterLengthM: null,
      trussCount,
      totalCost: totalCost === null ? null : round(totalCost, 2),
      interpretation: `${trussCount} trusses at ${round(spacingM, 3)} m OC.`,
      sourceNote: SOURCE_NOTE,
      disclaimer: DISCLAIMER,
    };
  }

  const basis = input.basis ?? 'rise';
  const runM = input.runM;
  if (runM == null || !(runM > 0)) {
    throw new Error('Run must be positive.');
  }

  let riseM: number;
  let pitchRatio: number;

  if (basis === 'rise') {
    if (input.riseM == null || !(input.riseM > 0)) {
      throw new Error('Rise must be positive.');
    }
    riseM = input.riseM;
    pitchRatio = riseM / runM;
  } else {
    if (input.pitchPercent == null || !(input.pitchPercent > 0)) {
      throw new Error('Pitch percent must be positive.');
    }
    pitchRatio = input.pitchPercent / 100;
    riseM = runM * pitchRatio;
  }

  const rafterLengthM = Math.sqrt(riseM * riseM + runM * runM);

  return {
    goal: 'rafterLength',
    riseM: round(riseM, 6),
    runM: round(runM, 6),
    pitchRatio: round(pitchRatio, 6),
    rafterLengthM: round(rafterLengthM, 6),
    trussCount: null,
    totalCost: null,
    interpretation: `Rafter ${round(rafterLengthM, 3)} m (rise ${round(riseM, 3)} m, run ${round(runM, 3)} m).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
