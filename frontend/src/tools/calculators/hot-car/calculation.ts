/**
 * Hot car / enclosed-vehicle cabin heat (educational safety model).
 *
 * Cabin rise vs. time (clear sky, closed windows) — Null 2003 observational
 * averages for a dark sedan (McLaren, Null & Quinn, Pediatrics 2005; same data):
 *   +19 °F at 10 min, +29 °F at 20 min, +33 °F at 30 min, +43 °F at 60 min.
 *
 * Light-color vehicle (white minivan vs. dark sedan, Null Table 3):
 *   +10, +18, +24, +34 °F at the same intervals.
 *
 * Partly open windows (~1.5 in cracked, Null Table 2 averages, dark sedan):
 *   +16, +20, +24, +37 °F at 10–60 min.
 *
 * Light + partly open: same published ratio as dark cracked vs. dark closed
 * applied to the light closed anchors (no extra coefficients invented).
 *
 * Cloud cover scales solar-driven rise linearly: factor = (1 − cloud%/100),
 * consistent with Grundstein, Meentemeyer & Dowd (Int J Biometeorol 2009) using
 * cloud cover as a solar-radiation surrogate.
 *
 * Solar-radiation mode: relative clear-sky irradiance from solar elevation at
 * solar noon (Spencer 1971 declination; NOAA solar geometry convention).
 *
 * Child core temperature: Foster et al. / Grundstein pediatric table
 * (specific heat 46,498 J per °C for a 13.4 kg toddler; Tc0 = 36.8 °C in sun)
 * scaled by cabin rise relative to the dark-closed clear-sky reference curve.
 *
 * Not a forensic or clinical prediction for any specific child, vehicle, or day.
 */

import type {
  CarColor,
  CloudPreset,
  EstimationMethod,
  HotCarResult,
  HotCarTimePoint,
  TempUnit,
  WindowState,
} from './types';

export const DISCLAIMER =
  'Educational illustration only. No unattended child or pet is safe in a parked vehicle. Partly open windows do not make a parked car safe. This is not medical advice or a prediction for a specific person or vehicle.';

export const MODEL_NOTE =
  'Cabin curve: McLaren/Null vehicle heat observations; cloud attenuation per Grundstein et al. (2009); child core rise scaled from Foster/Grundstein pediatric heat-balance increments (13.4 kg reference).';

/** Null / McLaren average rise above ambient (°F), dark sedan, closed, clear sun. */
export const RISE_DARK_CLOSED_CLEAR_F: readonly { minutes: number; riseF: number }[] =
  [
    { minutes: 0, riseF: 0 },
    { minutes: 10, riseF: 19 },
    { minutes: 20, riseF: 29 },
    { minutes: 30, riseF: 33 },
    { minutes: 60, riseF: 43 },
  ];

/** Null Table 3 secondary vehicle (white minivan), closed, clear sun. */
export const RISE_LIGHT_CLOSED_CLEAR_F: readonly { minutes: number; riseF: number }[] =
  [
    { minutes: 0, riseF: 0 },
    { minutes: 10, riseF: 10 },
    { minutes: 20, riseF: 18 },
    { minutes: 30, riseF: 24 },
    { minutes: 60, riseF: 34 },
  ];

/** Null Table 2 cracked ~1.5 in, dark sedan, clear sun averages. */
export const RISE_DARK_CRACKED_CLEAR_F: readonly { minutes: number; riseF: number }[] =
  [
    { minutes: 0, riseF: 0 },
    { minutes: 10, riseF: 16 },
    { minutes: 20, riseF: 20 },
    { minutes: 30, riseF: 24 },
    { minutes: 60, riseF: 37 },
  ];

/** Foster et al. cumulative core rise (°C) for 13.4 kg boy, economy car in sun. */
export const CHILD_CORE_DELTA_C: readonly { minutes: number; deltaC: number }[] = [
  { minutes: 0, deltaC: 0 },
  { minutes: 5, deltaC: 0.22 },
  { minutes: 10, deltaC: 0.41 },
  { minutes: 15, deltaC: 0.83 },
  { minutes: 20, deltaC: 0.83 },
  { minutes: 25, deltaC: 1.06 },
  { minutes: 30, deltaC: 1.3 },
  { minutes: 35, deltaC: 1.54 },
  { minutes: 40, deltaC: 1.8 },
  { minutes: 45, deltaC: 2.06 },
  { minutes: 50, deltaC: 2.34 },
  { minutes: 55, deltaC: 2.63 },
  { minutes: 60, deltaC: 2.92 },
];

