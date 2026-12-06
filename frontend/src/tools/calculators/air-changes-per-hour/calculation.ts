/**
 * Air changes per hour (ACH).
 *
 * ACH = Q_hourly / V
 * where V = floor area × ceiling height, and Q_hourly is airflow converted to
 * volume per hour.
 *
 * Imperial CFM form (Omni / common HVAC worksheet):
 *   ACH = (CFM × 60) / (area_ft² × height_ft)
 *
 * Metric m³/min form:
 *   ACH = (m³/min × 60) / (area_m² × height_m)
 *
 * Sources:
 * - Omni Calculator — Air Changes per Hour
 *   https://www.omnicalculator.com/construction/air-changes-per-hour
 *
 * Educational ventilation worksheet only — not an air-quality certification.
 */

import type {
  AchResult,
  AreaUnit,
  LengthUnit,
  TimeUnit,
  VolumeUnit,
} from './types';

export const M_PER_FT = 0.3048;
export const SQM_PER_SQFT = 0.09290304;
export const M3_PER_FT3 = 0.028316846592;

export const SOURCE_NOTE =
  'ACH = hourly airflow ÷ room volume. Volume = area × height. Convert airflow to volume/hour before dividing (e.g. CFM×60 or m³/min×60).';

export const DISCLAIMER =
  'Educational ventilation worksheet only. ACH does not certify air quality, filtration, or code compliance. Use design documents and local standards for real systems.';

export function areaToSqM(value: number, unit: AreaUnit): number {
  return unit === 'sqft' ? value * SQM_PER_SQFT : value;
}

export function lengthToM(value: number, unit: LengthUnit): number {
  return unit === 'ft' ? value * M_PER_FT : value;
}

export function volumeToM3(value: number, unit: VolumeUnit): number {
  return unit === 'ft3' ? value * M3_PER_FT3 : value;
}

export function airflowToM3PerHour(
  airflow: number,
  volumeUnit: VolumeUnit,
  timeUnit: TimeUnit,
): number {
  const perTime = volumeToM3(airflow, volumeUnit);
  if (timeUnit === 'h') return perTime;
  if (timeUnit === 'min') return perTime * 60;
  if (timeUnit === 's') return perTime * 3600;
  throw new Error('Invalid time unit');
}

export function roomVolumeM3(areaSqM: number, heightM: number): number {
  return areaSqM * heightM;
}

export function calculateAchFromM3(
  airflowM3PerHour: number,
  volumeM3: number,
): number {
  if (!(volumeM3 > 0)) throw new Error('Volume must be positive');
  return airflowM3PerHour / volumeM3;
}

/** Imperial CFM shortcut used in Omni article examples. */
export function calculateAchFromCfm(
  cfm: number,
  areaSqFt: number,
  heightFt: number,
): number {
  const volume = areaSqFt * heightFt;
  if (!(volume > 0)) throw new Error('Volume must be positive');
  return (cfm * 60) / volume;
}

export function roundAch(ach: number): number {
  return Math.round(ach * 1000) / 1000;
}

export function formatAch(ach: number): string {
  const r = roundAch(ach);
  if (Number.isInteger(r)) return String(r);
  return String(r)
    .replace(/(\.\d*?[1-9])0+$/, '$1')
    .replace(/\.0+$/, '');
}

export function calculateAirChangesPerHour(input: {
  area: number;
  areaUnit: AreaUnit;
  height: number;
  heightUnit: LengthUnit;
  airflow: number;
  volumeUnit: VolumeUnit;
  timeUnit: TimeUnit;
}): AchResult {
  if (
    !Number.isFinite(input.area) ||
    input.area <= 0 ||
    !Number.isFinite(input.height) ||
    input.height <= 0 ||
    !Number.isFinite(input.airflow) ||
    input.airflow < 0
  ) {
    throw new Error('Invalid ACH inputs');
  }

  const areaSqM = areaToSqM(input.area, input.areaUnit);
  const heightM = lengthToM(input.height, input.heightUnit);
  const volumeCubicMeters = roomVolumeM3(areaSqM, heightM);
  const airflowM3PerHour = airflowToM3PerHour(
    input.airflow,
    input.volumeUnit,
    input.timeUnit,
  );
  const ach = calculateAchFromM3(airflowM3PerHour, volumeCubicMeters);

  return {
    volumeCubicMeters: Math.round(volumeCubicMeters * 1000) / 1000,
    airflowM3PerHour: Math.round(airflowM3PerHour * 1000) / 1000,
    ach: roundAch(ach),
    formattedAch: formatAch(ach),
    interpretation: `Room volume ≈ ${formatAch(volumeCubicMeters)} m³ with hourly airflow ≈ ${formatAch(airflowM3PerHour)} m³/h → ACH ≈ ${formatAch(ach)}.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
