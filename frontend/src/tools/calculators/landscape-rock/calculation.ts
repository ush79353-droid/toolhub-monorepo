/**
 * Landscape rock order volume (Omni Construction Landscape Rock).
 *
 * Rectangular area A = L × W
 * Circular area A = π · (D/2)²
 * Base volume V = A × depth (depth converted to metres)
 * Order volume = V · (1 + waste%/100)
 *
 * Omni defaults waste to 10% for settling / uneven ground.
 * Metric implementation: length/width/diameter in m, depth in cm, volume in m³.
 */

import type { LandscapeRockResult, LandscapeRockShape } from './types';

export const SOURCE_NOTE =
  'Omni landscape rock: V=A×d; circular A=πr²; order = V×(1+waste%). Default waste 10%.';

export const DISCLAIMER =
  'Educational volume estimate only — density, compaction, and supplier units (yd³/ton) vary.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateLandscapeRock(input: {
  shape: LandscapeRockShape;
  lengthM: number | null;
  widthM: number | null;
  diameterM: number | null;
  depthCm: number;
  wastePercent: number;
}): LandscapeRockResult {
  if (!(input.depthCm > 0)) throw new Error('Depth must be positive');
  if (!(input.wastePercent >= 0)) {
    throw new Error('Waste percent cannot be negative');
  }

  let areaM2: number;
  if (input.shape === 'rectangular') {
    if (
      input.lengthM === null ||
      input.widthM === null ||
      !(input.lengthM > 0) ||
      !(input.widthM > 0)
    ) {
      throw new Error('Length and width must be positive');
    }
    areaM2 = input.lengthM * input.widthM;
  } else {
    if (input.diameterM === null || !(input.diameterM > 0)) {
      throw new Error('Diameter must be positive');
    }
    const r = input.diameterM / 2;
    areaM2 = Math.PI * r * r;
  }

  const depthM = input.depthCm / 100;
  const baseVolumeM3 = areaM2 * depthM;
  const orderVolumeM3 = baseVolumeM3 * (1 + input.wastePercent / 100);

  return {
    areaM2: round(areaM2, 6),
    depthM: round(depthM, 6),
    baseVolumeM3: round(baseVolumeM3, 6),
    wastePercent: round(input.wastePercent, 4),
    orderVolumeM3: round(orderVolumeM3, 6),
    interpretation: `${round(orderVolumeM3, 3)} m³ rock for ${round(areaM2, 2)} m² × ${round(input.depthCm, 2)} cm (+${round(input.wastePercent, 1)}% waste).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
