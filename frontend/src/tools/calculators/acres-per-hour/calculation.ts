/**
 * Acres / hectares per hour from implement width × ground speed × (1 − overlap).
 * Omni: APS = tw × ts × (1 − o) in consistent SI units (m²/s), then time = area / APS.
 * Sources:
 * - https://www.omnicalculator.com/biology/acres-per-hour
 */

import type {
  AreaRateUnit,
  PlotAreaUnit,
  SpeedUnit,
  TimeUnit,
  WidthUnit,
} from './types';
import type { AcresPerHourResult } from './types';

export const SOURCE_NOTE =
  'Omni acres-per-hour: rate = width × speed × (1 − overlap); time = plot ÷ rate.';

export const DISCLAIMER =
  'Estimate only — field shape, turns, and obstacles change real finish time. Best for large rectangular plots.';

export const M2_PER_ACRE = 4046.8564224;
export const M2_PER_HA = 10_000;
export const M2_PER_ARE = 100;
export const M2_PER_KM2 = 1_000_000;

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function widthToMeters(value: number, unit: WidthUnit): number {
  switch (unit) {
    case 'mm':
      return value / 1000;
    case 'cm':
      return value / 100;
    case 'm':
      return value;
    case 'in':
      return value * 0.0254;
    case 'ft':
      return value * 0.3048;
  }
}

export function speedToMetersPerSecond(value: number, unit: SpeedUnit): number {
  switch (unit) {
    case 'km/h':
      return value / 3.6;
    case 'mph':
      return value * 0.44704;
    case 'm/s':
      return value;
    case 'ft/s':
      return value * 0.3048;
  }
}

export function areaToSquareMeters(value: number, unit: PlotAreaUnit): number {
  switch (unit) {
    case 'm2':
      return value;
    case 'ha':
      return value * M2_PER_HA;
    case 'ac':
      return value * M2_PER_ACRE;
    case 'are':
      return value * M2_PER_ARE;
    case 'km2':
      return value * M2_PER_KM2;
  }
}

export function squareMetersPerHourToRate(
  m2PerHour: number,
  unit: AreaRateUnit,
): number {
  switch (unit) {
    case 'm2/hr':
      return m2PerHour;
    case 'ha/hr':
      return m2PerHour / M2_PER_HA;
    case 'ac/hr':
      return m2PerHour / M2_PER_ACRE;
    case 'km2/hr':
      return m2PerHour / M2_PER_KM2;
  }
}

export function hoursToDisplay(hours: number, unit: TimeUnit): number {
  return unit === 'min' ? hours * 60 : hours;
}

export function calculateAcresPerHour(input: {
  width: number;
  widthUnit: WidthUnit;
  speed: number;
  speedUnit: SpeedUnit;
  overlapFraction: number;
  areaRateUnit: AreaRateUnit;
  plotArea?: number | null;
  plotAreaUnit: PlotAreaUnit;
  timeUnit: TimeUnit;
}): AcresPerHourResult {
  const { width, speed, overlapFraction } = input;
  if (!(width > 0)) throw new Error('Tool width must be positive.');
  if (!(speed > 0)) throw new Error('Speed must be positive.');
  if (!(overlapFraction >= 0) || !(overlapFraction < 1)) {
    throw new Error('Overlap must be ≥ 0% and < 100%.');
  }

  const widthM = widthToMeters(width, input.widthUnit);
  const speedMs = speedToMetersPerSecond(speed, input.speedUnit);
  const areaPerSecondM2 = widthM * speedMs * (1 - overlapFraction);
  if (!(areaPerSecondM2 > 0) || !Number.isFinite(areaPerSecondM2)) {
    throw new Error('Could not compute a finite area rate.');
  }

  const areaPerHourM2 = areaPerSecondM2 * 3600;
  const areaRateDisplay = squareMetersPerHourToRate(
    areaPerHourM2,
    input.areaRateUnit,
  );

  let timeHours: number | null = null;
  let timeDisplay: number | null = null;
  if (
    input.plotArea != null &&
    Number.isFinite(input.plotArea) &&
    input.plotArea > 0
  ) {
    const plotM2 = areaToSquareMeters(input.plotArea, input.plotAreaUnit);
    timeHours = plotM2 / areaPerSecondM2 / 3600;
    timeDisplay = hoursToDisplay(timeHours, input.timeUnit);
  }

  const rateRounded = round(areaRateDisplay, 6);
  const interpretation =
    timeDisplay != null && timeHours != null
      ? `About ${rateRounded} ${input.areaRateUnit}; finish in ≈ ${round(timeDisplay, 4)} ${input.timeUnit === 'min' ? 'min' : 'hr'}.`
      : `About ${rateRounded} ${input.areaRateUnit} at ${(overlapFraction * 100).toFixed(0)}% overlap.`;

  return {
    areaPerSecondM2,
    areaPerHourM2,
    areaRateDisplay: rateRounded,
    areaRateUnit: input.areaRateUnit,
    timeHours: timeHours == null ? null : round(timeHours, 8),
    timeDisplay: timeDisplay == null ? null : round(timeDisplay, 6),
    timeUnit: input.timeUnit,
    overlapFraction,
    interpretation,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
