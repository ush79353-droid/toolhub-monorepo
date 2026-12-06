/**
 * Algor mortis teaching model (Glaister-style linear cooling).
 *
 * Hours since death ≈ (98.6 °F − body °F) / f, where f = 1.5 when ambient < 32 °F (0 °C),
 * else 0.75 °F per hour (approximate rates from common forensic teaching texts).
 *
 * Reverse: body °F ≈ 98.6 − hours × f.
 *
 * Min/max spread uses ±15% on the central hour estimate to reflect environmental
 * and individual variability — not a legal interval.
 */

import type {
  DeathSolveMode,
  TempUnit,
  TimeOfDeathInput,
  TimeOfDeathResult,
  TimeUnit,
} from './types';

export const NORMAL_BODY_TEMP_F = 98.6;
export const NORMAL_BODY_TEMP_C = 37;
export const AMBIENT_FREEZING_F = 32;
export const AMBIENT_FREEZING_C = 0;
export const COOLING_RATE_COLD_F = 1.5;
export const COOLING_RATE_WARM_F = 0.75;
export const UNCERTAINTY_FACTOR = 0.15;

export const DISCLAIMER =
  'Rough forensic-education estimate from a simplified algor mortis model only. Real post-mortem intervals depend on clothing, adiposity, air flow, cause of death, and scene handling. Not for legal conclusions, expert testimony, or clinical decisions. Inputs are not stored.';

export const SOURCE_NOTE =
  'Teaching linear cooling (Glaister equation family); 98.6 °F / 37 °C normal core; f = 1.5 below freezing ambient, else 0.75 °F/hr.';

export function tempToF(value: number, unit: TempUnit): number {
  return unit === 'F' ? value : value * (9 / 5) + 32;
}

export function tempFromF(f: number, unit: TempUnit): number {
  return unit === 'F' ? f : ((f - 32) * 5) / 9;
}

export function coolingRateFPerHr(ambientF: number): number {
  return ambientF < AMBIENT_FREEZING_F ? COOLING_RATE_COLD_F : COOLING_RATE_WARM_F;
}

function hoursToDisplay(hours: number, unit: TimeUnit): number {
  return unit === 'hr' ? hours : hours * 60;
}

function displayToHours(value: number, unit: TimeUnit): number {
  return unit === 'hr' ? value : value / 60;
}

export function formatTimeValue(value: number, unit: TimeUnit): string {
  const rounded = unit === 'hr' ? value.toFixed(1) : Math.round(value).toString();
  return `${rounded} ${unit === 'hr' ? 'hr' : 'min'}`;
}

export function formatTemp(value: number, unit: TempUnit): string {
  const rounded =
    unit === 'C' ? value.toFixed(1) : value.toFixed(1);
  return `${rounded} °${unit}`;
}

export function calculateTimeOfDeath(
  input: TimeOfDeathInput,
): TimeOfDeathResult | null {
  const ambient = Number(input.ambientTemperature.trim().replace(/,/g, ''));
  if (!Number.isFinite(ambient)) return null;

  const ambientF = tempToF(ambient, input.tempUnit);
  const f = coolingRateFPerHr(ambientF);

  if (input.mode === 'timeSinceDeath') {
    const body = Number(input.bodyTemperature.trim().replace(/,/g, ''));
    if (!Number.isFinite(body)) return null;
    const bodyF = tempToF(body, input.tempUnit);
    if (bodyF > NORMAL_BODY_TEMP_F + 0.5) return null;

    const hours = (NORMAL_BODY_TEMP_F - bodyF) / f;
    if (!Number.isFinite(hours) || hours < 0) return null;

    const minH = Math.max(0, hours * (1 - UNCERTAINTY_FACTOR));
    const maxH = hours * (1 + UNCERTAINTY_FACTOR);
    const central = hoursToDisplay(hours, input.timeUnit);
    const minT = hoursToDisplay(minH, input.timeUnit);
    const maxT = hoursToDisplay(maxH, input.timeUnit);

    return {
      mode: input.mode,
      timeUnit: input.timeUnit,
      centralTime: central,
      minTime: minT,
      maxTime: maxT,
      formattedCentral: formatTimeValue(central, input.timeUnit),
      formattedMin: formatTimeValue(minT, input.timeUnit),
      formattedMax: formatTimeValue(maxT, input.timeUnit),
      estimatedBodyTempDisplay: null,
      formattedBodyTemp: null,
      coolingRateFPerHr: f,
      disclaimer: DISCLAIMER,
      sourceNote: SOURCE_NOTE,
    };
  }

  const elapsed = Number(input.elapsedTime.trim().replace(/,/g, ''));
  if (!Number.isFinite(elapsed) || elapsed < 0) return null;
  const hours = displayToHours(elapsed, input.timeUnit);
  const bodyF = NORMAL_BODY_TEMP_F - hours * f;
  const bodyDisplay = tempFromF(bodyF, input.tempUnit);

  return {
    mode: input.mode,
    timeUnit: input.timeUnit,
    centralTime: elapsed,
    minTime: elapsed * (1 - UNCERTAINTY_FACTOR),
    maxTime: elapsed * (1 + UNCERTAINTY_FACTOR),
    formattedCentral: formatTimeValue(elapsed, input.timeUnit),
    formattedMin: formatTimeValue(elapsed * (1 - UNCERTAINTY_FACTOR), input.timeUnit),
    formattedMax: formatTimeValue(elapsed * (1 + UNCERTAINTY_FACTOR), input.timeUnit),
    estimatedBodyTempDisplay: bodyDisplay,
    formattedBodyTemp: formatTemp(bodyDisplay, input.tempUnit),
    coolingRateFPerHr: f,
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}

export function convertTempDisplay(
  raw: string,
  from: TempUnit,
  to: TempUnit,
): string {
  const n = Number(raw.trim().replace(/,/g, ''));
  if (raw.trim() === '' || !Number.isFinite(n)) return raw;
  if (from === to) return raw;
  const f = tempToF(n, from);
  const converted = tempFromF(f, to);
  return converted.toFixed(1);
}

export function modeLabel(mode: DeathSolveMode): string {
  return mode === 'timeSinceDeath'
    ? 'Estimate hours since death'
    : 'Estimate body temperature after elapsed time';
}