/**
 * Birdsmouth cut (Omni Birdsmouth Cut Calculator).
 * X = (W − t_ridge) / 2
 * Y = X · tan(θ)
 * L_segment = X / cos(θ)
 * L_rafter = L_segment + O / cos(θ)
 * c_h = c_s · tan(θ)
 * d_min_rafter = 4 · c_h · cos(θ)
 * d_min_ridge = 4 · c_h
 * y (HAP) = 3 · c_h
 * Pitch: % = 100·tan(θ), x:12 = 12·tan(θ)
 * Source: https://www.omnicalculator.com/construction/birdsmouth-cut
 */

import type { BirdsmouthCutResult } from './types';

export const SOURCE_NOTE =
  'Omni birdsmouth: X=(W−t)/2; Y=X·tanθ; L=X/cosθ; c_h=c_s·tanθ; d_min=4·c_h·cosθ.';

export const DISCLAIMER =
  'Educational layout aid. Follow local codes for notch depth and rafter sizing.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function thetaFromPitch(input: {
  mode: 'angle' | 'percent' | 'x12';
  angleDeg?: number;
  percent?: number;
  x12?: number;
}): number {
  if (input.mode === 'angle') {
    if (input.angleDeg === undefined) throw new Error('Enter pitch angle.');
    return (input.angleDeg * Math.PI) / 180;
  }
  if (input.mode === 'percent') {
    if (input.percent === undefined) throw new Error('Enter pitch percent.');
    return Math.atan(input.percent / 100);
  }
  if (input.x12 === undefined) throw new Error('Enter pitch x:12.');
  return Math.atan(input.x12 / 12);
}

export function calculateBirdsmouthCut(input: {
  buildingWidthM: number;
  ridgeThicknessM: number;
  thetaRad: number;
  seatCutM: number;
  overhangM: number;
}): BirdsmouthCutResult {
  const W = input.buildingWidthM;
  const t = input.ridgeThicknessM;
  const theta = input.thetaRad;
  const cs = input.seatCutM;
  const O = input.overhangM;

  if (!(W > 0)) throw new Error('Building width must be positive.');
  if (!(t >= 0)) throw new Error('Ridge thickness must be non-negative.');
  if (!(W > t)) throw new Error('Building width must exceed ridge thickness.');
  if (!(theta > 0) || !(theta < Math.PI / 2)) {
    throw new Error('Roof pitch must be between 0° and 90°.');
  }
  if (!(cs > 0)) throw new Error('Seat cut length must be positive.');
  if (!(O >= 0)) throw new Error('Overhang must be non-negative.');

  const cos = Math.cos(theta);
  const tan = Math.tan(theta);
  if (cos < 1e-12) throw new Error('Pitch too steep to resolve lengths.');

  const X = (W - t) / 2;
  const Y = X * tan;
  const Lseg = X / cos;
  const Lraf = Lseg + O / cos;
  const ch = cs * tan;
  const dMinRafter = 4 * ch * cos;
  const dMinRidge = 4 * ch;
  const hap = 3 * ch;

  const thetaDeg = (theta * 180) / Math.PI;
  const pitchPercent = 100 * tan;
  const pitchX12 = 12 * tan;

  return {
    thetaDeg: round(thetaDeg, 4),
    pitchPercent: round(pitchPercent, 4),
    pitchX12: round(pitchX12, 4),
    runXM: round(X, 6),
    riseYM: round(Y, 6),
    segmentLengthM: round(Lseg, 6),
    rafterLengthM: round(Lraf, 6),
    heelCutCm: round(ch * 100, 4),
    minRafterDepthCm: round(dMinRafter * 100, 4),
    minRidgeDepthCm: round(dMinRidge * 100, 4),
    heightAbovePlateCm: round(hap * 100, 4),
    interpretation: `Run ${round(X, 3)} m · rise ${round(Y, 3)} m · rafter ${round(Lraf, 3)} m · heel ${round(ch * 100, 2)} cm.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
