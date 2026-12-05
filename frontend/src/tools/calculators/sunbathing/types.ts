/** Educational UV exposure estimator — not a safe-tanning timer. */

export const MODEL_NOTE =
  'Uses the entered UV index as a measured local value. Erythemal irradiance ≈ UVI/40 W/m²; dose D = E × t; SED = D/100. Weather and altitude are context only—not applied again to a local UVI. SPF is not an exposure-time multiplier.';

export const DISCLAIMER =
  'Educational estimate only—not medical advice and not a recommendation to tan. No phototype is immune to UV damage. SPF does not make intentional tanning safe.';

export const GUIDANCE_NOTE =
  'Enter the UV index for your location, note weather and altitude for context, choose phototype, and optionally SPF. Results classify UV risk and can estimate erythemal dose if you supply duration—never as a safe tan time.';

export type WeatherCondition =
  | 'clear'
  | 'mostly-sunny'
  | 'partly-cloudy'
  | 'mostly-cloudy'
  | 'overcast';

export type AltitudePreset =
  | 'sea-level'
  | 'low'
  | 'moderate'
  | 'high'
  | 'custom';

export type AltitudeUnit = 'm' | 'ft';

export type Phototype = 'I' | 'II' | 'III' | 'IV' | 'V' | 'VI';

export type SpfPreset = '15' | '30' | '50' | '50plus' | 'custom';

export type UvRiskCategory =
  | 'Low'
  | 'Moderate'
  | 'High'
  | 'Very high'
  | 'Extreme';

export const WEATHER_OPTIONS: readonly {
  value: WeatherCondition;
  label: string;
  note: string;
}[] = [
  {
    value: 'clear',
    label: 'Clear sky',
    note: 'Highest typical clear-sky UV for a given solar geometry.',
  },
  {
    value: 'mostly-sunny',
    label: 'Mostly sunny',
    note: 'Clouds may briefly reduce UV; residual UV remains significant.',
  },
  {
    value: 'partly-cloudy',
    label: 'Partly cloudy',
    note: 'Broken cloud can still allow strong UV; do not assume safety.',
  },
  {
    value: 'mostly-cloudy',
    label: 'Mostly cloudy',
    note: 'UV is often reduced but not eliminated—burn risk remains.',
  },
  {
    value: 'overcast',
    label: 'Overcast',
    note: 'Thick cloud lowers UV; enough UV can still cause damage.',
  },
];

/** Typical elevation bands (m) for labels only — not applied to measured UVI. */
export const ALTITUDE_OPTIONS: readonly {
  value: AltitudePreset;
  label: string;
  approxMeters: number | null;
}[] = [
  { value: 'sea-level', label: 'Sea level (~0 m)', approxMeters: 0 },
  { value: 'low', label: 'Low elevation (~500 m)', approxMeters: 500 },
  { value: 'moderate', label: 'Moderate elevation (~1500 m)', approxMeters: 1500 },
  { value: 'high', label: 'High elevation (~3000 m)', approxMeters: 3000 },
  { value: 'custom', label: 'Custom altitude', approxMeters: null },
];

export const PHOTOTYPE_OPTIONS: readonly {
  value: Phototype;
  label: string;
  characteristics: string;
}[] = [
  {
    value: 'I',
    label: 'Type I — Very fair skin',
    characteristics: 'Typically burns easily; rarely tans.',
  },
  {
    value: 'II',
    label: 'Type II — Fair skin',
    characteristics: 'Generally burns easily; tans minimally.',
  },
  {
    value: 'III',
    label: 'Type III — Medium skin',
    characteristics: 'May burn; can tan gradually.',
  },
  {
    value: 'IV',
    label: 'Type IV — Olive skin',
    characteristics: 'Burns less often; tends to tan more readily.',
  },
  {
    value: 'V',
    label: 'Type V — Brown skin',
    characteristics: 'Generally less visible burning; still UV-vulnerable.',
  },
  {
    value: 'VI',
    label: 'Type VI — Dark brown / deeply pigmented',
    characteristics: 'May show less redness; UV damage and cancer risk remain.',
  },
];

