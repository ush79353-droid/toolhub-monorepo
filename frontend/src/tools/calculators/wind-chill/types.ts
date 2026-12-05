/** North American NWS/Environment Canada wind chill — educational feels-like index. */

export const MODEL_NOTE =
  'Uses the North American wind chill equations (NWS / Environment Canada). Valid for air temperature ≤ 10 °C (50 °F) and wind speed > 4.8 km/h (3 mph). Wind chill is apparent temperature for exposed skin—not the measured air temperature.';

export const DISCLAIMER =
  'Educational estimate only—not a frostbite timer, medical diagnosis, or substitute for official weather warnings. Local shelter, clothing, humidity, and sunlight affect personal cold stress.';

export const GUIDANCE_NOTE =
  'Enter air temperature and wind speed. When conditions are within the model’s range, the calculator reports wind chill (feels-like) versus actual air temperature.';

export type TempUnit = 'C' | 'F';
export type WindUnit = 'kmh' | 'mph' | 'ms' | 'kt';

export type WindPreset =
  | 'calm'
  | 'light-air'
  | 'light-breeze'
  | 'gentle-breeze'
  | 'moderate-breeze'
  | 'fresh-breeze'
  | 'strong-breeze'
  | 'near-gale'
  | 'gale'
  | 'strong-gale'
  | 'storm'
  | 'violent-storm'
  | 'custom';

/** Illustrative Beaufort midpoints in km/h — not precise measurements. */
export const WIND_PRESETS: readonly {
  value: WindPreset;
  label: string;
  kmh: number | null;
}[] = [
  { value: 'calm', label: 'Calm', kmh: 0 },
  { value: 'light-air', label: 'Light air', kmh: 2 },
  { value: 'light-breeze', label: 'Light breeze', kmh: 7 },
  { value: 'gentle-breeze', label: 'Gentle breeze', kmh: 15 },
  { value: 'moderate-breeze', label: 'Moderate breeze', kmh: 25 },
  { value: 'fresh-breeze', label: 'Fresh breeze', kmh: 35 },
  { value: 'strong-breeze', label: 'Strong breeze', kmh: 45 },
  { value: 'near-gale', label: 'Near gale', kmh: 55 },
  { value: 'gale', label: 'Gale', kmh: 70 },
  { value: 'strong-gale', label: 'Strong gale', kmh: 85 },
  { value: 'storm', label: 'Storm', kmh: 100 },
  { value: 'violent-storm', label: 'Violent storm', kmh: 115 },
  { value: 'custom', label: 'Custom', kmh: null },
];

export const TEMP_UNITS: readonly { value: TempUnit; label: string }[] = [
  { value: 'C', label: '°C' },
  { value: 'F', label: '°F' },
];

export const WIND_UNITS: readonly { value: WindUnit; label: string }[] = [
  { value: 'kmh', label: 'km/h' },
  { value: 'mph', label: 'mph' },
  { value: 'ms', label: 'm/s' },
  { value: 'kt', label: 'knots' },
];

/** Model limits in SI-compatible bases. */
export const MAX_TEMP_C = 10;
export const MAX_TEMP_F = 50;
export const MIN_WIND_KMH = 4.8;
export const MIN_WIND_MPH = 3;

export interface WindChillInput {
  temperature: string;
  tempUnit: TempUnit;
  windPreset: WindPreset;
  customWind: string;
  windUnit: WindUnit;
}

export interface WindChillResult {
  applicable: boolean;
  applicabilityMessage: string;
  airTemp: number;
  airTempUnit: TempUnit;
  airTempFormatted: string;
  windSpeed: number;
  windUnit: WindUnit;
  windFormatted: string;
  windPresetLabel: string;
  windChill: number | null;
  windChillFormatted: string | null;
  difference: number | null;
  differenceFormatted: string | null;
  modelNote: string;
  disclaimer: string;
  coldAdvice: string | null;
}

export type WindChillFieldErrors = {
  form?: string;
  temperature?: string;
  customWind?: string;
};

/** Fixture: 5 °C, moderate breeze 25 km/h — within model range. */
export function createEmptyInput(): WindChillInput {
  return {
    temperature: '5',
    tempUnit: 'C',
    windPreset: 'moderate-breeze',
    customWind: '',
    windUnit: 'kmh',
  };
}

export function createBlankInput(): WindChillInput {
  return {
    temperature: '',
    tempUnit: 'C',
    windPreset: 'moderate-breeze',
    customWind: '',
    windUnit: 'kmh',
  };
}