export const CHILD_BASELINE_CORE_C = 36.8;
export const SPECIFIC_HEAT_J_PER_C_13_4KG = 46_498;

/** NWS dry-bulb educational bands on cabin air (°F). */
export const NWS_HEAT_ADVISORY_F = 105;
export const NWS_EXCESSIVE_HEAT_F = 115;
/** Commonly cited pediatric heat-illness thresholds (°C). */
export const CHILD_HEAT_ILLNESS_C = 40;
export const CHILD_FATAL_THRESHOLD_C = 41.6;

export const MIN_RECOMMENDED_AMBIENT_F = 68;
export const MAX_RECOMMENDED_AMBIENT_F = 122;

const F_TO_C = (f: number) => ((f - 32) * 5) / 9;
const C_TO_F = (c: number) => (c * 9) / 5 + 32;

export function fahrenheitRiseToCelsius(riseF: number): number {
  return (riseF * 5) / 9;
}

export function convertTemp(value: number, from: TempUnit, to: TempUnit): number {
  if (from === to) return value;
  return from === 'F' ? F_TO_C(value) : C_TO_F(value);
}

export function cloudPercentForPreset(
  preset: CloudPreset,
  customPercent: number,
): number {
  switch (preset) {
    case 'clear':
      return 0;
    case 'few':
      return 20;
    case 'scattered':
      return 40;
    case 'broken':
      return 60;
    case 'overcast':
      return 80;
    case 'custom':
      return customPercent;
    default:
      return 20;
  }
}

function interpolateRiseF(
  minutes: number,
  anchors: readonly { minutes: number; riseF: number }[],
): number {
  const m = Math.max(0, minutes);
  if (m <= anchors[0]!.minutes) return anchors[0]!.riseF;
  const last = anchors[anchors.length - 1]!;
  if (m >= last.minutes) return last.riseF;

  for (let i = 1; i < anchors.length; i += 1) {
    const a = anchors[i - 1]!;
    const b = anchors[i]!;
    if (m >= a.minutes && m <= b.minutes) {
      const t = (m - a.minutes) / (b.minutes - a.minutes);
      return a.riseF + t * (b.riseF - a.riseF);
    }
  }
  return last.riseF;
}

function lightPartlyOpenRiseF(minutes: number): number {
  const light = interpolateRiseF(minutes, RISE_LIGHT_CLOSED_CLEAR_F);
  const darkClosed = interpolateRiseF(minutes, RISE_DARK_CLOSED_CLEAR_F);
  const darkCracked = interpolateRiseF(minutes, RISE_DARK_CRACKED_CLEAR_F);
  if (darkClosed <= 0) return light;
  return light * (darkCracked / darkClosed);
}

export function publishedRiseF(
  minutes: number,
  carColor: CarColor,
  windowState: WindowState,
): number {
  if (carColor === 'dark' && windowState === 'closed') {
    return interpolateRiseF(minutes, RISE_DARK_CLOSED_CLEAR_F);
  }
  if (carColor === 'dark' && windowState === 'partly-open') {
    return interpolateRiseF(minutes, RISE_DARK_CRACKED_CLEAR_F);
  }
  if (carColor === 'light' && windowState === 'closed') {
    return interpolateRiseF(minutes, RISE_LIGHT_CLOSED_CLEAR_F);
  }
  return lightPartlyOpenRiseF(minutes);
}

/** Day of year 1–366 from calendar month/day (non-leap neutral). */
export function dayOfYear(month: number, day: number): number {
  const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  let doy = 0;
  for (let m = 1; m < month; m += 1) {
    doy += daysInMonth[m - 1]!;
  }
  return doy + day;
}

