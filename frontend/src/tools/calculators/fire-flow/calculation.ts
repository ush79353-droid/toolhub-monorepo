/**
 * Required fire flow (Omni Fire Flow Calculator).
 * NFA (GPM, ft): RFF = (L×W/3)×floors × (involvement/100) × (1 + 0.25×exposures)
 * ISU (GPM, ft): RFF = (L×W×H)/100 × (involvement/100) × (1 + 0.25×exposures)
 * Convert GPM → m³/min via 1 gal = 0.003785411784 m³
 * Source: https://www.omnicalculator.com/construction/fire-flow
 * Example: NFA 20×20 ft, 1 floor, 100%, 0 exposures → ≈133.333 GPM
 */

import type { FireFlowMethod, FireFlowResult } from './types';

export const SOURCE_NOTE =
  'Omni fire flow: NFA (LW/3)×floors; ISU (LWH)/100; +25% per exposure; ×involvement.';

export const DISCLAIMER =
  'Educational planning estimate only. Not a code approval or tactical order.';

const M_TO_FT = 1 / 0.3048;
const GPM_TO_M3_PER_MIN = 0.003785411784;

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateFireFlow(input: {
  method: FireFlowMethod;
  lengthM: number;
  widthM: number;
  heightM?: number;
  involvementPct: number;
  burningFloors: number;
  interiorExposures: number;
  exteriorExposures: number;
}): FireFlowResult {
  if (!(input.lengthM > 0) || !(input.widthM > 0)) {
    throw new Error('Length and width must be positive.');
  }
  if (!(input.involvementPct > 0) || input.involvementPct > 100) {
    throw new Error('Fire involvement must be in (0, 100].');
  }
  if (
    !(input.burningFloors > 0) ||
    !Number.isInteger(input.burningFloors) ||
    input.burningFloors > 4
  ) {
    throw new Error('Burning floors must be a whole number from 1 to 4.');
  }
  if (
    !Number.isInteger(input.interiorExposures) ||
    input.interiorExposures < 0 ||
    input.interiorExposures > 5
  ) {
    throw new Error('Interior exposures must be an integer 0–5.');
  }
  if (
    !Number.isInteger(input.exteriorExposures) ||
    input.exteriorExposures < 0
  ) {
    throw new Error('Exterior exposures must be a non-negative integer.');
  }

  const L = input.lengthM * M_TO_FT;
  const W = input.widthM * M_TO_FT;
  const exposures = input.interiorExposures + input.exteriorExposures;
  const involvement = input.involvementPct / 100;
  const exposureFactor = 1 + 0.25 * exposures;

  let rffGpm: number;
  if (input.method === 'nfa') {
    rffGpm =
      ((L * W) / 3) *
      input.burningFloors *
      involvement *
      exposureFactor;
  } else {
    if (!(input.heightM! > 0)) {
      throw new Error('Height must be positive for the ISU method.');
    }
    const H = input.heightM! * M_TO_FT;
    rffGpm = ((L * W * H) / 100) * involvement * exposureFactor;
  }

  const rffM3PerMin = rffGpm * GPM_TO_M3_PER_MIN;

  return {
    rffM3PerMin: round(rffM3PerMin, 6),
    rffGpm: round(rffGpm, 4),
    interpretation: `${round(rffM3PerMin, 4)} m³/min (${round(rffGpm, 1)} GPM) via ${input.method.toUpperCase()}.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
