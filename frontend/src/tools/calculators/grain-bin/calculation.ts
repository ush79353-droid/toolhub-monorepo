/**
 * Omni Grain Bin Calculator.
 * Round cylinder: V = π r² h
 * Rectangular: V = L × W × h
 * Conical topfill: 0.3333 × π r² × roof_h
 * Curved topfill: π r² × (0.6666 × r + roof_h)
 * Hopper cone: 0.3333 × π r² × hopper_h
 * Bushels = V × 0.7786; weight = V × density (kg/m³)
 * https://www.omnicalculator.com/biology/grain-bin
 */

import type {
  GrainBinResult,
  GrainBinRoof,
  GrainBinShape,
} from './types';

/** Omni constant (not exact 1/3). */
export const CONE_FACTOR = 0.3333;
/** Omni constant (not exact 2/3). */
export const CURVED_RADIUS_FACTOR = 0.6666;
export const M3_TO_BUSHELS = 0.7786;

export const SOURCE_NOTE =
  'Omni: cylinder/box + optional conical/curved topfill (0.3333/0.6666 factors) + hopper cone; Bu = m³×0.7786.';

export const DISCLAIMER =
  'Capacity estimate only — packing, moisture, and bin internals change usable volume and weight.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

function topfillVol(
  roof: GrainBinRoof,
  radiusM: number,
  roofHeightM: number,
): number {
  if (roof === 'none') return 0;
  if (roof === 'conical') {
    if (!(roofHeightM > 0)) return 0;
    return CONE_FACTOR * Math.PI * radiusM ** 2 * roofHeightM;
  }
  // Omni curved: π r² ((0.6666)*r + height2); height2 may be 0
  const h = Math.max(0, roofHeightM);
  return Math.PI * radiusM ** 2 * (CURVED_RADIUS_FACTOR * radiusM + h);
}

export function calculateGrainBin(input: {
  shape: GrainBinShape;
  roof: GrainBinRoof;
  hasHopper: boolean;
  diameterM: number;
  sidewallHeightM: number;
  roofHeightM: number;
  hopperHeightM: number;
  lengthM: number;
  widthM: number;
  grainDensityKgM3: number;
}): GrainBinResult {
  const {
    shape,
    roof,
    hasHopper,
    diameterM,
    sidewallHeightM,
    roofHeightM,
    hopperHeightM,
    lengthM,
    widthM,
    grainDensityKgM3,
  } = input;

  if (!(sidewallHeightM > 0) || !Number.isFinite(sidewallHeightM)) {
    throw new Error('Sidewall height must be a positive number of meters.');
  }
  if (!(grainDensityKgM3 > 0) || !Number.isFinite(grainDensityKgM3)) {
    throw new Error('Grain weight (density) must be a positive kg/m³ value.');
  }

  let bodyVol: number;
  let radiusM: number;

  if (shape === 'round') {
    if (!(diameterM > 0) || !Number.isFinite(diameterM)) {
      throw new Error('Diameter must be a positive number of meters.');
    }
    radiusM = diameterM / 2;
    bodyVol = Math.PI * radiusM ** 2 * sidewallHeightM;
  } else {
    if (!(lengthM > 0) || !(widthM > 0)) {
      throw new Error('Length and width must be positive meters.');
    }
    bodyVol = lengthM * widthM * sidewallHeightM;
    // Omni still uses diameter/radius for rectangular roof/hopper cones.
    if (roof !== 'none' || hasHopper) {
      if (!(diameterM > 0) || !Number.isFinite(diameterM)) {
        throw new Error(
          'Enter a diameter (m) for conical/curved roof or hopper volume.',
        );
      }
      radiusM = diameterM / 2;
    } else {
      radiusM = 0;
    }
  }

  const roofVol =
    roof === 'none' || radiusM <= 0
      ? 0
      : topfillVol(roof, radiusM, roofHeightM);

  let hopperVol = 0;
  if (hasHopper) {
    if (!(hopperHeightM > 0) || !Number.isFinite(hopperHeightM)) {
      throw new Error('Hopper height must be a positive number of meters.');
    }
    if (!(radiusM > 0)) {
      throw new Error('Hopper requires a positive bin diameter.');
    }
    hopperVol = CONE_FACTOR * Math.PI * radiusM ** 2 * hopperHeightM;
  }

  const volumeM3 = bodyVol + roofVol + hopperVol;
  const volumeBushels = volumeM3 * M3_TO_BUSHELS;
  const totalWeightKg = volumeM3 * grainDensityKgM3;

  return {
    volumeM3: round(volumeM3, 4),
    volumeBushels: round(volumeBushels, 4),
    totalWeightKg: round(totalWeightKg, 2),
    interpretation: `≈ ${round(volumeM3, 2)} m³ (${round(volumeBushels, 1)} Bu) at ${round(grainDensityKgM3, 1)} kg/m³ → ${round(totalWeightKg, 0)} kg.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