/** Spencer (1971) declination angle in radians. */
export function solarDeclinationRad(dayOfYearValue: number): number {
  const gamma = ((2 * Math.PI) / 365) * (dayOfYearValue - 1);
  return (
    0.006918 -
    0.399912 * Math.cos(gamma) +
    0.070257 * Math.sin(gamma) -
    0.006758 * Math.cos(2 * gamma) +
    0.000907 * Math.sin(2 * gamma) -
    0.002697 * Math.cos(3 * gamma) +
    0.00148 * Math.sin(3 * gamma)
  );
}

/** Solar elevation at solar noon (radians), latitude in degrees. */
export function solarNoonElevationRad(latitudeDeg: number, doy: number): number {
  const lat = (latitudeDeg * Math.PI) / 180;
  const dec = solarDeclinationRad(doy);
  return Math.asin(
    Math.min(1, Math.max(-1, Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec))),
  );
}

/** Relative clear-sky solar factor 0–1 for solar-radiation mode. */
export function solarRadiationFactor(latitudeDeg: number, month: number, day: number): number {
  const doy = dayOfYear(month, day);
  const elevation = solarNoonElevationRad(latitudeDeg, doy);
  const summerSolsticeDoy = 172;
  const refElev = solarNoonElevationRad(latitudeDeg, summerSolsticeDoy);
  if (refElev <= 0) return 0;
  return Math.min(1, Math.max(0, Math.sin(elevation) / Math.sin(refElev)));
}

export function weatherAttenuationFactor(params: {
  method: EstimationMethod;
  cloudCoverPercent: number;
  latitudeDeg: number;
  month: number;
  day: number;
}): number {
  const cloud = Math.min(100, Math.max(0, params.cloudCoverPercent));
  const cloudFactor = 1 - cloud / 100;
  if (params.method === 'cloud-cover') {
    return cloudFactor;
  }
  return cloudFactor * solarRadiationFactor(params.latitudeDeg, params.month, params.day);
}

function interpolateChildDeltaAt(minutes: number): number {
  const m = Math.max(0, Math.min(60, minutes));
  for (let i = 1; i < CHILD_CORE_DELTA_C.length; i += 1) {
    const a = CHILD_CORE_DELTA_C[i - 1]!;
    const b = CHILD_CORE_DELTA_C[i]!;
    if (m >= a.minutes && m <= b.minutes) {
      const t = (m - a.minutes) / (b.minutes - a.minutes);
      return a.deltaC + t * (b.deltaC - a.deltaC);
    }
  }
  return CHILD_CORE_DELTA_C[CHILD_CORE_DELTA_C.length - 1]!.deltaC;
}

export function cabinRiseCelsius(
  minutes: number,
  carColor: CarColor,
  windowState: WindowState,
  weatherFactor: number,
): number {
  const riseF = publishedRiseF(minutes, carColor, windowState);
  return fahrenheitRiseToCelsius(riseF) * weatherFactor;
}

export function childCoreCelsius(
  minutes: number,
  cabinRiseC: number,
  referenceCabinRiseC: number,
): number {
  const baseDelta = interpolateChildDeltaAt(minutes);
  const scale =
    referenceCabinRiseC > 0 ? cabinRiseC / referenceCabinRiseC : 0;
  return CHILD_BASELINE_CORE_C + baseDelta * scale;
}

export function cabinRiskLabelF(tempF: number): string {
  if (tempF >= NWS_EXCESSIVE_HEAT_F) {
    return 'Cabin in NWS excessive-heat-warning territory (educational proxy)';
  }
  if (tempF >= NWS_HEAT_ADVISORY_F) {
    return 'Cabin in NWS heat-advisory range (educational proxy)';
  }
  if (tempF >= C_TO_F(CHILD_HEAT_ILLNESS_C)) {
    return 'Cabin air above common heat-illness air-temperature references';
  }
  return 'Cabin rising — no safe time to leave a child or pet unattended';
}

export function childRiskLabelC(tempC: number): string {
  if (tempC >= CHILD_FATAL_THRESHOLD_C) {
    return 'Core temperature near commonly cited fatal hyperthermia range';
  }
  if (tempC >= CHILD_HEAT_ILLNESS_C) {
    return 'Core temperature in heat-illness range (≥40 °C / 104 °F)';
  }
  return 'Core temperature rising faster than an adult — still not safe in a parked car';
}

export function formatTemp(value: number, unit: TempUnit): string {
  const rounded = Math.round(value * 10) / 10;
  return `${rounded.toLocaleString('en-US')} °${unit}`;
}

