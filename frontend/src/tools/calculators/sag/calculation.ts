/**
 * Circular segment sagitta (Omni SAG Calculator).
 *
 * sag = R − √(R² − (D/2)²)   require D ≤ 2R
 * D   = 2 √(2 R sag − sag²)
 * R   = ((D/2)² + sag²) / (2 sag)
 *
 * Omni sample: R=10 m, D=13 m → sag ≈ 2.4007 m.
 */

import type { SagResult } from './types';

export const SOURCE_NOTE =
  'Omni SAG: sag=R−√(R²−(D/2)²); inverses for R or D when one is unknown.';

export const DISCLAIMER =
  'Educational geometry. Not vehicle suspension setup advice.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function sagFromRD(R: number, D: number): number {
  if (!(R > 0) || !(D > 0)) throw new Error('Radius and diameter must be positive');
  if (D > 2 * R + 1e-12) throw new Error('Diameter cannot exceed 2 × radius');
  const half = D / 2;
  const inside = R * R - half * half;
  if (inside < 0) throw new Error('Invalid geometry under the square root');
  return R - Math.sqrt(inside);
}

export function diameterFromRSag(R: number, sag: number): number {
  if (!(R > 0) || !(sag > 0)) throw new Error('Radius and sag must be positive');
  if (sag >= 2 * R) throw new Error('Sag too large for this radius');
  const inside = 2 * R * sag - sag * sag;
  if (inside <= 0) throw new Error('Invalid geometry for diameter');
  return 2 * Math.sqrt(inside);
}

export function radiusFromDSag(D: number, sag: number): number {
  if (!(D > 0) || !(sag > 0)) throw new Error('Diameter and sag must be positive');
  const half = D / 2;
  return (half * half + sag * sag) / (2 * sag);
}

export function calculateSag(input: {
  radiusM: number | null;
  diameterM: number | null;
  sagM: number | null;
}): SagResult {
  const filled = [input.radiusM, input.diameterM, input.sagM].filter(
    (v) => v != null,
  ).length;
  if (filled < 2) throw new Error('Enter any two of radius, diameter, and sag');

  let R = input.radiusM;
  let D = input.diameterM;
  let sag = input.sagM;

  if (R != null && D != null && sag == null) {
    sag = sagFromRD(R, D);
  } else if (R != null && sag != null && D == null) {
    D = diameterFromRSag(R, sag);
  } else if (D != null && sag != null && R == null) {
    R = radiusFromDSag(D, sag);
  } else if (R != null && D != null && sag != null) {
    const expected = sagFromRD(R, D);
    if (Math.abs(expected - sag) > 1e-3) {
      throw new Error('Entered values are inconsistent with the SAG formula');
    }
  } else {
    throw new Error('Could not solve SAG with the given inputs');
  }

  return {
    radiusM: round(R!, 6),
    diameterM: round(D!, 6),
    sagM: round(sag!, 6),
    interpretation: `Sag ${round(sag!, 4)} m for R=${round(R!, 3)} m and D=${round(D!, 3)} m.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
