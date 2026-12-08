/**
 * Heat Index — NOAA/NWS Rothfusz regression + Magnus dew-point RH.
 */

import {
  DISCLAIMER,
  HEAT_CATEGORY_BANDS_F,
  MAGNUS_A,
  MAGNUS_B,
  MODEL_NOTE,
  type HeatCategory,
  type HeatIndexResult,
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

/** Magnus relative humidity (%) from air T and dew point Td in °C. */
export function relativeHumidityFromDewPoint(
  airTempC: number,
  dewPointC: number,
): number {
  const a = MAGNUS_A;
  const b = MAGNUS_B;
  const rh =
    100 *
    Math.exp(
      (a * dewPointC) / (b + dewPointC) - (a * airTempC) / (b + airTempC),
    );
  return Math.min(100, Math.max(0, rh));
}

/** Magnus dew point (°C) from air T (°C) and RH (%). */
export function dewPointFromHumidity(airTempC: number, rh: number): number {
  const a = MAGNUS_A;
  const b = MAGNUS_B;
  const clamped = Math.min(100, Math.max(0.01, rh));
  const gamma = Math.log(clamped / 100) + (a * airTempC) / (b + airTempC);
  return (b * gamma) / (a - gamma);
}

/** Steadman simplified heat index (°F). */
export function steadmanHeatIndexF(tempF: number, rh: number): number {
  return 0.5 * (tempF + 61.0 + (tempF - 68.0) * 1.2 + rh * 0.094);
}

/** Rothfusz regression (°F) before NWS humidity adjustments. */
export function rothfuszRegressionF(tempF: number, rh: number): number {
  const T = tempF;
  const R = rh;
  return (
    -42.379 +
    2.04901523 * T +
    10.14333127 * R -
    0.22475541 * T * R -
    0.00683783 * T * T -
    0.05481717 * R * R +
    0.00122874 * T * T * R +
    0.00085282 * T * R * R -
    0.00000199 * T * T * R * R
  );
}

export function applyNwsHumidityAdjustments(
  hiF: number,
  tempF: number,
  rh: number,
): number {
  let hi = hiF;
  if (rh < 13 && tempF >= 80 && tempF <= 112) {
    const adj =
      ((13 - rh) / 4) * Math.sqrt((17 - Math.abs(tempF - 95)) / 17);
    hi -= adj;
  } else if (rh > 85 && tempF >= 80 && tempF <= 87) {
    const adj = ((rh - 85) / 10) * ((87 - tempF) / 5);
    hi += adj;
  }
  return hi;
}

/**
 * NOAA/NWS heat index in °F from air temperature °F and RH %.
 * Uses Steadman when the simplified value is below 80 °F; otherwise Rothfusz + adjustments.
 */
export function calculateHeatIndexFahrenheit(
  tempF: number,
  rh: number,
): { heatIndexF: number; usedRothfusz: boolean } {
  const simple = steadmanHeatIndexF(tempF, rh);
  if (simple < 80) {
    return { heatIndexF: simple, usedRothfusz: false };
  }
  const raw = rothfuszRegressionF(tempF, rh);
  const adjusted = applyNwsHumidityAdjustments(raw, tempF, rh);
  return { heatIndexF: adjusted, usedRothfusz: true };
}

export function getHeatIndexClassification(heatIndexF: number): {
  category: HeatCategory;
  label: string;
  description: string;
  recommendation: string;
} {
  if (!Number.isFinite(heatIndexF) || heatIndexF < 80) {
    return {
      category: 'none',
      label: 'Below caution',
      description:
        'Heat index is below the typical caution band; heat stress risk is lower but still depends on activity and sun.',
      recommendation:
        'Stay hydrated during activity. Standard heat-index warnings generally start near 80 °F (27 °C).',
    };
  }
  for (const band of HEAT_CATEGORY_BANDS_F) {
    const underMax = band.maxF == null || heatIndexF < band.maxF;
    if (heatIndexF >= band.minF && underMax) {
      return {
        category: band.category,
        label: band.label,
        description: band.description,
        recommendation: band.recommendation,
      };
    }
  }
  const last = HEAT_CATEGORY_BANDS_F[HEAT_CATEGORY_BANDS_F.length - 1]!;
  return {
    category: last.category,
    label: last.label,
    description: last.description,
    recommendation: last.recommendation,
  };
}

export function categoryBadgeClass(category: HeatCategory): string {
  switch (category) {
    case 'caution':
      return 'border-amber-300 bg-amber-100 text-amber-900';
    case 'extreme-caution':
      return 'border-orange-400 bg-orange-100 text-orange-900';
    case 'danger':
      return 'border-orange-600 bg-orange-200 text-orange-950';
    case 'extreme-danger':
      return 'border-red-700 bg-red-200 text-red-950';
    default:
      return 'border-border bg-muted/30 text-muted-foreground';
  }
}

export function chartCellClass(heatIndexF: number | null): string {
  if (heatIndexF == null || heatIndexF < 80) {
    return 'bg-muted/20 text-muted-foreground';
  }
  const { category } = getHeatIndexClassification(heatIndexF);
  switch (category) {
    case 'caution':
      return 'bg-amber-100 text-amber-950';
    case 'extreme-caution':
      return 'bg-orange-200 text-orange-950';
    case 'danger':
      return 'bg-orange-400 text-white';
    case 'extreme-danger':
      return 'bg-red-600 text-white';
    default:
      return 'bg-muted/20 text-muted-foreground';
  }
}

function buildResult(args: {
  mode: 'humidity' | 'dew-point';
  airTempF: number;
  rh: number;
  dewPointC: number | null;
  displayUnit: TempUnit;
  usedRothfusz: boolean;
  heatIndexF: number;
}): HeatIndexResult {
  const classif = getHeatIndexClassification(args.heatIndexF);
  const heatIndexDisplay = convertTemperature(
    args.heatIndexF,
    'F',
    args.displayUnit,
  );
  const airTempDisplay = convertTemperature(
    args.airTempF,
    'F',
    args.displayUnit,
  );
  const unitSuffix = args.displayUnit === 'C' ? '°C' : '°F';
  const heatIndexFormatted = `${round1(heatIndexDisplay)}${unitSuffix}`;
  const applicable = args.usedRothfusz || args.heatIndexF >= 80;
  const applicabilityNote = args.usedRothfusz
    ? 'Rothfusz regression with NWS humidity adjustments applied.'
    : 'Steadman simplified formula used (heat index below ~80 °F).';

  return {
    mode: args.mode,
    applicable,
    applicabilityNote,
    airTempF: round1(args.airTempF),
    airTempDisplay: round1(airTempDisplay),
    displayUnit: args.displayUnit,
    relativeHumidity: round1(args.rh),
    dewPointC:
      args.dewPointC == null ? null : round1(args.dewPointC),
    heatIndexF: round1(args.heatIndexF),
    heatIndexDisplay: round1(heatIndexDisplay),
    heatIndexFormatted,
    category: classif.category,
    categoryLabel: classif.label,
    categoryDescription: classif.description,
    recommendation: classif.recommendation,
    summaryText: `Heat index: ${heatIndexFormatted} (${classif.label})`,
    explanation: `Feels like ${heatIndexFormatted} at ${round1(airTempDisplay)}${unitSuffix} and ${round1(args.rh)}% RH. ${classif.description}`,
  };
}

export function calculateHeatIndexFromHumidity(args: {
  airTemp: number;
  airUnit: TempUnit;
  humidity: number;
}): HeatIndexResult {
  const airTempF = convertTemperature(args.airTemp, args.airUnit, 'F');
  const { heatIndexF, usedRothfusz } = calculateHeatIndexFahrenheit(
    airTempF,
    args.humidity,
  );
  const airTempC = convertTemperature(args.airTemp, args.airUnit, 'C');
  const dewPointC = dewPointFromHumidity(airTempC, args.humidity);
  return buildResult({
    mode: 'humidity',
    airTempF,
    rh: args.humidity,
    dewPointC,
    displayUnit: args.airUnit,
    usedRothfusz,
    heatIndexF,
  });
}

export function calculateHeatIndexFromDewPoint(args: {
  airTemp: number;
  airUnit: TempUnit;
  dewPoint: number;
  dewUnit: TempUnit;
}): HeatIndexResult {
  const airTempC = convertTemperature(args.airTemp, args.airUnit, 'C');
  const dewPointC = convertTemperature(args.dewPoint, args.dewUnit, 'C');
  const rh = relativeHumidityFromDewPoint(airTempC, dewPointC);
  const airTempF = celsiusToFahrenheit(airTempC);
  const { heatIndexF, usedRothfusz } = calculateHeatIndexFahrenheit(
    airTempF,
    rh,
  );
  return buildResult({
    mode: 'dew-point',
    airTempF,
    rh,
    dewPointC,
    displayUnit: args.airUnit,
    usedRothfusz,
    heatIndexF,
  });
}

export const CHART_TEMPS_F = [
  80, 82, 84, 86, 88, 90, 92, 94, 96, 98, 100, 102, 104, 106, 108, 110,
] as const;

export const CHART_RH = [
  40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100,
] as const;

export function buildHeatIndexChart(): readonly {
  rh: number;
  cells: readonly { tempF: number; hiF: number | null }[];
}[] {
  return CHART_RH.map((rh) => ({
    rh,
    cells: CHART_TEMPS_F.map((tempF) => {
      const { heatIndexF, usedRothfusz } = calculateHeatIndexFahrenheit(
        tempF,
        rh,
      );
      // Chart cells are for warm-season Rothfusz domain; still show Steadman if below.
      const hi = usedRothfusz || heatIndexF >= 80 ? heatIndexF : null;
      return { tempF, hiF: hi == null ? null : Math.round(hi) };
    }),
  }));
}

export function formatResultSummary(
  result: HeatIndexResult,
  pageUrl: string,
): string {
  return [
    result.summaryText,
    result.explanation,
    `RH: ${result.relativeHumidity}%`,
    result.categoryLabel,
    result.recommendation,
    pageUrl,
  ].join('\n');
}

export function convertHumidityAirUnit(
  airTemp: string,
  from: TempUnit,
  to: TempUnit,
): string {
  if (from === to || airTemp.trim() === '') return airTemp;
  const n = Number(airTemp);
  if (!Number.isFinite(n)) return airTemp;
  return String(round1(convertTemperature(n, from, to)));
}
