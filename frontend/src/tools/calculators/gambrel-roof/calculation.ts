/**
 * Gambrel roof (Omni Gambrel Roof Calculator).
 * Two-pitch: x1+x2=W/2, y1+y2=H, tan φ=y2/x2, tan θ=y1/x1,
 * R=√(x²+y²), A2=(L+2g)R2, A1=(L+2g)(R1+e), At=2(A1+A2),
 * V=2L(x1 y1/2 + x2 y2/2 + x2 y1).
 * Half-circle: H=W/2, θ=φ+45°, knuckle on semicircle with
 * α=90°−2φ (deg), x1=R(1−cos α), x2=R cos α, y1=R sin α, y2=R(1−sin α).
 * Source: https://www.omnicalculator.com/construction/gambrel-roof
 */

import type { GambrelMethod, GambrelRoofResult } from './types';

export const SOURCE_NOTE =
  'Omni gambrel roof: two-pitch + half-circle (θ=φ+45°, H=W/2) geometry.';

export const DISCLAIMER =
  'Educational framing geometry. Not structural design or code compliance.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

function degToRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function pitchPercent(angleDeg: number): number {
  return 100 * Math.tan(degToRad(angleDeg));
}

function pitchX12(angleDeg: number): number {
  return 12 * Math.tan(degToRad(angleDeg));
}

