import {
  DISCLAIMER,
  FT3_PER_M3,
  LITERS_PER_M3,
  M_PER_FOOT,
  M_PER_INCH,
  MODEL_NOTE,
  US_GALLONS_PER_M3,
  type LengthUnit,
  type VolumeUnit,
  type WellVolumeResult,
} from './types';

export function round6(n: number): number {
  return Math.round(n * 1e6) / 1e6;
}

export function round4(n: number): number {
  return Math.round(n * 1e4) / 1e4;
}

export function convertLengthToMeters(
  value: number,
  unit: LengthUnit
): number {
  switch (unit) {
    case 'mm':
      return value / 1000;
    case 'cm':
      return value / 100;
    case 'm':
      return value;
    case 'in':
      return value * M_PER_INCH;
    case 'ft':
      return value * M_PER_FOOT;
  }
}

export function convertMetersToLength(
  meters: number,
  unit: LengthUnit
): number {
  switch (unit) {
    case 'mm':
      return meters * 1000;
    case 'cm':
      return meters * 100;
    case 'm':
      return meters;
    case 'in':
      return meters / M_PER_INCH;
    case 'ft':
      return meters / M_PER_FOOT;
  }
}

export function reexpressLength(
  value: number,
  from: LengthUnit,
  to: LengthUnit
): number {
  if (from === to) return value;
  return convertMetersToLength(convertLengthToMeters(value, from), to);
}

export function convertVolume(
  cubicMeters: number,
  unit: VolumeUnit
): number {
  switch (unit) {
    case 'm3':
      return cubicMeters;
    case 'liters':
      return cubicMeters * LITERS_PER_M3;
    case 'us-gallons':
      return cubicMeters * US_GALLONS_PER_M3;
    case 'ft3':
      return cubicMeters * FT3_PER_M3;
  }
}

export function volumeUnitLabel(unit: VolumeUnit): string {
  switch (unit) {
    case 'm3':
      return 'm³';
    case 'liters':
      return 'L';
    case 'us-gallons':
      return 'US gal';
    case 'ft3':
      return 'ft³';
  }
}

export function formatVolume(value: number, unit: VolumeUnit): string {
  if (!Number.isFinite(value)) return '—';
  const abs = Math.abs(value);
  let digits = 4;
  if (abs >= 1000) digits = 2;
  else if (abs >= 100) digits = 3;
  const rounded = Number(value.toFixed(digits));
  return `${rounded} ${volumeUnitLabel(unit)}`;
}

export function calculateCrossSectionArea(diameterMeters: number): number {
  if (!(diameterMeters > 0)) throw new Error('Invalid diameter');
  return Math.PI * (diameterMeters / 2) ** 2;
}

export function calculateWaterColumnHeight(
  totalDepthMeters: number,
  staticWaterDepthMeters: number
): number {
  if (!(totalDepthMeters > 0)) throw new Error('Invalid total depth');
  if (!(staticWaterDepthMeters >= 0)) throw new Error('Invalid static depth');
  if (staticWaterDepthMeters > totalDepthMeters) {
    throw new Error('Static depth exceeds total depth');
  }
  return totalDepthMeters - staticWaterDepthMeters;
}

export function calculateTotalGeometricWellVolume(
  area: number,
  totalDepthMeters: number
): number {
  return area * totalDepthMeters;
}

export function calculateWellWaterVolume(
  area: number,
  waterColumnHeightMeters: number
): number {
  return area * waterColumnHeightMeters;
}

export function calculateThreeWellVolumes(wellVolume: number): number {
  return 3 * wellVolume;
}

export function calculateWellVolume(args: {
  diameter: number;
  diameterUnit: LengthUnit;
  totalDepth: number;
  totalDepthUnit: LengthUnit;
  staticWaterDepth: number;
  staticWaterDepthUnit: LengthUnit;
  resultUnit: VolumeUnit;
}): WellVolumeResult {
  const diameterMeters = convertLengthToMeters(
    args.diameter,
    args.diameterUnit
  );
  const totalDepthMeters = convertLengthToMeters(
    args.totalDepth,
    args.totalDepthUnit
  );
  const staticWaterDepthMeters = convertLengthToMeters(
    args.staticWaterDepth,
    args.staticWaterDepthUnit
  );

  const waterColumnHeightMeters = calculateWaterColumnHeight(
    totalDepthMeters,
    staticWaterDepthMeters
  );
  const crossSectionAreaM2 = calculateCrossSectionArea(diameterMeters);
  const totalGeometricVolumeM3 = calculateTotalGeometricWellVolume(
    crossSectionAreaM2,
    totalDepthMeters
  );
  const wellWaterVolumeM3 = calculateWellWaterVolume(
    crossSectionAreaM2,
    waterColumnHeightMeters
  );
  const threeWellVolumesM3 = calculateThreeWellVolumes(wellWaterVolumeM3);

  return {
    diameterMeters: round6(diameterMeters),
    totalDepthMeters: round6(totalDepthMeters),
    staticWaterDepthMeters: round6(staticWaterDepthMeters),
    waterColumnHeightMeters: round6(waterColumnHeightMeters),
    crossSectionAreaM2: round6(crossSectionAreaM2),
    totalGeometricVolumeM3: round6(totalGeometricVolumeM3),
    wellWaterVolumeM3: round6(wellWaterVolumeM3),
    threeWellVolumesM3: round6(threeWellVolumesM3),
    resultUnit: args.resultUnit,
    wellWaterVolumeDisplay: round4(
      convertVolume(wellWaterVolumeM3, args.resultUnit)
    ),
    threeWellVolumesDisplay: round4(
      convertVolume(threeWellVolumesM3, args.resultUnit)
    ),
    totalGeometricVolumeDisplay: round4(
      convertVolume(totalGeometricVolumeM3, args.resultUnit)
    ),
    liters: round4(convertVolume(wellWaterVolumeM3, 'liters')),
    usGallons: round4(convertVolume(wellWaterVolumeM3, 'us-gallons')),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: WellVolumeResult,
  pageUrl: string
): string {
  const u = result.resultUnit;
  return [
    'Well Volume Calculator — Omega Calculators',
    '',
    `Diameter: ${result.diameterMeters} m`,
    `Total depth: ${result.totalDepthMeters} m`,
    `Static water depth: ${result.staticWaterDepthMeters} m`,
    `Water column height: ${result.waterColumnHeightMeters} m`,
    `Cross-section area: ${result.crossSectionAreaM2} m²`,
    '',
    `Well water volume: ${formatVolume(result.wellWaterVolumeDisplay, u)}`,
    `Three well volumes: ${formatVolume(result.threeWellVolumesDisplay, u)}`,
    `Total geometric well volume: ${formatVolume(result.totalGeometricVolumeDisplay, u)}`,
    `Equivalents (water): ${result.liters} L · ${result.usGallons} US gal`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
