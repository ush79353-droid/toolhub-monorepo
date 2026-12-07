/**
 * Hyperfocal Distance Calculator — types & sensor/CoC presets.
 * Sensor + CoC tables align with Depth of Field Calculator conventions.
 */

export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';

export type SensorPresetId =
  | 'full-frame'
  | 'aps-c-canon'
  | 'aps-c-nikon'
  | 'mft'
  | 'one-inch'
  | 'medium-format-44x33'
  | 'custom';

export type FocusMode = 'hyperfocal' | 'custom';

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

export const FOCAL_UNITS: readonly {
  id: LengthUnit;
  label: string;
  toMm: number;
}[] = [
  { id: 'mm', label: 'mm', toMm: 1 },
  { id: 'cm', label: 'cm', toMm: 10 },
  { id: 'in', label: 'in', toMm: 25.4 },
];

/**
 * CoC ≈ diagonal / 1500 (Zeiss-style). Full-frame uses 0.029 mm
 * (common DoF tables; ≈ 43.27/1500). Not a crop-factor substitute.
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
    label: 'Full Frame (36 × 24 mm)',
    widthMm: 36,
    heightMm: 24,
    cocMm: 0.029,
  },
  {
    id: 'aps-c-canon',
    label: 'APS-C Canon (22.3 × 14.9 mm)',
    widthMm: 22.3,
    heightMm: 14.9,
    cocMm: 0.019,
  },
  {
    id: 'aps-c-nikon',
    label: 'APS-C Nikon/Sony (23.5 × 15.6 mm)',
    widthMm: 23.5,
    heightMm: 15.6,
    cocMm: 0.019,
  },
  {
    id: 'mft',
    label: 'Micro Four Thirds (17.3 × 13 mm)',
    widthMm: 17.3,
    heightMm: 13.0,
    cocMm: 0.015,
  },
  {
    id: 'one-inch',
    label: '1-inch sensor (~13.2 × 8.8 mm)',
    widthMm: 13.2,
    heightMm: 8.8,
    cocMm: 0.011,
    note: 'Optical format name; CoC approximate.',
  },
  {
    id: 'medium-format-44x33',
    label: 'Medium Format (44 × 33 mm)',
    widthMm: 44,
    heightMm: 33,
    cocMm: 0.037,
  },
  {
    id: 'custom',
    label: 'Custom sensor size',
    widthMm: 36,
    heightMm: 24,
    cocMm: 0.029,
  },
];

export const APERTURE_PRESETS = [
  1.2, 1.4, 1.8, 2, 2.8, 4, 5.6, 8, 11, 16, 22,
] as const;

export const MODEL_NOTE =
  'H = f²/(N·c) + f; when focused at H, Dn = H·H/(H + H − f) and Df → ∞. All lengths in mm internally. CoC is a viewing convention, not crop factor.';

export const DISCLAIMER =
  'Thin-lens geometric model. Circle-of-confusion values are conventional approximations (output size and viewing distance vary). Educational estimates only.';

export const GUIDANCE_NOTE =
  'Choose sensor (sets CoC), focal length, and aperture. Results default to focusing at the hyperfocal distance. Open advanced settings for a custom focus distance.';

export interface HyperfocalInput {
  sensorPreset: SensorPresetId;
  sensorWidthMm: string;
  sensorHeightMm: string;
  cocMm: string;
  cocAuto: boolean;
  focalLength: string;
  focalUnit: LengthUnit;
  aperture: string;
  focusMode: FocusMode;
  focusDistance: string;
  distanceUnit: LengthUnit;
}

export interface HyperfocalResult {
  cocMm: number;
  focalLengthMm: number;
  aperture: number;
  focusDistanceMm: number;
  focusedAtHyperfocal: boolean;
  hyperfocalMm: number;
  nearLimitMm: number;
  farLimitMm: number | null;
  farIsInfinity: boolean;
  totalDofMm: number | null;
  totalIsInfinity: boolean;
  displayUnit: LengthUnit;
  sensorLabel: string;
  summaryText: string;
  explanation: string;
}

export interface HyperfocalFieldErrors {
  form?: string;
  sensorWidthMm?: string;
  sensorHeightMm?: string;
  cocMm?: string;
  focalLength?: string;
  aperture?: string;
  focusDistance?: string;
  distanceUnit?: string;
  focalUnit?: string;
}

export function createDefaultInput(): HyperfocalInput {
  return {
    sensorPreset: 'full-frame',
    sensorWidthMm: '36',
    sensorHeightMm: '24',
    cocMm: '0.029',
    cocAuto: true,
    focalLength: '50',
    focalUnit: 'mm',
    aperture: '8',
    focusMode: 'hyperfocal',
    focusDistance: '',
    distanceUnit: 'm',
  };
}

export function createEmptyInput(): HyperfocalInput {
  return createDefaultInput();
}

export function createBlankInput(): HyperfocalInput {
  return {
    sensorPreset: 'full-frame',
    sensorWidthMm: '',
    sensorHeightMm: '',
    cocMm: '',
    cocAuto: true,
    focalLength: '',
    focalUnit: 'mm',
    aperture: '',
    focusMode: 'hyperfocal',
    focusDistance: '',
    distanceUnit: 'm',
  };
}
