/**
 * Pipe volume (Omni Pipe Volume Calculator).
 * V = π (d/2)² L  (inner diameter)
 * liters = cm³ / 1000; mass = volume_m³ × density (default water 997 kg/m³)
 * FAQ: d=15 cm, L=600 cm → V≈0.10603 m³ ≈ 106.03 L, mass≈105.71 kg
 * Source: https://www.omnicalculator.com/construction/pipe-volume
 */

import type { PipeVolumeResult } from './types';

export const SOURCE_NOTE =
  'Omni pipe volume: V=πr²L with inner diameter; mass=V×997 kg/m³ (editable).';

export const DISCLAIMER =
  'Educational capacity estimate. Use true inner diameter, not nominal OD.';

export const DEFAULT_DENSITY_KG_M3 = 997;

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculatePipeVolume(input: {
  innerDiameterCm: number;
  lengthCm: number;
  densityKgM3?: number;
}): PipeVolumeResult {
  const { innerDiameterCm, lengthCm } = input;
  if (!(innerDiameterCm > 0) || !(lengthCm > 0)) {
    throw new Error('Diameter and length must be positive.');
  }
  const density = input.densityKgM3 ?? DEFAULT_DENSITY_KG_M3;
  if (!(density > 0)) throw new Error('Density must be positive.');

  const r = innerDiameterCm / 2;
  const volumeCm3 = Math.PI * r * r * lengthCm;
  const volumeL = volumeCm3 / 1000;
  const volumeM3 = volumeL / 1000;
  const massKg = volumeM3 * density;

  return {
    innerDiameterCm: round(innerDiameterCm, 6),
    lengthCm: round(lengthCm, 6),
    volumeL: round(volumeL, 6),
    volumeM3: round(volumeM3, 8),
    densityKgM3: round(density, 4),
    massKg: round(massKg, 4),
    interpretation: `${round(volumeL, 3)} L · ${round(massKg, 2)} kg @ ${density} kg/m³.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