export const SPF_PRESETS: readonly {
  value: SpfPreset;
  label: string;
  spf: number | null;
}[] = [
  { value: '15', label: 'SPF 15', spf: 15 },
  { value: '30', label: 'SPF 30', spf: 30 },
  { value: '50', label: 'SPF 50', spf: 50 },
  { value: '50plus', label: 'SPF 50+', spf: 50 },
  { value: 'custom', label: 'Custom SPF', spf: null },
];

export const UV_RISK_ROWS: readonly {
  range: string;
  category: UvRiskCategory;
  guidance: string;
}[] = [
  {
    range: '0–2',
    category: 'Low',
    guidance: 'Minimal risk for most people; sunglasses if bright.',
  },
  {
    range: '3–5',
    category: 'Moderate',
    guidance: 'Seek shade midday; clothing, hat, sunscreen advised.',
  },
  {
    range: '6–7',
    category: 'High',
    guidance: 'Reduce midday sun; protective clothing and sunscreen essential.',
  },
  {
    range: '8–10',
    category: 'Very high',
    guidance: 'Minimize sun 10–16; full protection strongly recommended.',
  },
  {
    range: '11+',
    category: 'Extreme',
    guidance: 'Avoid unnecessary sun exposure; maximum protection.',
  },
];

/** WHO-style approximate relative UV increase ~10% per 1000 m (illustrative). */
export const ALTITUDE_RELATIVE_PER_1000_M = 0.1;

export interface SunbathingInput {
  weather: WeatherCondition;
  uvIndex: string;
  altitudePreset: AltitudePreset;
  customAltitude: string;
  altitudeUnit: AltitudeUnit;
  useSunscreen: 'yes' | 'no';
  phototype: Phototype;
  spfPreset: SpfPreset;
  customSpf: string;
  /** Optional minutes for erythemal dose estimate. */
  durationMinutes: string;
}

export interface SunbathingResult {
  uvIndex: number;
  weatherLabel: string;
  weatherNote: string;
  altitudeLabel: string;
  altitudeMeters: number | null;
  /** Illustrative relative factor vs sea level — not multiplied into dose. */
  altitudeRelativeFactor: number | null;
  altitudeAppliedToUvi: false;
  phototype: Phototype;
  phototypeLabel: string;
  phototypeNote: string;
  useSunscreen: boolean;
  spf: number | null;
  spfLabel: string;
  /** Lab-ideal UVB transmittance ≈ 1/SPF — educational only. */
  spfTransmittance: number | null;
  spfBlockedFraction: number | null;
  riskCategory: UvRiskCategory;
  riskGuidance: string;
  erythemalIrradianceWm2: number;
  durationMinutes: number | null;
  doseJm2: number | null;
  sed: number | null;
  safetyNotes: string[];
  modelNote: string;
  disclaimer: string;
}

export type SunbathingFieldErrors = {
  form?: string;
  uvIndex?: string;
  customAltitude?: string;
  customSpf?: string;
  durationMinutes?: string;
};

export function createEmptyInput(): SunbathingInput {
  return {
    weather: 'clear',
    uvIndex: '2',
    altitudePreset: 'sea-level',
    customAltitude: '',
    altitudeUnit: 'm',
    useSunscreen: 'no',
    phototype: 'III',
    spfPreset: '30',
    customSpf: '',
    durationMinutes: '60',
  };
}

export function createBlankInput(): SunbathingInput {
  return {
    weather: 'clear',
    uvIndex: '',
    altitudePreset: 'sea-level',
    customAltitude: '',
    altitudeUnit: 'm',
    useSunscreen: 'no',
    phototype: 'III',
    spfPreset: '30',
    customSpf: '',
    durationMinutes: '',
  };
}
