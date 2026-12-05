import {
  DISCLAIMER,
  MAX_TEMP_C,
  MAX_TEMP_F,
  MIN_WIND_KMH,
  MIN_WIND_MPH,
  MODEL_NOTE,
  WIND_PRESETS,
  type TempUnit,
  type WindChillResult,
  type WindPreset,
  type WindUnit,
} from './types';

const MPH_PER_KMH = 0.62137119223733;
const KMH_PER_MPH = 1.609344;
const KMH_PER_MS = 3.6;
const KMH_PER_KT = 1.852;

export function convertTemperature(
  value: number,
  from: TempUnit,
  to: TempUnit
): number {
  if (from === to) return value;
  if (from === 'C' && to === 'F') return (value * 9) / 5 + 32;
  return ((value - 32) * 5) / 9;
}

export function convertWindSpeed(
  value: number,
  from: WindUnit,
  to: WindUnit
): number {
  if (from === to) return value;
  const kmh = windToKmh(value, from);
  return windFromKmh(kmh, to);
}

export function windToKmh(value: number, unit: WindUnit): number {
  switch (unit) {
    case 'kmh':
      return value;
    case 'mph':
      return value * KMH_PER_MPH;
    case 'ms':
      return value * KMH_PER_MS;
    case 'kt':
      return value * KMH_PER_KT;
  }
}

export function windFromKmh(kmh: number, unit: WindUnit): number {
  switch (unit) {
    case 'kmh':
      return kmh;
    case 'mph':
      return kmh * MPH_PER_KMH;
    case 'ms':
      return kmh / KMH_PER_MS;
    case 'kt':
      return kmh / KMH_PER_KT;
  }
}

export function getWindSpeedPreset(
  preset: WindPreset,
  unit: WindUnit
): number | null {
  const row = WIND_PRESETS.find((p) => p.value === preset);
  if (!row || row.kmh == null) return null;
  return windFromKmh(row.kmh, unit);
}

/** WCT (°C) with T in °C and V in km/h. */
export function calculateWindChillCelsius(T: number, V_kmh: number): number {
  if (!Number.isFinite(T + V_kmh) || V_kmh < 0) {
    throw new Error('Invalid Celsius wind chill inputs.');
  }
  const v16 = Math.pow(V_kmh, 0.16);
  return 13.12 + 0.6215 * T - 11.37 * v16 + 0.3965 * T * v16;
}

/** WCT (°F) with T in °F and V in mph. */
export function calculateWindChillFahrenheit(T: number, V_mph: number): number {
  if (!Number.isFinite(T + V_mph) || V_mph < 0) {
    throw new Error('Invalid Fahrenheit wind chill inputs.');
  }
  const v16 = Math.pow(V_mph, 0.16);
  return 35.74 + 0.6215 * T - 35.75 * v16 + 0.4275 * T * v16;
}

export function isWindChillFormulaApplicable(
  tempC: number,
  windKmh: number
): boolean {
  return tempC <= MAX_TEMP_C && windKmh > MIN_WIND_KMH;
}

export function getApplicabilityMessage(
  tempC: number,
  windKmh: number
): string {
  const reasons: string[] = [];
  if (tempC > MAX_TEMP_C) {
    reasons.push(
      `air temperature is above ${MAX_TEMP_C} °C (${MAX_TEMP_F} °F)`
    );
  }
  if (!(windKmh > MIN_WIND_KMH)) {
    reasons.push(
      `wind speed is not above ${MIN_WIND_KMH} km/h (${MIN_WIND_MPH} mph)`
    );
  }
  if (reasons.length === 0) {
    return 'Inputs are within the standard North American wind chill model range.';
  }
  return `The standard wind chill formula is not applicable because ${reasons.join(' and ')}. Showing actual air temperature and wind speed only—no extrapolated wind chill.`;
}

export function calculateWindChill(
  temp: number,
  tempUnit: TempUnit,
  wind: number,
  windUnit: WindUnit
): number {
  if (tempUnit === 'C') {
    const kmh = windToKmh(wind, windUnit);
    return calculateWindChillCelsius(temp, kmh);
  }
  const mph = convertWindSpeed(wind, windUnit, 'mph');
  return calculateWindChillFahrenheit(temp, mph);
}

