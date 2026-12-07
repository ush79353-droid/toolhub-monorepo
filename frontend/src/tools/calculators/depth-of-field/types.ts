/**
 * Depth of Field Calculator — hyperfocal / near / far limits (mm internally).
 */

export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';

export type SensorPresetId =
  | 'full-frame'
  | 'aps-h'
  | 'aps-c-canon'
  | 'aps-c-nikon'
  | 'mft'
  | 'one-inch'
  | 'one-1-7'
  | 'one-2-3'
  | 'medium-format-44x33'
  | 'custom';

export const LENGTH_UNITS: readonly {
  id: LengthUnit;
  label: string;
  toMm: number;
}[] = [
  { id: 'mm', label: 'mm', toMm: 1 },
  { id: 'cm', label: 'cm', toMm: 10 },
  { id: 'm', label: 'm', toMm: 1_000 },
  { id: 'in', label: 'in', toMm: 25.4 },
  { id: 'ft', label: 'ft', toMm: 304.8 },
];

/**
 * Sensor presets with CoC ≈ diagonal / 1500 (Zeiss-style).
 * Full-frame uses 0.029 mm per common DoF tables (≈ 43.27/1500).
 */
export const SENSOR_PRESETS: readonly {
  id: SensorPresetId;
  label: string;
  widthMm: number;
  heightMm: number;
  cocMm: number;
  note?: string;
}[] = [
  {
    id: 'full-frame',
    label: 'Full-frame (36×24 mm)',
    widthMm: 36,
    heightMm: 24,
    cocMm: 0.029,
  },
  {
    id: 'aps-h',
    label: 'APS-H (~27.9×18.6 mm)',
    widthMm: 27.9,
    heightMm: 18.6,
    cocMm: 0.022,
  },
  {
    id: 'aps-c-canon',
    label: 'APS-C Canon (~22.3×14.9 mm)',
    widthMm: 22.3,
    heightMm: 14.9,
    cocMm: 0.019,
  },
  {
    id: 'aps-c-nikon',
    label: 'APS-C Nikon/Sony (~23.5×15.6 mm)',
    widthMm: 23.5,
    heightMm: 15.6,
    cocMm: 0.019,
  },
  {
    id: 'mft',
    label: 'Micro Four Thirds (~17.3×13.0 mm)',
    widthMm: 17.3,
    heightMm: 13.0,
    cocMm: 0.015,
  },
  {
    id: 'one-inch',
    label: '1″ type (~13.2×8.8 mm)',
    widthMm: 13.2,
    heightMm: 8.8,
    cocMm: 0.011,
    note: 'Optical format name; CoC approximate.',
  },
  {
    id: 'one-1-7',
    label: '1/1.7″ type (~7.6×5.7 mm)',
    widthMm: 7.6,
    heightMm: 5.7,
    cocMm: 0.006,
    note: 'Optical format name; CoC approximate.',
  },
  {
    id: 'one-2-3',
    label: '1/2.3″ type (~6.17×4.55 mm)',
    widthMm: 6.17,
    heightMm: 4.55,
    cocMm: 0.005,
    note: 'Optical format name; CoC approximate.',
  },
  {
    id: 'medium-format-44x33',
    label: 'Medium format 44×33 mm',
    widthMm: 44,
    heightMm: 33,
    cocMm: 0.037,
  },
  {
    id: 'custom',
    label: 'Custom CoC',
    widthMm: 36,
    heightMm: 24,
    cocMm: 0.029,
  },
];

export const APERTURE_PRESETS = [
  1.2, 1.4, 1.8, 2, 2.8, 4, 5.6, 8, 11, 16, 22,
] as const;

export const MODEL_NOTE =
  'H = f²/(N·c) + f; Dn = H·s / (H + s − f); Df = H·s / (H − (s − f)). All lengths in mm internally. When the far denominator ≤ 0, Df and total DoF are Infinity.';

export const DISCLAIMER =
  'Thin-lens geometric DoF model. CoC values are conventional approximations (viewing conditions vary). Results are educational estimates, not lens certifications.';

export const GUIDANCE_NOTE =
  'Pick a sensor (sets CoC), enter focal length, aperture, and subject distance. Results and the diagram update automatically.';

export interface DepthOfFieldInput {
  sensorPreset: SensorPresetId;
  cocMm: string;
  focalLength: string;
  aperture: string;
  subjectDistance: string;
  distanceUnit: LengthUnit;
}

export interface DepthOfFieldResult {
  cocMm: number;
  focalLengthMm: number;
  aperture: number;
  subjectDistanceMm: number;
  hyperfocalMm: number;
  nearLimitMm: number;
  farLimitMm: number | null;
  farIsInfinity: boolean;
  totalDofMm: number | null;
  totalIsInfinity: boolean;
  frontDofMm: number;
  rearDofMm: number | null;
  rearIsInfinity: boolean;
  atOrBeyondHyperfocal: boolean;
  displayUnit: LengthUnit;
  summaryText: string;
  explanation: string;
}

export interface DepthOfFieldFieldErrors {
  form?: string;
  cocMm?: string;
  focalLength?: string;
  aperture?: string;
  subjectDistance?: string;
  distanceUnit?: string;
}

export function createDefaultInput(): DepthOfFieldInput {
  return {
    sensorPreset: 'full-frame',
    cocMm: '0.029',
    focalLength: '50',
    aperture: '2.8',
    subjectDistance: '2',
    distanceUnit: 'm',
  };
}

export function createEmptyInput(): DepthOfFieldInput {
  return createDefaultInput();
}

export function createBlankInput(): DepthOfFieldInput {
  return {
    sensorPreset: 'full-frame',
    cocMm: '',
    focalLength: '',
    aperture: '',
    subjectDistance: '',
    distanceUnit: 'm',
  };
}
