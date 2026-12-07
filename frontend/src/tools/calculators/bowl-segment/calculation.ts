/**
 * Bowl segment / stave ring (Omni Bowl Segment Calculator).
 * α = 180° / n
 * θ = 360° / n
 * L_o = 2 · tan(α) · (R_o + a_o)
 * L_i = 2 · sin(α) · (R_i − a_i)
 * R_i = R_o − T_r when inner not supplied
 * T_s = (R_o + a_o) − cos(α) · (R_i − a_i)
 * Source: https://www.omnicalculator.com/construction/bowl-segment
 */

import type { BowlSegmentResult } from './types';

export const SOURCE_NOTE =
  'Omni bowl segment: α=180°/n; L_o=2 tanα (R_o+a_o); L_i=2 sinα (R_i−a_i); T_s=(R_o+a_o)−cosα(R_i−a_i).';

export const DISCLAIMER =
  'Educational segmented-turning layout. Verify stock and miter setup before cutting.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateBowlSegment(input: {
  segments: number;
  outerRadiusCm: number;
  outerFudgeCm: number;
  ringThicknessCm?: number;
  innerRadiusCm?: number;
  innerFudgeCm: number;
}): BowlSegmentResult {
  const n = input.segments;
  if (!(n >= 3) || !Number.isInteger(n)) {
    throw new Error('Number of segments must be an integer ≥ 3.');
  }
  if (!(input.outerRadiusCm > 0)) {
    throw new Error('Outer ring radius must be positive.');
  }
  if (input.outerFudgeCm < 0 || input.innerFudgeCm < 0) {
    throw new Error('Fudge factors must be non-negative.');
  }

  let Ri = input.innerRadiusCm;
  if (Ri === undefined) {
    if (input.ringThicknessCm === undefined || !(input.ringThicknessCm > 0)) {
      throw new Error('Enter ring thickness or inner radius.');
    }
    Ri = input.outerRadiusCm - input.ringThicknessCm;
  } else if (
    input.ringThicknessCm !== undefined &&
    Math.abs(input.outerRadiusCm - input.ringThicknessCm - Ri) >
      1e-6 * Math.max(1, input.outerRadiusCm)
  ) {
    throw new Error('Inner radius must equal outer radius minus ring thickness.');
  }

  if (!(Ri > 0)) throw new Error('Inner ring radius must stay positive.');
  if (!(Ri < input.outerRadiusCm)) {
    throw new Error('Inner radius must be less than outer radius.');
  }
  if (!(Ri > input.innerFudgeCm)) {
    throw new Error('Inner fudge factor must be less than inner radius.');
  }

  const alphaRad = Math.PI / n; // 180°/n
  const alphaDeg = 180 / n;
  const RoEff = input.outerRadiusCm + input.outerFudgeCm;
  const RiEff = Ri - input.innerFudgeCm;
  const Lo = 2 * Math.tan(alphaRad) * RoEff;
  const Li = 2 * Math.sin(alphaRad) * RiEff;
  const Ts = RoEff - Math.cos(alphaRad) * RiEff;
  if (!(Ts > 0) || !(Lo > 0) || !(Li > 0)) {
    throw new Error('Segment dimensions must be positive for this geometry.');
  }

  const Do = 2 * input.outerRadiusCm;
  const Di = 2 * Ri;

  return {
    segments: n,
    alphaDeg: round(alphaDeg, 6),
    interiorAngleDeg: round(360 / n, 6),
    segmentThicknessCm: round(Ts, 6),
    innerLengthCm: round(Li, 6),
    outerLengthCm: round(Lo, 6),
    outerRadiusCm: round(input.outerRadiusCm, 6),
    innerRadiusCm: round(Ri, 6),
    outerDiameterCm: round(Do, 6),
    innerDiameterCm: round(Di, 6),
    outerCircumferenceCm: round(Math.PI * Do, 6),
    innerCircumferenceCm: round(Math.PI * Di, 6),
    interpretation: `α=${round(alphaDeg, 3)}° · Tₛ=${round(Ts, 3)} cm · Lᵢ=${round(Li, 3)} cm · Lₒ=${round(Lo, 3)} cm.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
