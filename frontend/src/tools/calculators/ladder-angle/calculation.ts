/**
 * Ladder angle / length (Omni Construction Ladder Angle).
 *
 * Right triangle (ground angle α):
 *   α = atan(R/B)
 *   L = √(R² + B²)
 *   R = L · sin(α)
 *   B = L · cos(α)
 *
 * 4:1 rule: B ≈ R/4 ⇒ α ≈ arctan(4) ≈ 75.96°.
 * Wall and roof setups use the same contact-point triangle (Omni).
 */

import type { LadderAngleResult } from './types';

export const SOURCE_NOTE =
  'Omni ladder angle: α=atan(R/B); L=√(R²+B²). 4:1 rule targets ~76°.';

export const DISCLAIMER =
  'Educational geometry only — not a ladder safety certification. Follow manufacturer and OSHA/local rules.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateLadderAngle(input: {
  reachM: number | null;
  bottomM: number | null;
  lengthM: number | null;
  angleDeg: number | null;
}): LadderAngleResult {
  let R = input.reachM;
  let B = input.bottomM;
  let L = input.lengthM;
  let aDeg = input.angleDeg;

  const provided = [R, B, L, aDeg].filter((v) => v !== null).length;
  if (provided < 2) {
    throw new Error('Enter at least two of reach, bottom, length, or angle');
  }

  if (aDeg !== null && (!(aDeg > 0) || !(aDeg < 90))) {
    throw new Error('Angle must be between 0° and 90°');
  }
  if (R !== null && !(R > 0)) throw new Error('Reach must be positive');
  if (B !== null && !(B > 0)) throw new Error('Bottom distance must be positive');
  if (L !== null && !(L > 0)) throw new Error('Length must be positive');

  if (R !== null && B !== null) {
    L = Math.sqrt(R * R + B * B);
    aDeg = (Math.atan2(R, B) * 180) / Math.PI;
  } else if (L !== null && aDeg !== null) {
    const a = (aDeg * Math.PI) / 180;
    R = L * Math.sin(a);
    B = L * Math.cos(a);
  } else if (R !== null && aDeg !== null) {
    const a = (aDeg * Math.PI) / 180;
    B = R / Math.tan(a);
    L = R / Math.sin(a);
  } else if (B !== null && aDeg !== null) {
    const a = (aDeg * Math.PI) / 180;
    R = B * Math.tan(a);
    L = B / Math.cos(a);
  } else if (R !== null && L !== null) {
    if (!(L > R)) throw new Error('Length must exceed reach');
    B = Math.sqrt(L * L - R * R);
    aDeg = (Math.atan2(R, B) * 180) / Math.PI;
  } else if (B !== null && L !== null) {
    if (!(L > B)) throw new Error('Length must exceed bottom distance');
    R = Math.sqrt(L * L - B * B);
    aDeg = (Math.atan2(R, B) * 180) / Math.PI;
  } else {
    throw new Error('Unsupported combination of ladder inputs');
  }

  return {
    reachM: round(R!, 6),
    bottomM: round(B!, 6),
    lengthM: round(L!, 6),
    angleDeg: round(aDeg!, 4),
    fourToOneBottomM: round(R! / 4, 6),
    interpretation: `α=${round(aDeg!, 1)}° · L=${round(L!, 2)} m (4:1 bottom ≈ ${round(R! / 4, 2)} m).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
