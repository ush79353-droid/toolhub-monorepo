/**
 * Ramp geometry from rise-to-run ratio 1:n.
 * run = rise × n; θ = atan(rise/run); grade% = 100×rise/run;
 * length = √(run² + rise²). Turning layouts split rise across two runs.
 */

import type { RampSlopeResult, RampType } from './types';

export const SOURCE_NOTE =
  'Right-triangle ramp geometry with ADA-style 1:12 / 1:15 / 1:20 reference ratios.';

export const DISCLAIMER =
  'Educational geometry only. Not a complete accessibility or building-code compliance review.';

/** ADA single-run rise guidance (~30 in). */
export const ADA_MAX_RUN_RISE_M = 0.76;

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateRampSlope(input: {
  riseM: number;
  ratioN: number;
  rampType: RampType;
}): RampSlopeResult {
  if (!(input.riseM > 0)) throw new Error('Rise must be positive.');
  if (!(input.ratioN > 0)) throw new Error('Ratio denominator must be positive.');

  const angleDeg = (Math.atan(1 / input.ratioN) * 180) / Math.PI;
  const gradePercent = 100 / input.ratioN;

  const runCount =
    input.rampType === 'straight' ? 1 : 2;
  const risePerRun = input.riseM / runCount;
  const runPer = risePerRun * input.ratioN;
  const lengthPer = Math.sqrt(runPer ** 2 + risePerRun ** 2);

  const runs = Array.from({ length: runCount }, () => ({
    riseM: round(risePerRun, 4),
    runM: round(runPer, 4),
    lengthM: round(lengthPer, 4),
  }));

  const totalRun = runPer * runCount;
  const totalLength = lengthPer * runCount;

  let landingNote: string | null = null;
  if (input.rampType === 'dogleg') {
    landingNote =
      '90° turn (dog-leg): include a level landing (ADA reference often ≥ 60×60 in / 1.52×1.52 m) between runs.';
  } else if (input.rampType === 'switchback') {
    landingNote =
      '180° turn (switchback): include a level intermediate landing between the two opposing runs.';
  }

  if (risePerRun > ADA_MAX_RUN_RISE_M) {
    const warn = `Per-run rise ${round(risePerRun, 3)} m exceeds the common ADA single-run guidance of ~0.76 m (30 in); add intermediate landings.`;
    landingNote = landingNote ? `${landingNote} ${warn}` : warn;
  }

  return {
    ratioLabel: `1:${round(input.ratioN, 4)}`,
    angleDeg: round(angleDeg, 4),
    gradePercent: round(gradePercent, 4),
    runM: round(totalRun, 4),
    rampLengthM: round(totalLength, 4),
    runs,
    landingNote,
    interpretation: `${round(input.riseM, 3)} m rise at 1:${round(input.ratioN, 2)} → ${round(angleDeg, 2)}°, ${round(gradePercent, 2)}% grade, run ${round(totalRun, 2)} m, length ${round(totalLength, 2)} m.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
