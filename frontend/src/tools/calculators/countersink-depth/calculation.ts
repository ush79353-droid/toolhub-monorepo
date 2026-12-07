/**
 * Countersink depth (Omni Countersink Depth Calculator).
 * Included angle θ: depth = (diameter/2) / tan(θ/2)
 * diameter = 2 × depth × tan(θ/2)
 * θ = 2 × arctan((diameter/2) / depth)
 * Source: https://www.omnicalculator.com/construction/countersink-depth
 * Example: d=5000 mm, θ=36° → depth ≈ 7694 mm
 */

import type { CountersinkDepthResult } from './types';

export const SOURCE_NOTE =
  'Omni countersink: depth=(D/2)/tan(θ/2) with θ the included cone angle.';

export const DISCLAIMER =
  'Educational conical countersink geometry. Not a machining process plan.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function toDeg(rad: number): number {
  return (rad * 180) / Math.PI;
}

export function calculateCountersinkDepth(input: {
  diameterCm?: number;
  angleDeg?: number;
  depthCm?: number;
}): CountersinkDepthResult {
  const hasD = input.diameterCm !== undefined;
  const hasA = input.angleDeg !== undefined;
  const hasH = input.depthCm !== undefined;
  const count = Number(hasD) + Number(hasA) + Number(hasH);
  if (count < 2) {
    throw new Error('Enter any two of diameter, angle, and depth.');
  }

  if (hasA) {
    const a = input.angleDeg!;
    if (!(a > 0) || !(a < 180)) {
      throw new Error('Angle must be between 0° and 180° (excluded).');
    }
  }

  let diameterCm: number;
  let angleDeg: number;
  let depthCm: number;
  let solvedField: CountersinkDepthResult['solvedField'];

  if (hasD && hasA && !hasH) {
    diameterCm = input.diameterCm!;
    angleDeg = input.angleDeg!;
    if (!(diameterCm > 0)) throw new Error('Diameter must be positive.');
    const half = toRad(angleDeg / 2);
    const t = Math.tan(half);
    if (!(Math.abs(t) > 1e-15)) {
      throw new Error('Angle produces a zero tangent; cannot solve depth.');
    }
    depthCm = diameterCm / 2 / t;
    solvedField = 'depthCm';
  } else if (hasH && hasA && !hasD) {
    depthCm = input.depthCm!;
    angleDeg = input.angleDeg!;
    if (!(depthCm > 0)) throw new Error('Depth must be positive.');
    const t = Math.tan(toRad(angleDeg / 2));
    diameterCm = 2 * depthCm * t;
    solvedField = 'diameterCm';
  } else if (hasD && hasH && !hasA) {
    diameterCm = input.diameterCm!;
    depthCm = input.depthCm!;
    if (!(diameterCm > 0) || !(depthCm > 0)) {
      throw new Error('Diameter and depth must be positive.');
    }
    angleDeg = toDeg(2 * Math.atan2(diameterCm / 2, depthCm));
    solvedField = 'angleDeg';
  } else if (hasD && hasA && hasH) {
    // All three provided: recompute depth from D+angle and compare lightly
    diameterCm = input.diameterCm!;
    angleDeg = input.angleDeg!;
    depthCm = input.depthCm!;
    if (!(diameterCm > 0) || !(depthCm > 0)) {
      throw new Error('Diameter and depth must be positive.');
    }
    const expected = diameterCm / 2 / Math.tan(toRad(angleDeg / 2));
    if (Math.abs(expected - depthCm) > Math.max(1e-6, Math.abs(expected) * 1e-6)) {
      throw new Error('Entered values are inconsistent with the cone formula.');
    }
    solvedField = 'depthCm';
  } else {
    throw new Error('Enter any two of diameter, angle, and depth.');
  }

  return {
    diameterCm: round(diameterCm, 6),
    angleDeg: round(angleDeg, 6),
    depthCm: round(depthCm, 6),
    solvedField,
    interpretation: `Included angle ${round(angleDeg, 3)}° · D=${round(diameterCm, 4)} cm · depth=${round(depthCm, 4)} cm.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
