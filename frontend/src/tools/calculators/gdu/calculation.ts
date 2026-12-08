/**
 * Omni Growing Degree Units (GDU).
 * gdu = (min(max_temp, max_crop_temp) + max(min_temp, base_temp)) / 2 − base_temp
 * Celsius defaults: base 10°C, max crop 30°C.
 * Fahrenheit parallel: base 50°F, max crop 86°F.
 * https://www.omnicalculator.com/biology/gdu
 */

import type { GduResult, GduTempUnit } from './types';

export const DEFAULT_BASE_C = 10;
export const DEFAULT_MAX_CROP_C = 30;
export const DEFAULT_BASE_F = 50;
export const DEFAULT_MAX_CROP_F = 86;

export const SOURCE_NOTE =
  'Omni GDU: (min(Tmax, TcropMax) + max(Tmin, Tbase)) / 2 − Tbase (°C-days or °F-days).';

export const DISCLAIMER =
  'Agronomic estimate only — crop base/ceiling temperatures vary by species and region.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateGdu(input: {
  unit: GduTempUnit;
  maxCropTemp: number;
  baseTemp: number;
  maxTemp: number;
  minTemp: number;
}): GduResult {
  const { unit, maxCropTemp, baseTemp, maxTemp, minTemp } = input;
  for (const [label, v] of [
    ['Maximum growing temperature', maxCropTemp],
    ['Base temperature', baseTemp],
    ['Daily maximum temperature', maxTemp],
    ['Daily minimum temperature', minTemp],
  ] as const) {
    if (!Number.isFinite(v)) {
      throw new Error(`${label} must be a finite number.`);
    }
  }
  if (minTemp > maxTemp) {
    throw new Error('Daily minimum cannot exceed daily maximum temperature.');
  }
  if (baseTemp >= maxCropTemp) {
    throw new Error('Base temperature must be below maximum growing temperature.');
  }

  const gdu =
    (Math.min(maxTemp, maxCropTemp) + Math.max(minTemp, baseTemp)) / 2 -
    baseTemp;

  const unitLabel = unit === 'C' ? '°C-days' : '°F-days';
  return {
    unit,
    gdu: round(gdu, 4),
    interpretation: `Growing degree units ≈ ${round(gdu, 2)} ${unitLabel} for this day.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function defaultsForUnit(unit: GduTempUnit): {
  maxCropTemp: string;
  baseTemp: string;
} {
  if (unit === 'F') {
    return {
      maxCropTemp: String(DEFAULT_MAX_CROP_F),
      baseTemp: String(DEFAULT_BASE_F),
    };
  }
  return {
    maxCropTemp: String(DEFAULT_MAX_CROP_C),
    baseTemp: String(DEFAULT_BASE_C),
  };
}
