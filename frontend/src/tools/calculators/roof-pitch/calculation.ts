/**
 * Roof pitch linked fields (Omni).
 * ratio = rise/run; % = 100×ratio; deg = atan(ratio); x:12 = 12×ratio
 * rafter = √(rise²+run²)
 * Source: https://www.omnicalculator.com/construction/roof-pitch
 */

import type { RoofPitchResult } from './types';

export const SOURCE_NOTE =
  'Omni roof pitch: ratio=rise/run; %=100r; °=atan(r); x:12=12r; L=√(rise²+run²).';

export const DISCLAIMER =
  'Educational pitch estimate. Verify measurements and local roofing practice.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

function pack(riseM: number, runM: number): RoofPitchResult {
  if (!(riseM > 0) || !(runM > 0)) {
    throw new Error('Rise and run must be positive.');
  }
  const ratio = riseM / runM;
  const rafterM = Math.sqrt(riseM * riseM + runM * runM);
  const pitchDeg = (Math.atan(ratio) * 180) / Math.PI;
  const pitchPct = 100 * ratio;
  const pitchX12 = 12 * ratio;
  return {
    riseM: round(riseM, 6),
    runM: round(runM, 6),
    rafterM: round(rafterM, 6),
    pitchDeg: round(pitchDeg, 6),
    pitchPct: round(pitchPct, 6),
    pitchX12: round(pitchX12, 6),
    interpretation: `${round(pitchX12, 2)}:12 (${round(pitchPct, 1)}%, ${round(pitchDeg, 1)}°) · rafter ${round(rafterM, 3)} m.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}

function ratioFromPitch(input: {
  pitchDeg?: number | null;
  pitchPct?: number | null;
  pitchX12?: number | null;
}): number | null {
  if (input.pitchX12 != null && input.pitchX12 > 0) return input.pitchX12 / 12;
  if (input.pitchPct != null && input.pitchPct > 0) return input.pitchPct / 100;
  if (input.pitchDeg != null && input.pitchDeg > 0 && input.pitchDeg < 90) {
    return Math.tan((input.pitchDeg * Math.PI) / 180);
  }
  return null;
}

export function calculateRoofPitch(input: {
  riseM?: number | null;
  runM?: number | null;
  rafterM?: number | null;
  pitchDeg?: number | null;
  pitchPct?: number | null;
  pitchX12?: number | null;
}): RoofPitchResult {
  const rise = input.riseM ?? null;
  const run = input.runM ?? null;
  const rafter = input.rafterM ?? null;
  const ratio = ratioFromPitch(input);

  if (rise != null && run != null) return pack(rise, run);
  if (run != null && ratio != null) return pack(run * ratio, run);
  if (rise != null && ratio != null) return pack(rise, rise / ratio);

  if (rise != null && rafter != null) {
    if (!(rafter > rise)) throw new Error('Rafter must exceed rise.');
    return pack(rise, Math.sqrt(rafter * rafter - rise * rise));
  }
  if (run != null && rafter != null) {
    if (!(rafter > run)) throw new Error('Rafter must exceed run.');
    return pack(Math.sqrt(rafter * rafter - run * run), run);
  }
  if (rafter != null && ratio != null) {
    const angle = Math.atan(ratio);
    return pack(rafter * Math.sin(angle), rafter * Math.cos(angle));
  }

  throw new Error('Enter any two independent roof dimensions or pitch values.');
}
