/**
 * Sheet-metal bend K-factor relations (θ in degrees):
 *   BA = (π θ / 180) (Ri + K T)
 *   K  = 180 BA / (π θ T) − Ri/T
 *   t  = K T   (neutral-axis distance from inside)
 *
 * Solve for missing values when enough inputs are present.
 */

import type { KFactorResult } from './types';

export const SOURCE_NOTE =
  'BA = (πθ/180)(Ri + K T); K = 180·BA/(πθT) − Ri/T; t = K·T (θ in degrees).';

export const DISCLAIMER =
  'Educational sheet-metal estimate. Actual K-factors depend on material, tooling, and process — verify with shop data.';

const DEG2RAD = Math.PI / 180;

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function bendAllowance(
  thickness: number,
  insideRadius: number,
  angleDeg: number,
  k: number,
): number {
  return DEG2RAD * angleDeg * (insideRadius + k * thickness);
}

export function kFromBendAllowance(
  thickness: number,
  insideRadius: number,
  angleDeg: number,
  ba: number,
): number {
  if (!(thickness > 0) || !(angleDeg > 0)) {
    throw new Error('Thickness and bend angle must be positive');
  }
  return (180 * ba) / (Math.PI * angleDeg * thickness) - insideRadius / thickness;
}

export function calculateKFactor(input: {
  thicknessMm: number | null;
  insideRadiusMm: number | null;
  bendAngleDeg: number | null;
  bendAllowanceMm: number | null;
  kFactor: number | null;
  neutralAxisMm: number | null;
}): KFactorResult {
  let T = input.thicknessMm;
  const Ri = input.insideRadiusMm;
  const theta = input.bendAngleDeg;
  let BA = input.bendAllowanceMm;
  let K = input.kFactor;
  let t = input.neutralAxisMm;

  if (T !== null && !(T > 0)) throw new Error('Thickness must be positive');
  if (Ri !== null && Ri < 0) throw new Error('Inside radius cannot be negative');
  if (theta !== null && (!(theta > 0) || theta > 180)) {
    throw new Error('Bend angle must be between 0 and 180 degrees (exclusive of 0)');
  }

  // t = K T
  if (K !== null && T !== null && t === null) t = K * T;
  if (t !== null && T !== null && K === null) K = t / T;
  if (t !== null && K !== null && T === null && K !== 0) T = t / K;

  // BA / K relations
  if (
    BA === null &&
    T !== null &&
    Ri !== null &&
    theta !== null &&
    K !== null
  ) {
    BA = bendAllowance(T, Ri, theta, K);
  }
  if (
    K === null &&
    T !== null &&
    Ri !== null &&
    theta !== null &&
    BA !== null
  ) {
    K = kFromBendAllowance(T, Ri, theta, BA);
    if (t === null) t = K * T;
  }

  if (
    T === null ||
    Ri === null ||
    theta === null ||
    BA === null ||
    K === null ||
    t === null
  ) {
    throw new Error(
      'Enter enough of T, Ri, θ, BA, and K (or t) to solve the remaining values.',
    );
  }

  return {
    thicknessMm: round(T, 6),
    insideRadiusMm: round(Ri, 6),
    bendAngleDeg: round(theta, 6),
    bendAllowanceMm: round(BA, 6),
    kFactor: round(K, 6),
    neutralAxisMm: round(t, 6),
    interpretation: `K = ${round(K, 4)}; BA = ${round(BA, 3)} mm; neutral axis t = ${round(t, 3)} mm.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
