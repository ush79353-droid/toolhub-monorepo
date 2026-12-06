/**
 * Punching force estimate: F = P × t × S
 * With P,t in mm and S in MPa (= N/mm²), F is in newtons.
 */

import type { PunchForceResult } from './types';

export const SOURCE_NOTE =
  'F = P·t·S with shear strength presets (UniPunch / Omni construction tables).';

export const DISCLAIMER =
  'Educational shear estimate only. Not a press-capacity, clearance, or die-design tool.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculatePunchForce(input: {
  perimeterMm: number;
  thicknessMm: number;
  shearMpa: number;
}): PunchForceResult {
  if (!(input.perimeterMm > 0) || !(input.thicknessMm > 0)) {
    throw new Error('Perimeter and thickness must be positive.');
  }
  if (!(input.shearMpa > 0)) {
    throw new Error('Shear strength must be positive.');
  }

  const shearedAreaMm2 = input.perimeterMm * input.thicknessMm;
  const forceN = shearedAreaMm2 * input.shearMpa;

  return {
    forceN: round(forceN, 2),
    forceKN: round(forceN / 1000, 4),
    shearMpa: round(input.shearMpa, 4),
    shearedAreaMm2: round(shearedAreaMm2, 4),
    interpretation: `F = ${round(input.perimeterMm, 2)} × ${round(input.thicknessMm, 2)} × ${round(input.shearMpa, 2)} = ${round(forceN, 2)} N.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