function buildResult(args: {
  method: GambrelMethod;
  lengthM: number;
  widthM: number;
  heightM: number;
  eavesM: number;
  gableM: number;
  upperAngleDeg: number;
  lowerAngleDeg: number;
  upperRunM: number;
  upperRiseM: number;
  lowerRunM: number;
  lowerRiseM: number;
}): GambrelRoofResult {
  const {
    method,
    lengthM,
    widthM,
    heightM,
    eavesM,
    gableM,
    upperAngleDeg,
    lowerAngleDeg,
    upperRunM,
    upperRiseM,
    lowerRunM,
    lowerRiseM,
  } = args;

  if (!(lengthM > 0) || !(widthM > 0)) {
    throw new Error('Length and width must be positive.');
  }
  if (!(heightM > 0)) throw new Error('Roof height must be positive.');
  if (eavesM < 0 || gableM < 0) {
    throw new Error('Overhangs must be non-negative.');
  }
  if (!(upperAngleDeg > 0) || !(upperAngleDeg < 90)) {
    throw new Error('Upper angle must be in (0°, 90°).');
  }
  if (!(lowerAngleDeg > 0) || !(lowerAngleDeg < 90)) {
    throw new Error('Lower angle must be in (0°, 90°).');
  }
  if (!(lowerAngleDeg > upperAngleDeg)) {
    throw new Error('Lower pitch must be steeper than upper pitch.');
  }
  if (!(upperRunM > 0) || !(lowerRunM > 0)) {
    throw new Error('Run lengths must be positive.');
  }
  if (!(upperRiseM >= 0) || !(lowerRiseM > 0)) {
    throw new Error('Rise heights must be valid.');
  }

  const upperRafterM = Math.hypot(upperRunM, upperRiseM);
  const lowerRafterM = Math.hypot(lowerRunM, lowerRiseM);
  const lowerRafterTotalM = lowerRafterM + eavesM;
  const span = lengthM + 2 * gableM;
  const upperAreaM2 = span * upperRafterM;
  const lowerAreaM2 = span * lowerRafterTotalM;
  const totalAreaM2 = 2 * (upperAreaM2 + lowerAreaM2);
  const atticVolumeM3 =
    2 *
    lengthM *
    ((lowerRunM * lowerRiseM) / 2 +
      (upperRunM * upperRiseM) / 2 +
      upperRunM * lowerRiseM);

  return {
    method,
    lengthM: round(lengthM, 6),
    widthM: round(widthM, 6),
    heightM: round(heightM, 6),
    eavesM: round(eavesM, 6),
    gableM: round(gableM, 6),
    upperAngleDeg: round(upperAngleDeg, 4),
    upperPitchPercent: round(pitchPercent(upperAngleDeg), 4),
    upperPitchX12: round(pitchX12(upperAngleDeg), 4),
    upperRunM: round(upperRunM, 6),
    upperRiseM: round(upperRiseM, 6),
    upperRafterM: round(upperRafterM, 6),
    upperAreaM2: round(upperAreaM2, 4),
    lowerAngleDeg: round(lowerAngleDeg, 4),
    lowerPitchPercent: round(pitchPercent(lowerAngleDeg), 4),
    lowerPitchX12: round(pitchX12(lowerAngleDeg), 4),
    lowerRunM: round(lowerRunM, 6),
    lowerRiseM: round(lowerRiseM, 6),
    lowerRafterM: round(lowerRafterM, 6),
    lowerRafterTotalM: round(lowerRafterTotalM, 6),
    lowerAreaM2: round(lowerAreaM2, 4),
    totalAreaM2: round(totalAreaM2, 4),
    atticVolumeM3: round(atticVolumeM3, 4),
    interpretation: `${method === 'half-circle' ? 'Half-circle' : 'Two-pitch'}: At≈${round(totalAreaM2, 2)} m², V≈${round(atticVolumeM3, 2)} m³.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}

/** Half-circle from building size and upper pitch φ (degrees). */
export function calculateGambrelHalfCircle(args: {
  lengthM: number;
  widthM: number;
  eavesM?: number;
  gableM?: number;
  upperAngleDeg: number;
}): GambrelRoofResult {
  const { lengthM, widthM, upperAngleDeg } = args;
  const eavesM = args.eavesM ?? 0;
  const gableM = args.gableM ?? 0;
  if (!(upperAngleDeg > 0) || !(upperAngleDeg < 45)) {
    throw new Error('Half-circle upper angle must be in (0°, 45°).');
  }
  const lowerAngleDeg = upperAngleDeg + 45;
  const R = widthM / 2;
  const alphaDeg = 90 - 2 * upperAngleDeg;
  const alpha = degToRad(alphaDeg);
  const lowerRunM = R * (1 - Math.cos(alpha));
  const upperRunM = R * Math.cos(alpha);
  const lowerRiseM = R * Math.sin(alpha);
  const upperRiseM = R * (1 - Math.sin(alpha));
  return buildResult({
    method: 'half-circle',
    lengthM,
    widthM,
    heightM: R,
    eavesM,
    gableM,
    upperAngleDeg,
    lowerAngleDeg,
    upperRunM,
    upperRiseM,
    lowerRunM,
    lowerRiseM,
  });
}

/** Half-circle from lower pitch θ (degrees). */
export function calculateGambrelHalfCircleFromLower(args: {
  lengthM: number;
  widthM: number;
  eavesM?: number;
  gableM?: number;
  lowerAngleDeg: number;
}): GambrelRoofResult {
  const lower = args.lowerAngleDeg;
  if (!(lower > 45) || !(lower < 90)) {
    throw new Error('Half-circle lower angle must be in (45°, 90°).');
  }
  return calculateGambrelHalfCircle({
    ...args,
    upperAngleDeg: lower - 45,
  });
}

/** Two-pitch from φ, θ, and lower run x1. */
export function calculateGambrelTwoPitch(args: {
  lengthM: number;
  widthM: number;
  eavesM?: number;
  gableM?: number;
  upperAngleDeg: number;
  lowerAngleDeg: number;
  lowerRunM: number;
}): GambrelRoofResult {
  const {
    lengthM,
    widthM,
    upperAngleDeg,
    lowerAngleDeg,
    lowerRunM,
  } = args;
  const eavesM = args.eavesM ?? 0;
  const gableM = args.gableM ?? 0;
  const half = widthM / 2;
  if (!(lowerRunM > 0) || !(lowerRunM < half)) {
    throw new Error('Lower run must be in (0, W/2).');
  }
  const upperRunM = half - lowerRunM;
  const lowerRiseM = lowerRunM * Math.tan(degToRad(lowerAngleDeg));
  const upperRiseM = upperRunM * Math.tan(degToRad(upperAngleDeg));
  return buildResult({
    method: 'two-pitch',
    lengthM,
    widthM,
    heightM: lowerRiseM + upperRiseM,
    eavesM,
    gableM,
    upperAngleDeg,
    lowerAngleDeg,
    upperRunM,
    upperRiseM,
    lowerRunM,
    lowerRiseM,
  });
}
