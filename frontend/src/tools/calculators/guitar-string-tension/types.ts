/**
 * Guitar String Tension Calculator — T = 4 μ L² f² (SI).
 */

export type LengthUnit = 'in' | 'mm' | 'cm';
export type GaugeUnit = 'in' | 'mm';
export type DensityUnit = 'kg/m' | 'g/m' | 'lb/in' | 'lb/ft';
export type TensionUnit = 'N' | 'kgf' | 'lbf';
export type FrequencyMode = 'pitch' | 'custom';

export type NoteName =
  | 'C'
  | 'C#'
  | 'D'
  | 'D#'
  | 'E'
  | 'F'
  | 'F#'
  | 'G'
  | 'G#'
  | 'A'
  | 'A#'
  | 'B';

export type StringTypeId =
  | 'plain-steel'
  | 'nickel-plated'
  | 'pure-nickel'
  | 'stainless'
  | 'phosphor-bronze'
  | 'bronze'
  | 'custom';

export const MM_PER_INCH = 25.4;
export const M_PER_INCH = 0.0254;
export const A4_DEFAULT_HZ = 440;
export const STEEL_DENSITY_KG_M3 = 7850;

/** Material density for plain-wire estimates only (kg/m³). */
export const PLAIN_MATERIAL_DENSITY: Partial<Record<StringTypeId, number>> = {
  'plain-steel': 7850,
  'nickel-plated': 7900,
  'pure-nickel': 8900,
  stainless: 8000,
};

export const LENGTH_UNITS: readonly {
  id: LengthUnit;
  label: string;
  short: string;
}[] = [
  { id: 'in', label: 'Inches (in)', short: 'in' },
  { id: 'mm', label: 'Millimeters (mm)', short: 'mm' },
  { id: 'cm', label: 'Centimeters (cm)', short: 'cm' },
];

export const GAUGE_UNITS: readonly {
  id: GaugeUnit;
  label: string;
}[] = [
  { id: 'in', label: 'Inches' },
  { id: 'mm', label: 'Millimeters' },
];

export const DENSITY_UNITS: readonly {
  id: DensityUnit;
  label: string;
}[] = [
  { id: 'kg/m', label: 'kg/m' },
  { id: 'g/m', label: 'g/m' },
  { id: 'lb/in', label: 'lb/in' },
  { id: 'lb/ft', label: 'lb/ft' },
];

export const TENSION_UNITS: readonly {
  id: TensionUnit;
  label: string;
}[] = [
  { id: 'lbf', label: 'Pounds-force (lbf)' },
  { id: 'N', label: 'Newtons (N)' },
  { id: 'kgf', label: 'Kilograms-force (kgf)' },
];

export const NOTE_NAMES: readonly NoteName[] = [
  'C',
  'C#',
  'D',
  'D#',
  'E',
  'F',
  'F#',
  'G',
  'G#',
  'A',
  'A#',
  'B',
];

export const STRING_TYPES: readonly {
  id: StringTypeId;
  label: string;
  wound: boolean;
  description: string;
}[] = [
  {
    id: 'plain-steel',
    label: 'Plain steel',
    wound: false,
    description: 'Solid plain wire — density may be estimated from gauge.',
  },
  {
    id: 'nickel-plated',
    label: 'Nickel-plated steel',
    wound: false,
    description: 'Plain nickel-plated wire estimate when gauge is entered.',
  },
  {
    id: 'pure-nickel',
    label: 'Pure nickel',
    wound: false,
    description: 'Plain pure-nickel estimate when gauge is entered.',
  },
  {
    id: 'stainless',
    label: 'Stainless steel',
    wound: false,
    description: 'Plain stainless estimate when gauge is entered.',
  },
  {
    id: 'phosphor-bronze',
    label: 'Phosphor bronze',
    wound: true,
    description: 'Typically wound — enter manufacturer unit weight.',
  },
  {
    id: 'bronze',
    label: 'Bronze',
    wound: true,
    description: 'Typically wound — enter manufacturer unit weight.',
  },
  {
    id: 'custom',
    label: 'Custom string',
    wound: true,
    description: 'Enter linear mass density from string data.',
  },
];