function buildTimeSeries(params: {
  ambientC: number;
  carColor: CarColor;
  windowState: WindowState;
  weatherFactor: number;
  maxMinutes: number;
}): HotCarTimePoint[] {
  const points: HotCarTimePoint[] = [];
  const step = params.maxMinutes <= 30 ? 5 : 10;
  const end = Math.max(60, Math.ceil(params.maxMinutes / step) * step);

  for (let m = 0; m <= end; m += step) {
    const refRise = cabinRiseCelsius(m, 'dark', 'closed', 1);
    const rise = cabinRiseCelsius(
      m,
      params.carColor,
      params.windowState,
      params.weatherFactor,
    );
    const cabinTempC = params.ambientC + rise;
    const childCoreTempC = childCoreCelsius(m, rise, refRise);
    points.push({ minutes: m, cabinTempC, childCoreTempC });
  }
  return points;
}

export function calculateHotCar(params: {
  ambientTempC: number;
  carColor: CarColor;
  windowState: WindowState;
  method: EstimationMethod;
  cloudCoverPercent: number;
  latitudeDeg: number;
  month: number;
  day: number;
  elapsedMinutes: number;
}): HotCarResult | null {
  if (!Number.isFinite(params.ambientTempC)) return null;
  if (!Number.isFinite(params.elapsedMinutes) || params.elapsedMinutes < 0) {
    return null;
  }

  const weatherFactor = weatherAttenuationFactor({
    method: params.method,
    cloudCoverPercent: params.cloudCoverPercent,
    latitudeDeg: params.latitudeDeg,
    month: params.month,
    day: params.day,
  });

  const minutes = params.elapsedMinutes;
  const refRise = cabinRiseCelsius(minutes, 'dark', 'closed', 1);
  const rise = cabinRiseCelsius(
    minutes,
    params.carColor,
    params.windowState,
    weatherFactor,
  );
  const cabinTempC = params.ambientTempC + rise;
  const childCoreTempC = childCoreCelsius(minutes, rise, refRise);
  const cabinTempF = C_TO_F(cabinTempC);
  const ambientF = C_TO_F(params.ambientTempC);
  const childCoreTempF = C_TO_F(childCoreTempC);

  const outsideRangeWarning =
    ambientF < MIN_RECOMMENDED_AMBIENT_F || ambientF > MAX_RECOMMENDED_AMBIENT_F
      ? `Outside temperature is outside the range where published vehicle models were validated (${MIN_RECOMMENDED_AMBIENT_F}–${MAX_RECOMMENDED_AMBIENT_F} °F). Illustration only.`
      : null;

  const timeSeries = buildTimeSeries({
    ambientC: params.ambientTempC,
    carColor: params.carColor,
    windowState: params.windowState,
    weatherFactor,
    maxMinutes: minutes,
  });

  const riskLabel = cabinRiskLabelF(cabinTempF);
  const childRiskLabel = childRiskLabelC(childCoreTempC);

  const accessibleChartSummary = [
    `Outside air ${formatTemp(params.ambientTempC, 'C')} (${formatTemp(ambientF, 'F')}).`,
    `After ${Math.round(minutes)} minutes, illustrated cabin ${formatTemp(cabinTempC, 'C')} and toddler core ${formatTemp(childCoreTempC, 'C')}.`,
    `${riskLabel}. ${childRiskLabel}.`,
    'No temperature or ventilation makes leaving a child or pet unattended safe.',
  ].join(' ');

  return {
    ambientTempC: params.ambientTempC,
    cabinTempC,
    childCoreTempC,
    elapsedMinutes: minutes,
    cabinRiseC: rise,
    childRiseC: childCoreTempC - CHILD_BASELINE_CORE_C,
    formattedCabinTemp: formatTemp(
      params.ambientTempC + rise,
      'C',
    ),
    formattedChildTemp: formatTemp(childCoreTempC, 'C'),
    formattedAmbientTemp: formatTemp(params.ambientTempC, 'C'),
    cabinTempF,
    childCoreTempF,
    riskLabel,
    childRiskLabel,
    timeSeries,
    accessibleChartSummary,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
    outsideRangeWarning,
  };
}