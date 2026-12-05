import {
  DISCLAIMER,
  MODEL_NOTE,
  PRECIP_UNITS,
  RATIO_PRESETS,
  type PrecipUnit,
  type RainToSnowResult,
  type RatioPreset,
  type SnowUnit,
} from './types';

export function convertPrecipToMillimeters(
  value: number,
  unit: PrecipUnit
): number {
  const row = PRECIP_UNITS.find((u) => u.value === unit);
  return value * (row?.toMm ?? 1);
}

export function convertSnowFromMillimeters(
  mm: number,
  unit: SnowUnit
): number {
  const row = PRECIP_UNITS.find((u) => u.value === unit);
  return mm / (row?.toMm ?? 1);
}

export function resolveRatio(
  preset: RatioPreset,
  customRatio: number | null
): number | null {
  const row = RATIO_PRESETS.find((p) => p.value === preset);
  if (!row) return null;
  if (row.ratio != null) return row.ratio;
  return customRatio;
}

/** S(mm) = P(mm) × R */
export function calculateSnowfallMm(
  precipMm: number,
  ratio: number
): number {
  if (!(precipMm >= 0) || !(ratio > 0) || !Number.isFinite(precipMm + ratio)) {
    throw new Error('Invalid precipitation or ratio.');
  }
  return precipMm * ratio;
}

export function formatNumber(n: number): string {
  if (!Number.isFinite(n)) return '';
  if (n === 0) return '0';
  const abs = Math.abs(n);
  if (abs >= 100) return String(Number(n.toFixed(2)));
  if (abs >= 1) return String(Number(n.toFixed(4)));
  return String(Number(n.toPrecision(5)));
}

export function generateRainToSnowResult(params: {
  precip: number;
  precipUnit: PrecipUnit;
  ratio: number;
  snowUnit: SnowUnit;
}): RainToSnowResult {
  const precipMm = convertPrecipToMillimeters(
    params.precip,
    params.precipUnit
  );
  const snowMm = calculateSnowfallMm(precipMm, params.ratio);
  const snowInUnit = convertSnowFromMillimeters(snowMm, params.snowUnit);
  return {
    precipMm,
    ratio: params.ratio,
    snowMm,
    snowInUnit,
    precipFormatted: `${formatNumber(params.precip)} ${params.precipUnit}`,
    snowFormatted: `${formatNumber(snowInUnit)} ${params.snowUnit}`,
    ratioFormatted: `${params.ratio}:1`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: RainToSnowResult,
  pageUrl: string
): string {
  return [
    'Rain to Snow Calculator',
    `Liquid-equivalent: ${result.precipFormatted}`,
    `Snow-to-liquid ratio: ${result.ratioFormatted}`,
    `Estimated snow: ${result.snowFormatted}`,
    MODEL_NOTE,
    DISCLAIMER,
    pageUrl,
  ].join('\n');
}
