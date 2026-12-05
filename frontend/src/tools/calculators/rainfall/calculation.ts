import {
  AREA_UNITS,
  DEPTH_UNITS,
  DISCLAIMER,
  LENGTH_UNITS,
  MODEL_NOTE,
  VOLUME_UNITS,
  type AreaUnit,
  type DepthUnit,
  type LengthUnit,
  type RainfallResult,
  type VolumeUnit,
} from './types';

export function convertLengthToMeters(
  value: number,
  unit: LengthUnit
): number {
  const row = LENGTH_UNITS.find((u) => u.value === unit);
  return value * (row?.toM ?? 1);
}

export function convertAreaToSquareMeters(
  value: number,
  unit: AreaUnit
): number {
  const row = AREA_UNITS.find((u) => u.value === unit);
  return value * (row?.toM2 ?? 1);
}

export function convertAreaFromSquareMeters(
  m2: number,
  unit: AreaUnit
): number {
  const row = AREA_UNITS.find((u) => u.value === unit);
  return m2 / (row?.toM2 ?? 1);
}

export function convertDepthToMeters(value: number, unit: DepthUnit): number {
  const row = DEPTH_UNITS.find((u) => u.value === unit);
  return value * (row?.toM ?? 1);
}

export function convertDepthFromMeters(
  meters: number,
  unit: DepthUnit
): number {
  const row = DEPTH_UNITS.find((u) => u.value === unit);
  return meters / (row?.toM ?? 1);
}

export function convertVolumeFromCubicMeters(
  m3: number,
  unit: VolumeUnit
): number {
  const row = VOLUME_UNITS.find((u) => u.value === unit);
  return m3 * (row?.fromM3 ?? 1);
}

export function calculateCatchmentAreaM2(
  lengthM: number,
  widthM: number
): number {
  if (!(lengthM > 0) || !(widthM > 0)) {
    throw new Error('Length and width must be positive.');
  }
  return lengthM * widthM;
}

/** V(m³) = d(m) × A(m²). */
export function calculateRainfallVolumeM3(
  depthM: number,
  areaM2: number
): number {
  if (!(depthM >= 0) || !(areaM2 > 0) || !Number.isFinite(depthM + areaM2)) {
    throw new Error('Invalid depth or area for volume.');
  }
  return depthM * areaM2;
}

export function formatNumber(n: number): string {
  if (!Number.isFinite(n)) return '';
  if (n === 0) return '0';
  const abs = Math.abs(n);
  if (abs >= 1e6 || (abs > 0 && abs < 1e-3)) return n.toExponential(4);
  if (abs >= 100) return String(Number(n.toFixed(2)));
  if (abs >= 1) return String(Number(n.toFixed(4)));
  return String(Number(n.toPrecision(5)));
}

export function formatArea(m2: number, unit: AreaUnit): string {
  const v = convertAreaFromSquareMeters(m2, unit);
  const label = AREA_UNITS.find((u) => u.value === unit)?.label ?? unit;
  return `${formatNumber(v)} ${label}`;
}

export function formatDepth(depthM: number, unit: DepthUnit): string {
  const v = convertDepthFromMeters(depthM, unit);
  return `${formatNumber(v)} ${unit}`;
}

export function formatVolume(m3: number, unit: VolumeUnit): string {
  const v = convertVolumeFromCubicMeters(m3, unit);
  const label = VOLUME_UNITS.find((u) => u.value === unit)?.label ?? unit;
  return `${formatNumber(v)} ${label}`;
}

export function generateRainfallResult(params: {
  lengthM: number | null;
  widthM: number | null;
  areaM2: number;
  depthM: number;
  areaUnit: AreaUnit;
  depthUnit: DepthUnit;
  volumeUnit: VolumeUnit;
  areaSource: 'dimensions' | 'direct';
}): RainfallResult {
  const volumeM3 = calculateRainfallVolumeM3(params.depthM, params.areaM2);
  return {
    lengthM: params.lengthM,
    widthM: params.widthM,
    areaM2: params.areaM2,
    depthM: params.depthM,
    volumeM3,
    areaFormatted: formatArea(params.areaM2, params.areaUnit),
    depthFormatted: formatDepth(params.depthM, params.depthUnit),
    volumeFormatted: formatVolume(volumeM3, params.volumeUnit),
    areaSource: params.areaSource,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: RainfallResult,
  pageUrl: string
): string {
  return [
    'Rainfall Calculator',
    `Catchment area: ${result.areaFormatted}`,
    `Rainfall depth: ${result.depthFormatted}`,
    `Volume: ${result.volumeFormatted}`,
    MODEL_NOTE,
    DISCLAIMER,
    pageUrl,
  ].join('\n');
}
