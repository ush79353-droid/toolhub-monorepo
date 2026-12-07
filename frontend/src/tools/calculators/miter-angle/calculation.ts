/**
 * Miter angle (Omni Miter Angle Calculator).
 * Equal widths: α = β = θ/2
 * Unequal: narrower = arctan(n·sinθ / (m + n·cosθ)); wider = θ − narrower
 * Assign α to board A, β to board B by width.
 * FAQ: a=10 cm, b=15 cm, θ=120° → α≈40.89°, β≈79.11°
 * Source: https://www.omnicalculator.com/construction/miter-angle
 */

import type { MiterAngleResult } from './types';

export const SOURCE_NOTE =
  'Omni miter: unequal widths use arctan(n sinθ/(m+n cosθ)); α+β=θ.';

export const DISCLAIMER =
  'Educational miter geometry. Verify saw scale (0° = square cut).';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

function degToRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function radToDeg(rad: number): number {
  return (rad * 180) / Math.PI;
}

export function calculateMiterAngle(input: {
  jointAngleDeg: number;
  widthACm: number;
  widthBCm: number;
}): MiterAngleResult {
  const { jointAngleDeg: theta, widthACm: a, widthBCm: b } = input;
  if (!(theta > 0) || !(theta < 180)) {
    throw new Error('Joint angle must be in (0°, 180°).');
  }
  if (!(a > 0) || !(b > 0)) {
    throw new Error('Board widths must be positive.');
  }

  const n = Math.min(a, b);
  const m = Math.max(a, b);
  const sinT = Math.sin(degToRad(theta));
  const cosT = Math.cos(degToRad(theta));
  const denom = m + n * cosT;
  if (Math.abs(denom) < 1e-12) {
    throw new Error('Degenerate miter geometry for these inputs.');
  }
  const narrowDeg = radToDeg(Math.atan((n * sinT) / denom));
  const wideDeg = theta - narrowDeg;

  let alphaDeg: number;
  let betaDeg: number;
  if (a <= b) {
    alphaDeg = narrowDeg;
    betaDeg = wideDeg;
  } else {
    alphaDeg = wideDeg;
    betaDeg = narrowDeg;
  }

  return {
    jointAngleDeg: round(theta, 4),
    widthACm: round(a, 6),
    widthBCm: round(b, 6),
    alphaDeg: round(alphaDeg, 4),
    betaDeg: round(betaDeg, 4),
    sawAlphaDeg: round(Math.abs(90 - alphaDeg), 4),
    sawBetaDeg: round(Math.abs(90 - betaDeg), 4),
    interpretation: `α=${round(alphaDeg, 2)}° · β=${round(betaDeg, 2)}° (α+β=θ).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
