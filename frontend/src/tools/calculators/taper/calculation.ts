/**
 * Straight circular taper (Omni construction reference).
 * T = (D1 − Ds) / Tl
 * θ (half-angle, deg) = atan((D1 − Ds)/(2·Tl)) · 180/π
 */

export interface TaperResult {
  majorDiameterMm: number;
  minorDiameterMm: number;
  taperLengthMm: number;
  taperRatio: number;
  halfAngleDeg: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export const SOURCE_NOTE =
  'Taper ratio T=(D1−Ds)/Tl; half-angle θ=atan((D1−Ds)/(2·Tl)).';

export const DISCLAIMER =
  'Educational machining geometry. θ is the half-angle, not the included angle.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateTaper(input: {
  majorDiameterMm: number | null;
  minorDiameterMm: number | null;
  taperLengthMm: number | null;
  taperRatio: number | null;
  halfAngleDeg: number | null;
}): TaperResult {
  let D1 = input.majorDiameterMm;
  let Ds = input.minorDiameterMm;
  let Tl = input.taperLengthMm;
  let T = input.taperRatio;
  let theta = input.halfAngleDeg;

  // Prefer diameters + length → ratio & angle
  if (D1 !== null && Ds !== null && Tl !== null && Tl > 0 && D1 >= Ds) {
    T = (D1 - Ds) / Tl;
    theta = (Math.atan((D1 - Ds) / (2 * Tl)) * 180) / Math.PI;
  } else if (
    D1 !== null &&
    Ds !== null &&
    theta !== null &&
    theta > 0 &&
    D1 >= Ds
  ) {
    const rad = (theta * Math.PI) / 180;
    Tl = (D1 - Ds) / (2 * Math.tan(rad));
    T = (D1 - Ds) / Tl;
  } else if (
    D1 !== null &&
    Ds !== null &&
    T !== null &&
    T > 0 &&
    D1 >= Ds
  ) {
    Tl = (D1 - Ds) / T;
    theta = (Math.atan(T / 2) * 180) / Math.PI;
  } else if (D1 !== null && Tl !== null && T !== null && Tl > 0 && T >= 0) {
    Ds = D1 - T * Tl;
    theta = (Math.atan(T / 2) * 180) / Math.PI;
  } else if (Ds !== null && Tl !== null && T !== null && Tl > 0 && T >= 0) {
    D1 = Ds + T * Tl;
    theta = (Math.atan(T / 2) * 180) / Math.PI;
  } else if (
    D1 !== null &&
    Tl !== null &&
    theta !== null &&
    Tl > 0 &&
    theta > 0
  ) {
    const rad = (theta * Math.PI) / 180;
    Ds = D1 - 2 * Tl * Math.tan(rad);
    T = (D1 - Ds) / Tl;
  } else {
    throw new Error(
      'Enter enough of D1, Ds, Tl, taper ratio, or half-angle to solve the taper.',
    );
  }

  if (
    D1 === null ||
    Ds === null ||
    Tl === null ||
    T === null ||
    theta === null
  ) {
    throw new Error('Could not resolve all taper values.');
  }
  if (!(Tl > 0) || !(D1 >= Ds) || !(Ds > 0)) {
    throw new Error('Require positive length and D1 ≥ Ds > 0.');
  }

  return {
    majorDiameterMm: round(D1, 6),
    minorDiameterMm: round(Ds, 6),
    taperLengthMm: round(Tl, 6),
    taperRatio: round(T, 8),
    halfAngleDeg: round(theta, 6),
    interpretation: `T ≈ ${round(T, 6)}; half-angle θ ≈ ${round(theta, 4)}°.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
