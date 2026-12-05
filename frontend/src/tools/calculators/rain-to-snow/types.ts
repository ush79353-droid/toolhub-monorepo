export const MODEL_NOTE =
  'Snowfall depth = liquid-equivalent precipitation × snow-to-liquid ratio. Estimate only—not a weather forecast. Ratio depends on temperature, humidity, and crystal type.';

export const DISCLAIMER =
  'Educational estimate. Actual snowfall varies with atmospheric profile; temperature alone does not fix the ratio.';

export const GUIDANCE_NOTE =
  'Enter liquid-equivalent precipitation and a snow-to-liquid ratio (default 10:1). Snow depth updates with unit conversion.';

export type PrecipUnit = 'mm' | 'cm' | 'in';
export type SnowUnit = 'mm' | 'cm' | 'in';

export type RatioPreset = '5' | '8' | '10' | '12' | '15' | '20' | 'custom';

export const PRECIP_UNITS: readonly {
  value: PrecipUnit;
  label: string;
  toMm: number;
}[] = [
  { value: 'mm', label: 'mm', toMm: 1 },
  { value: 'cm', label: 'cm', toMm: 10 },
  { value: 'in', label: 'in', toMm: 25.4 },
];

export const SNOW_UNITS = PRECIP_UNITS;

export const RATIO_PRESETS: readonly {
  value: RatioPreset;
  label: string;
  ratio: number | null;
  hint: string;
}[] = [
  { value: '5', label: '5:1', ratio: 5, hint: 'Dense, wet snow' },
  { value: '8', label: '8:1', ratio: 8, hint: 'Relatively wet snow' },
  { value: '10', label: '10:1', ratio: 10, hint: 'Common general estimate' },
  { value: '12', label: '12:1', ratio: 12, hint: 'Moderate snowfall' },
  { value: '15', label: '15:1', ratio: 15, hint: 'Relatively dry snow' },
  { value: '20', label: '20:1', ratio: 20, hint: 'Very dry, fluffy snow' },
  { value: 'custom', label: 'Custom', ratio: null, hint: 'Enter your own ratio' },
];

export interface RainToSnowInput {
  precip: string;
  precipUnit: PrecipUnit;
  ratioPreset: RatioPreset;
  customRatio: string;
  snowUnit: SnowUnit;
}

export interface RainToSnowResult {
  precipMm: number;
  ratio: number;
  snowMm: number;
  snowInUnit: number;
  precipFormatted: string;
  snowFormatted: string;
  ratioFormatted: string;
  modelNote: string;
  disclaimer: string;
}

export type RainToSnowFieldErrors = {
  form?: string;
  precip?: string;
  customRatio?: string;
};

/** Fixture: 20 mm liquid × 10:1 → 200 mm = 20 cm snow. */
export function createEmptyInput(): RainToSnowInput {
  return {
    precip: '20',
    precipUnit: 'mm',
    ratioPreset: '10',
    customRatio: '10',
    snowUnit: 'cm',
  };
}

export function createBlankInput(): RainToSnowInput {
  return {
    precip: '',
    precipUnit: 'mm',
    ratioPreset: '10',
    customRatio: '',
    snowUnit: 'cm',
  };
}
