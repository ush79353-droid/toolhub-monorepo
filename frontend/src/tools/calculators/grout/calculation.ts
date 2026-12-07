/**
 * Tile grout (Omni Grout Calculator).
 * R = (l×w)/((l+g)×(w+g))
 * grout area = A×(1−R)
 * volume = grout area × gap depth
 * wet mass = volume × ρ (default 1600 kg/m³)
 * dry mass = wet × dryMaterial% (default 50%)
 * bags = ceil(dry / bagWeight) (default bag 1 kg)
 * Source: https://www.omnicalculator.com/construction/grout
 */

import type { GroutResult } from './types';

export const SOURCE_NOTE =
  'Omni grout: R=lw/((l+g)(w+g)); V=A(1−R)×depth; bags from 1600 kg/m³ × 50% dry.';

export const DISCLAIMER =
  'Educational tiling estimate. Confirm manufacturer coverage and mix ratio.';

export const DEFAULT_DENSITY_KG_M3 = 1600;
export const DEFAULT_DRY_PCT = 50;

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateGrout(input: {
  lengthM: number;
  widthM: number;
  tileLengthCm: number;
  tileWidthCm: number;
  gapWidthMm: number;
  gapDepthMm: number;
  densityKgM3?: number;
  dryMaterialPct?: number;
  weightPerBagKg?: number;
}): GroutResult {
  const {
    lengthM,
    widthM,
    tileLengthCm,
    tileWidthCm,
    gapWidthMm,
    gapDepthMm,
  } = input;
  if (!(lengthM > 0) || !(widthM > 0)) {
    throw new Error('Area length and width must be positive.');
  }
  if (!(tileLengthCm > 0) || !(tileWidthCm > 0)) {
    throw new Error('Tile dimensions must be positive.');
  }
  if (!(gapWidthMm >= 0) || !(gapDepthMm > 0)) {
    throw new Error('Gap width must be ≥0 and depth positive.');
  }

  const density = input.densityKgM3 ?? DEFAULT_DENSITY_KG_M3;
  const dryPct = input.dryMaterialPct ?? DEFAULT_DRY_PCT;
  const bagKg = input.weightPerBagKg ?? 1;
  if (!(density > 0)) throw new Error('Density must be positive.');
  if (!(dryPct > 0) || !(dryPct <= 100)) {
    throw new Error('Dry material % must be in (0, 100].');
  }
  if (!(bagKg > 0)) throw new Error('Bag weight must be positive.');

  const gapCm = gapWidthMm / 10;
  const depthCm = gapDepthMm / 10;
  const areaM2 = lengthM * widthM;
  const tileAreaCm2 = tileLengthCm * tileWidthCm;
  const denom = (tileLengthCm + gapCm) * (tileWidthCm + gapCm);
  if (!(denom > 0)) throw new Error('Invalid tile/gap geometry.');
  const ratioR = tileAreaCm2 / denom;
  const groutAreaM2 = areaM2 * (1 - ratioR);
  // Clamp float noise so zero-gap stays 0 (not -0).
  const volumeCm3 = Math.max(0, groutAreaM2 * 10_000 * depthCm);
  const volumeM3 = volumeCm3 / 1_000_000;
  const wetWeightKg = volumeM3 * density;
  const dryWeightKg = wetWeightKg * (dryPct / 100);
  const bagsNeeded = Math.ceil(dryWeightKg / bagKg - 1e-12);

  return {
    areaM2: round(areaM2, 6),
    tileAreaCm2: round(tileAreaCm2, 4),
    ratioR: round(ratioR, 8),
    groutAreaM2: round(groutAreaM2, 8),
    volumeCm3: Object.is(round(volumeCm3, 4), -0) ? 0 : round(volumeCm3, 4),
    densityKgM3: round(density, 4),
    dryMaterialPct: round(dryPct, 4),
    wetWeightKg: round(wetWeightKg, 4),
    dryWeightKg: round(dryWeightKg, 4),
    weightPerBagKg: round(bagKg, 4),
    bagsNeeded,
    interpretation: `${round(volumeCm3, 2)} cm³ grout · ${bagsNeeded} bag(s) @ ${bagKg} kg.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