export const SCALE_PRESETS = [
  { inches: 24, label: '24″' },
  { inches: 24.75, label: '24.75″' },
  { inches: 25, label: '25″' },
  { inches: 25.5, label: '25.5″' },
  { inches: 26, label: '26″' },
  { inches: 27, label: '27″' },
] as const;

export const GAUGE_PRESETS_IN = [
  0.008, 0.009, 0.01, 0.011, 0.012, 0.013, 0.014, 0.016, 0.018, 0.02, 0.024,
  0.026, 0.032, 0.042, 0.046, 0.052, 0.056,
] as const;

export const TUNING_PRESETS: readonly {
  id: string;
  label: string;
  note: NoteName;
  octave: number;
}[] = [
  { id: 'e4', label: 'High E (E4)', note: 'E', octave: 4 },
  { id: 'b3', label: 'B (B3)', note: 'B', octave: 3 },
  { id: 'g3', label: 'G (G3)', note: 'G', octave: 3 },
  { id: 'd3', label: 'D (D3)', note: 'D', octave: 3 },
  { id: 'a2', label: 'A (A2)', note: 'A', octave: 2 },
  { id: 'e2', label: 'Low E (E2)', note: 'E', octave: 2 },
];

export const MODEL_NOTE =
  'T = 4μL²f² with L in meters, μ in kg/m, f in Hz, T in newtons. Plain-wire μ from gauge×material density is an estimate; wound strings need manufacturer unit weight.';

export const DISCLAIMER =
  'Educational ideal-string model. Real strings, compensation, and setup differ. Do not treat plain-wire estimates as manufacturer specs for wound strings.';

export const GUIDANCE_NOTE =
  'Enter scale length, pitch (or Hz), string type, gauge, and unit weight. Tension updates live in N, kgf, or lbf.';

export type DensitySource = 'user' | 'estimated' | 'none';

export interface GuitarStringTensionInput {
  scaleLength: string;
  lengthUnit: LengthUnit;
  note: NoteName;
  octave: number;
  frequencyMode: FrequencyMode;
  frequencyHz: string;
  a4Hz: string;
  stringType: StringTypeId;
  gauge: string;
  gaugeUnit: GaugeUnit;
  density: string;
  densityUnit: DensityUnit;
  /** When true, keep user density even if plain estimate available. */
  densityLocked: boolean;
  tensionUnit: TensionUnit;
}

export interface GuitarStringTensionResult {
  scaleLengthM: number;
  scaleLengthLabel: string;
  noteLabel: string;
  midi: number;
  frequencyHz: number;
  frequencyLabel: string;
  frequencyMode: FrequencyMode;
  stringTypeLabel: string;
  gaugeM: number;
  gaugeLabel: string;
  densityKgPerM: number;
  densityLabel: string;
  densitySource: DensitySource;
  densitySourceNote: string;
  tensionN: number;
  tensionDisplay: number;
  tensionLabel: string;
  tensionUnit: TensionUnit;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type GuitarStringTensionFieldErrors = {
  scaleLength?: string;
  frequencyHz?: string;
  gauge?: string;
  density?: string;
  a4Hz?: string;
  form?: string;
};

export function createEmptyInput(): GuitarStringTensionInput {
  return {
    scaleLength: '25.5',
    lengthUnit: 'in',
    note: 'E',
    octave: 4,
    frequencyMode: 'pitch',
    frequencyHz: '',
    a4Hz: '440',
    stringType: 'plain-steel',
    gauge: '0.010',
    gaugeUnit: 'in',
    density: '',
    densityUnit: 'kg/m',
    densityLocked: false,
    tensionUnit: 'lbf',
  };
}

export function createBlankInput(): GuitarStringTensionInput {
  return createEmptyInput();
}
