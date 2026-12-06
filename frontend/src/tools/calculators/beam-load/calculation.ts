/**
 * Simply-supported beam vertical reactions from point loads.
 *
 * Downward positive:
 *   RB = Σ(Fi × xi) / L
 *   RA = Σ(Fi) − RB
 *
 * Negative Fi = upward. Validate 0 ≤ xi ≤ L.
 *
 * Source: https://www.omnicalculator.com/construction/beam-load
 */

import type { BeamLoadResult } from './types';

export const SOURCE_NOTE =
  'Simply-supported reactions: RB = Σ(F·x)/L, RA = ΣF − RB. Negative forces act upward.';

export const DISCLAIMER =
  'Educational statics worksheet for planar point loads on a simply-supported beam. Does not include self-weight unless entered as a load.';

export function calculateBeamLoad(input: {
  spanM: number;
  loads: { forceKn: number; distanceM: number }[];
}): BeamLoadResult {
  if (!(input.spanM > 0)) throw new Error('Span must be positive');
  if (input.loads.length === 0) throw new Error('Enter at least one load');

  let sumF = 0;
  let sumFx = 0;
  for (const load of input.loads) {
    if (!Number.isFinite(load.forceKn)) {
      throw new Error('Load forces must be finite');
    }
    if (
      !(load.distanceM >= 0) ||
      !(load.distanceM <= input.spanM) ||
      !Number.isFinite(load.distanceM)
    ) {
      throw new Error('Each load distance must be between 0 and L');
    }
    sumF += load.forceKn;
    sumFx += load.forceKn * load.distanceM;
  }

  const rbKn = sumFx / input.spanM;
  const raKn = sumF - rbKn;

  return {
    raKn: Math.round(raKn * 1000) / 1000,
    rbKn: Math.round(rbKn * 1000) / 1000,
    sumForcesKn: Math.round(sumF * 1000) / 1000,
    interpretation: `RA = ${raKn.toFixed(3)} kN, RB = ${rbKn.toFixed(3)} kN (ΣF = ${sumF.toFixed(3)} kN).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