export function getWindChillDifference(
  airTemp: number,
  windChill: number
): number {
  return airTemp - windChill;
}

export function formatNumber(n: number): string {
  if (!Number.isFinite(n)) return '';
  if (n === 0) return '0';
  return String(Number(n.toFixed(1)));
}

function tempSuffix(unit: TempUnit): string {
  return unit === 'C' ? '°C' : '°F';
}

function windSuffix(unit: WindUnit): string {
  switch (unit) {
    case 'kmh':
      return 'km/h';
    case 'mph':
      return 'mph';
    case 'ms':
      return 'm/s';
    case 'kt':
      return 'kt';
  }
}

export function generateWindChillResult(params: {
  temperature: number;
  tempUnit: TempUnit;
  windSpeed: number;
  windUnit: WindUnit;
  windPreset: WindPreset;
}): WindChillResult {
  const tempC = convertTemperature(params.temperature, params.tempUnit, 'C');
  const windKmh = windToKmh(params.windSpeed, params.windUnit);
  const applicable = isWindChillFormulaApplicable(tempC, windKmh);
  const applicabilityMessage = getApplicabilityMessage(tempC, windKmh);
  const preset = WIND_PRESETS.find((p) => p.value === params.windPreset);

  const airTempFormatted = `${formatNumber(params.temperature)} ${tempSuffix(params.tempUnit)}`;
  const windFormatted = `${formatNumber(params.windSpeed)} ${windSuffix(params.windUnit)}`;

  if (!applicable) {
    return {
      applicable: false,
      applicabilityMessage,
      airTemp: params.temperature,
      airTempUnit: params.tempUnit,
      airTempFormatted,
      windSpeed: params.windSpeed,
      windUnit: params.windUnit,
      windFormatted,
      windPresetLabel: preset?.label ?? 'Custom',
      windChill: null,
      windChillFormatted: null,
      difference: null,
      differenceFormatted: null,
      modelNote: MODEL_NOTE,
      disclaimer: DISCLAIMER,
      coldAdvice: null,
    };
  }

  const windChill = calculateWindChill(
    params.temperature,
    params.tempUnit,
    params.windSpeed,
    params.windUnit
  );
  const difference = getWindChillDifference(params.temperature, windChill);
  const colder = difference > 0;

  return {
    applicable: true,
    applicabilityMessage,
    airTemp: params.temperature,
    airTempUnit: params.tempUnit,
    airTempFormatted,
    windSpeed: params.windSpeed,
    windUnit: params.windUnit,
    windFormatted,
    windPresetLabel: preset?.label ?? 'Custom',
    windChill,
    windChillFormatted: `${formatNumber(windChill)} ${tempSuffix(params.tempUnit)}`,
    difference,
    differenceFormatted: colder
      ? `${formatNumber(difference)} ${tempSuffix(params.tempUnit)} colder than air temperature`
      : `${formatNumber(Math.abs(difference))} ${tempSuffix(params.tempUnit)} warmer than air temperature`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
    coldAdvice:
      'Wind increases convective heat loss from exposed skin. Protect skin, dress in layers, and heed local cold warnings—this value does not predict frostbite onset time.',
  };
}

export function formatResultSummary(
  result: WindChillResult,
  pageUrl: string
): string {
  const lines = [
    'Wind Chill Calculator — Omega Calculators',
    `Air temperature: ${result.airTempFormatted}`,
    `Wind: ${result.windFormatted} (${result.windPresetLabel})`,
  ];
  if (result.applicable && result.windChillFormatted) {
    lines.push(`Wind chill: ${result.windChillFormatted}`);
    if (result.differenceFormatted) {
      lines.push(result.differenceFormatted);
    }
  } else {
    lines.push(`Wind chill: not applicable — ${result.applicabilityMessage}`);
  }
  lines.push(MODEL_NOTE, DISCLAIMER, pageUrl);
  return lines.join('\n');
}
