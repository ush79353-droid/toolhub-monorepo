/**
 * Snow load on roof (Omni + NBC 2020 Part 9).
 * snow load (kPa) = thickness_m × density × g / 1000
 * roof area = L×W / cos(pitch)
 * weight kg = load_kPa × area × (1000/g)
 * Max roof load (Part 9): max(0.55×Ss×Cw×Cs×Is + Sr, 1 kPa)
 * Snow densities: Omni snow-load table.
 * Sources:
 * - https://www.omnicalculator.com/construction/snow-load
 * - NBC 2020 9.4.2.2; Table C-2 Ss/Sr
 */

import type { SnowLoadResult, SnowType } from './types';

export const G = 9.80665;

export const SNOW_DENSITIES_KG_M3: Record<SnowType, number> = {
  fresh: 60,
  dampFresh: 110,
  settled: 250,
  windPacked: 375,
  veryWet: 750,
  ice: 917,
};

export const SNOW_TYPE_LABELS: Record<SnowType, string> = {
  fresh: 'Fresh snow',
  dampFresh: 'Damp fresh snow',
  settled: 'Settled snow',
  windPacked: 'Wind-packed snow',
  veryWet: 'Very wet snow',
  ice: 'Ice',
};

export const SOURCE_NOTE =
  'Omni densities; NBC 2020 Part 9 S=max(0.55·Ss·Cw·Cs·Is+Sr, 1 kPa).';

export const DISCLAIMER =
  'Educational approximation only — not a structural design. Remove ice buildup; when in doubt, shovel.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function pitchDegFromX12(x12: number): number {
  return (Math.atan(x12 / 12) * 180) / Math.PI;
}

export function calculateSnowLoad(input: {
  lengthM: number;
  widthM: number;
  pitchX12: number;
  coverCm: number;
  snowType: SnowType;
  ssKpa: number;
  srKpa: number;
  cw?: number;
  cs?: number;
  importanceIs?: number;
}): SnowLoadResult {
  const {
    lengthM,
    widthM,
    pitchX12,
    coverCm,
    snowType,
    ssKpa,
    srKpa,
  } = input;
  if (!(lengthM > 0) || !(widthM > 0)) {
    throw new Error('Roof length and width must be positive.');
  }
  if (pitchX12 < 0) throw new Error('Pitch x:12 must be ≥ 0.');
  if (!(coverCm >= 0)) throw new Error('Snow cover must be ≥ 0.');
  if (!(ssKpa >= 0) || !(srKpa >= 0)) {
    throw new Error('Ground snow loads must be non-negative.');
  }

  const cw = input.cw ?? 1;
  const cs = input.cs ?? 1;
  const importanceIs = input.importanceIs ?? 1;
  if (!(cw > 0) || !(cs > 0) || !(importanceIs > 0)) {
    throw new Error('Advanced factors must be positive.');
  }

  const pitchDeg = pitchDegFromX12(pitchX12);
  const pitchRad = (pitchDeg * Math.PI) / 180;
  const cosPitch = Math.cos(pitchRad);
  if (cosPitch <= 1e-9) throw new Error('Roof pitch is too steep.');

  const roofAreaM2 = (lengthM * widthM) / cosPitch;
  const densityKgM3 = SNOW_DENSITIES_KG_M3[snowType];
  const thicknessM = coverCm / 100;
  const snowLoadKpa = (thicknessM * densityKgM3 * G) / 1000;
  const totalSnowWeightKg = snowLoadKpa * roofAreaM2 * (1000 / G);

  // NBC 2020 9.4.2.2 with optional Omni-style modifiers on Ss term
  const maxLoadKpa = Math.max(
    0.55 * ssKpa * cw * cs * importanceIs + srKpa,
    1,
  );
  const maxCoverCm =
    densityKgM3 > 0 ? ((maxLoadKpa * 1000) / (densityKgM3 * G)) * 100 : 0;
  const maxWeightKg = maxLoadKpa * roofAreaM2 * (1000 / G);
  const shouldShovel = snowLoadKpa > maxLoadKpa;

  return {
    pitchDeg: round(pitchDeg, 4),
    roofAreaM2: round(roofAreaM2, 6),
    densityKgM3,
    snowLoadKpa: round(snowLoadKpa, 6),
    totalSnowWeightKg: round(totalSnowWeightKg, 2),
    ssKpa,
    srKpa,
    maxLoadKpa: round(maxLoadKpa, 6),
    maxCoverCm: round(maxCoverCm, 4),
    maxWeightKg: round(maxWeightKg, 2),
    shouldShovel,
    interpretation: shouldShovel
      ? `Snow load ${round(snowLoadKpa, 3)} kPa exceeds max ${round(maxLoadKpa, 3)} kPa — shovel soon.`
      : `Snow load ${round(snowLoadKpa, 3)} kPa under max ${round(maxLoadKpa, 3)} kPa for this location.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
