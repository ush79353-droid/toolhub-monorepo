/**
 * Roof truss count / rafter length (Omni Roof Truss).
 * Count: ceil(roofLength/spacing + 1); default OC 0.6 m (60 cm)
 * Cost: count×price [+ rate×duration if install]
 * Rafter: √(rise²+run²); pitch% → rise = run×(pitch/100)
 * Source: https://www.omnicalculator.com/construction/roof-truss
 */

import type { RiseOrPitch, RoofTrussGoal, RoofTrussResult } from './types';

export const DEFAULT_SPACING_M = 0.6;

export const SOURCE_NOTE =
  'Omni roof truss: count=ceil(L/s+1); rafter=√(rise²+run²); optional install cost.';

export const DISCLAIMER =
  'Educational truss estimate. Verify engineering and local code.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateRoofTruss(input: {
  goal: RoofTrussGoal;
  basis?: RiseOrPitch;
  riseM?: number | null;
  runM?: number | null;
  pitchPercent?: number | null;
  roofLengthM?: number | null;
  spacingM?: number | null;
  includeInstall?: boolean;
  trussPrice?: number | null;
  installRate?: number | null;
  installDuration?: number | null;
}): RoofTrussResult {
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
    const materialCost = price === null ? null : trussCount * price;
    let installCost: number | null = null;
    if (input.includeInstall) {
      const rate = input.installRate;
      const duration = input.installDuration;
      if (rate == null || rate < 0 || duration == null || !(duration > 0)) {
        throw new Error('Enter non-negative install rate and positive duration.');
      }
      installCost = rate * duration;
    }
    const totalCost =
      materialCost === null && installCost === null
        ? null
        : (materialCost ?? 0) + (installCost ?? 0);

    return {
      goal: 'trussCount',
      riseM: null,
      runM: null,
      rafterLengthM: null,
      trussCount,
      materialCost: materialCost === null ? null : round(materialCost, 2),
      installCost: installCost === null ? null : round(installCost, 2),
      totalCost: totalCost === null ? null : round(totalCost, 2),
      interpretation: `${trussCount} trusses at ${round(spacingM, 3)} m OC.`,
      sourceNote: SOURCE_NOTE,
      disclaimer: DISCLAIMER,
    };
  }

  const basis = input.basis ?? 'rise';
  const runM = input.runM;
  if (runM == null || !(runM > 0)) throw new Error('Run must be positive.');

  let riseM: number;
  if (basis === 'rise') {
    if (input.riseM == null || !(input.riseM > 0)) {
      throw new Error('Rise must be positive.');
    }
    riseM = input.riseM;
  } else {
    if (input.pitchPercent == null || !(input.pitchPercent > 0)) {
      throw new Error('Pitch percent must be positive.');
    }
    riseM = runM * (input.pitchPercent / 100);
  }

  const rafterLengthM = Math.sqrt(riseM * riseM + runM * runM);
  return {
    goal: 'rafterLength',
    riseM: round(riseM, 6),
    runM: round(runM, 6),
    rafterLengthM: round(rafterLengthM, 6),
    trussCount: null,
    materialCost: null,
    installCost: null,
    totalCost: null,
    interpretation: `Rafter ${round(rafterLengthM, 3)} m.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
