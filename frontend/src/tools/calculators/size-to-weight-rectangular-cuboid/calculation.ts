/**
 * Size to weight — rectangular cuboid (Omni).
 * V_cm³ = L×W×H; V_m³ = V_cm³ / 1e6; m = ρ × V_m³
 * Source: https://www.omnicalculator.com/construction/size-to-weight-rectangular-cuboid
 */

import type { SizeToWeightResult } from './types';

export const SOURCE_NOTE =
  'Omni cuboid size→weight: V=L×W×H; m=ρ×V with cm→m³ (/1e6).';

export const DISCLAIMER =
  'Educational solid-cuboid mass estimate. Hollow objects need wall volumes.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateSizeToWeight(input: {
  lengthCm: number;
  widthCm: number;
  heightCm: number;
  densityKgM3: number;
}): SizeToWeightResult {
  const { lengthCm, widthCm, heightCm, densityKgM3 } = input;
  if (!(lengthCm > 0) || !(widthCm > 0) || !(heightCm > 0)) {
    throw new Error('All dimensions must be positive.');
  }
  if (!(densityKgM3 > 0)) throw new Error('Density must be positive.');

  const volumeCm3 = lengthCm * widthCm * heightCm;
  const volumeM3 = volumeCm3 / 1e6;
  const weightKg = densityKgM3 * volumeM3;

  return {
    volumeCm3: round(volumeCm3, 6),
    volumeM3: round(volumeM3, 9),
    densityKgM3: round(densityKgM3, 6),
    weightKg: round(weightKg, 6),
    interpretation: `${round(volumeCm3, 2)} cm³ → ${round(weightKg, 3)} kg at ${round(densityKgM3, 1)} kg/m³.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
