/**
 * Fire glass fill weight (Omni Construction Fire Glass).
 *
 * volume = area × depth
 * weight = volume × density
 *
 * With cm and g/cm³: weight_g = volume_cm³ × density; weight_kg = weight_g / 1000.
 *
 * Densities (Omni):
 * - Reflective fire glass: 1.4597 g/cm³ (screenshot default)
 * - Recycled fire glass: 1.445 g/cm³ (Omni sample)
 * - Custom: user-entered bulk density
 *
 * Shapes: rectangular L×W; square side²; circular π(D/2)².
 *
 * Screenshot fixture: Reflective 50×50×5 cm → 12,500 cm³ → 18.24625 kg ≈ 18.2 kg.
 * Omni sample: Recycled 60 cm square × 7.5 cm → 27,000 cm³ → 39.015 kg ≈ 39.0 kg.
 */

import type { FireGlassResult, FirePitShape } from './types';

export const SOURCE_NOTE =
  'Omni fire glass: weight = volume × density (g/cm³ with cm dimensions).';

export const DISCLAIMER =
  'Educational fire-glass fill estimate. Use tempered fire glass only; follow burner depth and manufacturer limits.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function areaForShape(input: {
  shape: FirePitShape;
  lengthCm: number | null;
  widthCm: number | null;
  sideCm: number | null;
  diameterCm: number | null;
}): number {
  if (input.shape === 'rectangular') {
    if (
      input.lengthCm === null ||
      input.widthCm === null ||
      !(input.lengthCm > 0) ||
      !(input.widthCm > 0)
    ) {
      throw new Error('Length and width must be positive');
    }
    return input.lengthCm * input.widthCm;
  }
  if (input.shape === 'square') {
    if (input.sideCm === null || !(input.sideCm > 0)) {
      throw new Error('Side must be positive');
    }
    return input.sideCm * input.sideCm;
  }
  if (input.diameterCm === null || !(input.diameterCm > 0)) {
    throw new Error('Diameter must be positive');
  }
  const r = input.diameterCm / 2;
  return Math.PI * r * r;
}

export function calculateFireGlass(input: {
  densityGPerCm3: number;
  shape: FirePitShape;
  lengthCm: number | null;
  widthCm: number | null;
  sideCm: number | null;
  diameterCm: number | null;
  depthCm: number;
}): FireGlassResult {
  if (!(input.densityGPerCm3 > 0)) {
    throw new Error('Density must be positive');
  }
  if (!(input.depthCm > 0)) {
    throw new Error('Depth must be positive');
  }
  const areaCm2 = areaForShape(input);
  const volumeCm3 = areaCm2 * input.depthCm;
  const weightG = volumeCm3 * input.densityGPerCm3;
  const weightKg = weightG / 1000;
  return {
    densityGPerCm3: round(input.densityGPerCm3, 6),
    areaCm2: round(areaCm2, 4),
    volumeCm3: round(volumeCm3, 4),
    weightG: round(weightG, 4),
    weightKg: round(weightKg, 4),
    interpretation: `${round(weightKg, 2)} kg of fire glass for ${round(areaCm2, 2)} cm² × ${round(input.depthCm, 2)} cm (${round(volumeCm3, 2)} cm³).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
