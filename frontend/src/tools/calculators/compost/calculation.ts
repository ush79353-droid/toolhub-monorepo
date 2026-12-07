/**
 * Compost volume / cost / weight (Omni Compost Calculator).
 * Volume = area × depth; area = length × width.
 * Preset depths from Omni garden/lawn guidance (inches → cm).
 * Bulk density teaching default: ~40 lb per cubic foot bag.
 * https://www.omnicalculator.com/biology/compost
 */

import type { CompostResult, CompostSurfaceType } from './types';

export const IN_TO_CM = 2.54;
export const M3_TO_CUFT = 35.3146667215;
export const LB_PER_CUFT = 40;
export const KG_PER_LB = 0.45359237;

/** Preset compost depths (cm) from Omni high/low guidance. */
export const SURFACE_PRESETS: ReadonlyArray<{
  id: CompostSurfaceType;
  label: string;
  depthCm: number | null;
}> = [
  { id: 'custom', label: 'Custom depth', depthCm: null },
  {
    id: 'new_lawn_high',
    label: 'New lawn - high compost level',
    depthCm: 2 * IN_TO_CM,
  },
  {
    id: 'new_lawn_low',
    label: 'New lawn - low compost level',
    depthCm: 1 * IN_TO_CM,
  },
  {
    id: 'established_lawn_high',
    label: 'Established lawn - high compost level',
    depthCm: 0.5 * IN_TO_CM,
  },
  {
    id: 'established_lawn_low',
    label: 'Established lawn - low compost level',
    depthCm: 0.25 * IN_TO_CM,
  },
  {
    id: 'garden_high',
    label: 'Garden - high compost level',
    depthCm: 2 * IN_TO_CM,
  },
  {
    id: 'garden_low',
    label: 'Garden - low compost level',
    depthCm: 1 * IN_TO_CM,
  },
  {
    id: 'raised_bed_high',
    label: 'Raised bed - high compost level',
    depthCm: 2 * IN_TO_CM,
  },
  {
    id: 'raised_bed_low',
    label: 'Raised bed - low compost level',
    depthCm: 1 * IN_TO_CM,
  },
];

export const SOURCE_NOTE =
  'Omni: volume = area × depth; high/low garden & new lawn ≈ 2"/1"; established lawn ≈ ½"/¼"; weight ≈ 40 lb/cu ft bag.';

export const DISCLAIMER =
  'Estimate only — soil conditions and product density vary. Confirm bag sizes and prices with your supplier.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function depthForSurface(
  surfaceType: CompostSurfaceType,
  customDepthCm: number | null,
): number {
  const preset = SURFACE_PRESETS.find((p) => p.id === surfaceType);
  if (!preset) throw new Error('Unknown garden or lawn type.');
  if (preset.depthCm != null) return preset.depthCm;
  if (customDepthCm == null || !(customDepthCm > 0)) {
    throw new Error('Enter a positive custom depth (cm).');
  }
  return customDepthCm;
}

export function calculateCompost(input: {
  lengthM: number;
  widthM: number;
  surfaceType: CompostSurfaceType;
  depthCm?: number | null;
  pricePerM3?: number | null;
}): CompostResult {
  const { lengthM, widthM, surfaceType } = input;
  if (!(lengthM > 0) || !(widthM > 0)) {
    throw new Error('Length and width must be positive.');
  }

  const depthCm = depthForSurface(surfaceType, input.depthCm ?? null);
  const areaM2 = lengthM * widthM;
  const volumeM3 = areaM2 * (depthCm / 100);
  const volumeCuFt = volumeM3 * M3_TO_CUFT;
  const bags1CuFt = volumeCuFt;
  const weightLb = volumeCuFt * LB_PER_CUFT;
  const weightKg = weightLb * KG_PER_LB;

  const price = input.pricePerM3 ?? null;
  const totalCostPkr =
    price != null && price >= 0 && Number.isFinite(price)
      ? volumeM3 * price
      : null;

  return {
    areaM2: round(areaM2, 6),
    depthCm: round(depthCm, 4),
    volumeM3: round(volumeM3, 8),
    volumeCuFt: round(volumeCuFt, 6),
    bags1CuFt: round(bags1CuFt, 4),
    totalCostPkr: totalCostPkr == null ? null : round(totalCostPkr, 2),
    weightKg: round(weightKg, 4),
    weightLb: round(weightLb, 4),
    interpretation: `Area ${round(areaM2, 3)} m² × ${round(depthCm, 2)} cm → ≈ ${round(volumeM3, 4)} m³ (≈ ${round(volumeCuFt, 2)} cu ft; ≈ ${round(bags1CuFt, 1)} × 1 cu ft bags).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
