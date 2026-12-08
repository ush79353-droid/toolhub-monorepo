/**
 * Heat Index Calculator — NOAA/NWS apparent temperature (Rothfusz).
 */

export type TempUnit = 'C' | 'F';

export type HeatCategory =
  | 'none'
  | 'caution'
  | 'extreme-caution'
  | 'danger'
  | 'extreme-danger';

export interface HumidityModeInput {
  airTemp: string;
  airUnit: TempUnit;
  humidity: string;
}

export interface DewPointModeInput {
  airTemp: string;
  airUnit: TempUnit;
  dewPoint: string;
  dewUnit: TempUnit;
}

export interface HeatIndexInput {
  humidity: HumidityModeInput;
  dewPoint: DewPointModeInput;
}

export interface HeatIndexResult {
  mode: 'humidity' | 'dew-point';
  applicable: boolean;
  applicabilityNote: string;
  airTempF: number;
  airTempDisplay: number;
  displayUnit: TempUnit;
  relativeHumidity: number;
  dewPointC: number | null;
  heatIndexF: number;
  heatIndexDisplay: number;
  heatIndexFormatted: string;
  category: HeatCategory;
  categoryLabel: string;
  categoryDescription: string;
  recommendation: string;
  summaryText: string;
  explanation: string;
}

export interface HeatIndexFieldErrors {
  form?: string;
  humAirTemp?: string;
  humidity?: string;
  dewAirTemp?: string;
  dewPoint?: string;
}

export const MODEL_NOTE =
  'Uses the NOAA/NWS Rothfusz regression with Steadman low-range check and low/high humidity adjustments. Assumes shade and light wind; direct sun can feel hotter.';

export const DISCLAIMER =
  'Educational estimate only—not a medical diagnosis or substitute for official heat warnings. Risk varies with activity, age, health, clothing, hydration, and sun exposure.';

export const GUIDANCE_NOTE =
  'Two independent methods: air temperature + relative humidity, or air temperature + dew point (Magnus RH → NOAA heat index).';

export const MAGNUS_A = 17.625;
export const MAGNUS_B = 243.04;

/** Fahrenheit band starts (inclusive lower, exclusive upper except last). */
export const HEAT_CATEGORY_BANDS_F: readonly {
  minF: number;
  maxF: number | null;
  category: HeatCategory;
  label: string;
  description: string;
  recommendation: string;
}[] = [
  {
    minF: 80,
    maxF: 90,
    category: 'caution',
    label: 'Caution',
    description: 'Fatigue possible with prolonged exposure and activity.',
    recommendation:
      'Hydrate, take breaks in shade, and limit prolonged outdoor activity.',
  },
  {
    minF: 90,
    maxF: 103,
    category: 'extreme-caution',
    label: 'Extreme Caution',
    description: 'Heat cramps and heat exhaustion possible.',
    recommendation:
      'Reduce strenuous activity, drink water often, and seek cooler areas.',
  },
  {
    minF: 103,
    maxF: 125,
    category: 'danger',
    label: 'Danger',
    description:
      'Heat cramps and heat exhaustion likely; heat stroke possible.',
    recommendation:
      'Avoid strenuous outdoor work; cool down promptly if symptoms appear.',
  },
  {
    minF: 125,
    maxF: null,
    category: 'extreme-danger',
    label: 'Extreme Danger',
    description: 'Heat stroke highly likely with continued exposure.',
    recommendation:
      'Seek cool shelter immediately; heat stroke is a medical emergency.',
  },
];

export function createDefaultHumidityInput(): HumidityModeInput {
  return {
    airTemp: '30',
    airUnit: 'C',
    humidity: '70',
  };
}

export function createDefaultDewPointInput(): DewPointModeInput {
  return {
    airTemp: '30',
    airUnit: 'C',
    dewPoint: '22',
    dewUnit: 'C',
  };
}

export function createDefaultInput(): HeatIndexInput {
  return {
    humidity: createDefaultHumidityInput(),
    dewPoint: createDefaultDewPointInput(),
  };
}

export function createEmptyInput(): HeatIndexInput {
  return createDefaultInput();
}

export function createBlankHumidityInput(): HumidityModeInput {
  return { airTemp: '', airUnit: 'C', humidity: '' };
}

export function createBlankDewPointInput(): DewPointModeInput {
  return { airTemp: '', airUnit: 'C', dewPoint: '', dewUnit: 'C' };
}
