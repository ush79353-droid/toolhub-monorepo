/**
 * Dew Point — Magnus–Tetens three-variable psychrometric solve.
 */

import {
  DISCLAIMER,
  MAGNUS_A,
  MAGNUS_B,
  MODEL_NOTE,
  type DewPointResult,
  type SolveTarget,
  type TempUnit,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

export function celsiusToFahrenheit(c: number): number {
  return (c * 9) / 5 + 32;
}

export function fahrenheitToCelsius(f: number): number {
  return ((f - 32) * 5) / 9;
}

export function convertTemperature(
  value: number,
  from: TempUnit,
  to: TempUnit,
): number {
  if (from === to) return value;
  return from === 'C'
    ? celsiusToFahrenheit(value)
    : fahrenheitToCelsius(value);
}

export function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

export function roundHumidity(n: number): number {
  return Math.round(n * 10) / 10;
}

/** γ for dew-point from T and RH (both °C / %). */
export function magnusGammaFromTempHumidity(
  airTempC: number,
  rhPercent: number,
): number {
  const a = MAGNUS_A;
  const b = MAGNUS_B;
  return Math.log(rhPercent / 100) + (a * airTempC) / (b + airTempC);
}

export function calculateDewPointC(
  airTempC: number,
  rhPercent: number,
): number {
  if (!(rhPercent > 0) || rhPercent > 100) {
    throw new Error('Relative humidity must be between 0% (exclusive) and 100%.');
  }
  const a = MAGNUS_A;
  const b = MAGNUS_B;
  const gamma = magnusGammaFromTempHumidity(airTempC, rhPercent);
  const denom = a - gamma;
  if (!Number.isFinite(denom) || Math.abs(denom) < 1e-12) {
    throw new Error('Unable to compute dew point for these inputs.');
  }
  const td = (b * gamma) / denom;
  if (!Number.isFinite(td)) {
    throw new Error('Unable to compute dew point for these inputs.');
  }
  return td;
}

export function calculateRelativeHumidityPercent(
  airTempC: number,
  dewPointC: number,
): number {
  if (dewPointC > airTempC + 1e-6) {
    throw new Error('Dew point cannot exceed air temperature.');
  }
  const a = MAGNUS_A;
  const b = MAGNUS_B;
  const rh =
    100 *
    Math.exp(
      (a * dewPointC) / (b + dewPointC) - (a * airTempC) / (b + airTempC),
    );
  if (!Number.isFinite(rh)) {
    throw new Error('Unable to compute relative humidity for these inputs.');
  }
  return Math.min(100, Math.max(0, rh));
}

/**
 * Solve air temperature (°C) from RH and dew point.
 * From RH = 100·exp[(a·Td)/(b+Td) − (a·T)/(b+T)]:
 * α = (a·Td)/(b+Td) − ln(RH/100);  T = (b·α)/(a − α).
 */
export function calculateAirTemperatureC(
  rhPercent: number,
  dewPointC: number,
): number {
  if (!(rhPercent > 0) || rhPercent > 100) {
    throw new Error('Relative humidity must be between 0% (exclusive) and 100%.');
  }
  const a = MAGNUS_A;
  const b = MAGNUS_B;
  const alpha =
    (a * dewPointC) / (b + dewPointC) - Math.log(rhPercent / 100);
  const denom = a - alpha;
  if (!Number.isFinite(denom) || Math.abs(denom) < 1e-12) {
    throw new Error('Unable to compute air temperature for these inputs.');
  }
  const t = (b * alpha) / denom;
  if (!Number.isFinite(t)) {
    throw new Error('Unable to compute air temperature for these inputs.');
  }
  if (dewPointC > t + 1e-3) {
    throw new Error('Inputs imply dew point above air temperature.');
  }
  return t;
}

export function getDewPointDifferenceC(
  airTempC: number,
  dewPointC: number,
): number {
  return airTempC - dewPointC;
}

function formatTemp(value: number, unit: TempUnit): string {
  return `${round1(value)}${unit === 'C' ? '°C' : '°F'}`;
}

function buildResult(args: {
  target: SolveTarget;
  airTempC: number;
  humidity: number;
  dewPointC: number;
  airUnit: TempUnit;
  dewUnit: TempUnit;
}): DewPointResult {
  const airTempDisplay = convertTemperature(args.airTempC, 'C', args.airUnit);
  const dewPointDisplay = convertTemperature(
    args.dewPointC,
    'C',
    args.dewUnit,
  );
  const humidity = roundHumidity(args.humidity);

  let primaryFormatted: string;
  let explanation: string;
  let formulaNote: string;

  if (args.target === 'dew-point') {
    primaryFormatted = formatTemp(dewPointDisplay, args.dewUnit);
    explanation = `Dew point ${primaryFormatted} from ${formatTemp(airTempDisplay, args.airUnit)} at ${humidity}% RH.`;
    formulaNote =
      'Td = (b·γ)/(a−γ) with γ = ln(RH/100)+(a·T)/(b+T); T in °C.';
  } else if (args.target === 'humidity') {
    primaryFormatted = `${humidity}%`;
    explanation = `Relative humidity ${primaryFormatted} from ${formatTemp(airTempDisplay, args.airUnit)} and dew point ${formatTemp(dewPointDisplay, args.dewUnit)}.`;
    formulaNote =
      'RH = 100·exp[(a·Td)/(b+Td)−(a·T)/(b+T)]; temperatures in °C.';
  } else {
    primaryFormatted = formatTemp(airTempDisplay, args.airUnit);
    explanation = `Air temperature ${primaryFormatted} from dew point ${formatTemp(dewPointDisplay, args.dewUnit)} at ${humidity}% RH.`;
    formulaNote =
      'T = (b·α)/(a−α) with α = (a·Td)/(b+Td)−ln(RH/100); Td in °C.';
  }

  return {
    target: args.target,
    airTempC: round1(args.airTempC),
    airTempDisplay: round1(airTempDisplay),
    airUnit: args.airUnit,
    humidity,
    dewPointC: round1(args.dewPointC),
    dewPointDisplay: round1(dewPointDisplay),
    dewUnit: args.dewUnit,
    primaryFormatted,
    summaryText: `Result: ${primaryFormatted}`,
    explanation,
    formulaNote,
  };
}

export type DetectedSolve =
  | { ok: true; target: SolveTarget }
  | { ok: false; error: string };

export function detectSolveTarget(filled: {
  air: boolean;
  humidity: boolean;
  dew: boolean;
}): DetectedSolve {
  const count =
    Number(filled.air) + Number(filled.humidity) + Number(filled.dew);
  if (count < 2) {
    return {
      ok: false,
      error: 'Enter exactly two of the three variables.',
    };
  }
  if (count > 2) {
    return {
      ok: false,
      error: 'Leave one field empty so the calculator knows what to solve for.',
    };
  }
  if (filled.air && filled.humidity) {
    return { ok: true, target: 'dew-point' };
  }
  if (filled.air && filled.dew) {
    return { ok: true, target: 'humidity' };
  }
  return { ok: true, target: 'air-temp' };
}

export function solveDewPointTrio(args: {
  airTemp: number | null;
  airUnit: TempUnit;
  humidity: number | null;
  dewPoint: number | null;
  dewUnit: TempUnit;
}): DewPointResult {
  const filled = {
    air: args.airTemp != null,
    humidity: args.humidity != null,
    dew: args.dewPoint != null,
  };
  const detected = detectSolveTarget(filled);
  if (!detected.ok) {
    throw new Error(detected.error);
  }

  if (detected.target === 'dew-point') {
    const airC = convertTemperature(args.airTemp!, args.airUnit, 'C');
    const rh = args.humidity!;
    const dewC = calculateDewPointC(airC, rh);
    return buildResult({
      target: 'dew-point',
      airTempC: airC,
      humidity: rh,
      dewPointC: dewC,
      airUnit: args.airUnit,
      dewUnit: args.dewUnit,
    });
  }

  if (detected.target === 'humidity') {
    const airC = convertTemperature(args.airTemp!, args.airUnit, 'C');
    const dewC = convertTemperature(args.dewPoint!, args.dewUnit, 'C');
    const rh = calculateRelativeHumidityPercent(airC, dewC);
    return buildResult({
      target: 'humidity',
      airTempC: airC,
      humidity: rh,
      dewPointC: dewC,
      airUnit: args.airUnit,
      dewUnit: args.dewUnit,
    });
  }

  const dewC = convertTemperature(args.dewPoint!, args.dewUnit, 'C');
  const rh = args.humidity!;
  const airC = calculateAirTemperatureC(rh, dewC);
  return buildResult({
    target: 'air-temp',
    airTempC: airC,
    humidity: rh,
    dewPointC: dewC,
    airUnit: args.airUnit,
    dewUnit: args.dewUnit,
  });
}

export function formatResultSummary(
  result: DewPointResult,
  pageUrl: string,
): string {
  return [
    result.summaryText,
    result.explanation,
    `Air: ${formatTemp(result.airTempDisplay, result.airUnit)}`,
    `RH: ${result.humidity}%`,
    `Dew point: ${formatTemp(result.dewPointDisplay, result.dewUnit)}`,
    result.formulaNote,
    pageUrl,
  ].join('\n');
}

export function convertFieldTemp(
  raw: string,
  from: TempUnit,
  to: TempUnit,
): string {
  if (from === to || raw.trim() === '') return raw;
  const n = Number(raw);
  if (!Number.isFinite(n)) return raw;
  return String(round1(convertTemperature(n, from, to)));
}
