/**
 * NNT / NNH from absolute risk difference for an adverse event.
 *
 * ARR_fraction = controlRisk − experimentalRisk
 * If ARR_fraction > 0: NNT = ceil(1 / ARR_fraction)
 * If ARR_fraction < 0: NNH = ceil(1 / |ARR_fraction|)
 * If ARR_fraction = 0: no finite NNT/NNH
 *
 * Fixture: 20% vs 10% → ARR 10 percentage points → NNT 10.
 */

import type { NntResult } from './types';

export const DISCLAIMER =
  'Educational epidemiology arithmetic. Assumes risks are for the same adverse outcome over a comparable period.';

export function calculateNntFromRisks(
  controlRisk: number,
  experimentalRisk: number,
): NntResult {
  const arrFraction = controlRisk - experimentalRisk;
  const arrPercentagePoints = Math.round(arrFraction * 10000) / 100;

  if (arrFraction === 0) {
    return {
      controlRisk,
      experimentalRisk,
      arrFraction: 0,
      arrPercentagePoints: 0,
      metric: 'none',
      nntOrNnh: null,
      unavailableReason: 'Equal risks — no finite NNT or NNH.',
      disclaimer: DISCLAIMER,
      formulaNote: 'ARR = 0',
    };
  }

  if (arrFraction > 0) {
    return {
      controlRisk,
      experimentalRisk,
      arrFraction,
      arrPercentagePoints,
      metric: 'NNT',
      nntOrNnh: Math.ceil(1 / arrFraction),
      unavailableReason: null,
      disclaimer: DISCLAIMER,
      formulaNote: 'NNT = ceil(1 / ARR) with ARR as a fraction',
    };
  }

  return {
    controlRisk,
    experimentalRisk,
    arrFraction,
    arrPercentagePoints,
    metric: 'NNH',
    nntOrNnh: Math.ceil(1 / Math.abs(arrFraction)),
    unavailableReason: null,
    disclaimer: DISCLAIMER,
    formulaNote: 'NNH = ceil(1 / |ARR|) when experimental risk is higher',
  };
}
