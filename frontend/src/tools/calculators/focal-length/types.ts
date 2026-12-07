/**
 * Focal Length Calculator — thin-lens + magnification + AOV.
 */

export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';

export type CalcMode =
  | 'focal-from-sizes'
  | 'focal-from-distances'
  | 'image-distance'
  | 'aov-only';

export type SensorPresetId =
  | 'full-frame'
  | 'aps-c'
  | 'aps-c-canon'
  | 'mft'
  | 'super-35'
  | 'one-inch'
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

export const SIZE_UNITS = LENGTH_UNITS.filter((u) => u.id !== 'ft');

export const MODE_OPTIONS: readonly { id: CalcMode; label: string }[] = [
  { id: 'focal-from-sizes', label: 'Focal length from sizes + distance' },
  { id: 'focal-from-distances', label: 'Focal length from u & v' },
  { id: 'image-distance', label: 'Image distance from f & u' },
  { id: 'aov-only', label: 'Angle of view only' },
];

/** Approximate sensor sizes (mm). Shared by calculator + article table. */
export const SENSOR_PRESETS: readonly {
  id: SensorPresetId;
  label: string;
  widthMm: number;
  heightMm: number;
  note?: string;
}[] = [
  { id: 'full-frame', label: 'Full-frame (36×24 mm)', widthMm: 36, heightMm: 24 },
  {
    id: 'aps-c',
    label: 'APS-C (~23.5×15.6 mm)',
    widthMm: 23.5,
    heightMm: 15.6,
  },
  {
    id: 'aps-c-canon',
    label: 'Canon APS-C (~22.3×14.9 mm)',
    widthMm: 22.3,
    heightMm: 14.9,
  },
  {
    id: 'mft',
    label: 'Micro Four Thirds (~17.3×13.0 mm)',
    widthMm: 17.3,
    heightMm: 13.0,
  },
  {
    id: 'super-35',
    label: 'Super 35 (~24.89×18.66 mm)',
    widthMm: 24.89,
    heightMm: 18.66,
    note: 'Common cinema aperture reference; bodies vary.',
  },
  {
    id: 'one-inch',
    label: '1″ type (~13.2×8.8 mm)',
    widthMm: 13.2,
    heightMm: 8.8,
    note: 'Optical format name, not a literal 1″ diagonal.',
  },
  { id: 'custom', label: 'Custom sensor', widthMm: 36, heightMm: 24 },
];

export const MODEL_NOTE =
  'Thin-lens: 1/f = 1/u + 1/v with m = hi/ho = v/u → f = m·u/(1+m) = u·hi/(ho+hi). AOV = 2·atan(d/(2f)). Distances from principal planes; real lenses may differ (focus breathing, compound optics).';

export const DISCLAIMER =
  'Educational thin-lens / rectilinear estimate. Effective focal length and principal-plane locations vary by lens design. Verify critical optics against manufacturer data.';

export const GUIDANCE_NOTE =
  'Enter object size, image size, and object distance to get magnification and focal length, or use another mode for u/v or AOV. Pick a sensor for horizontal/vertical/diagonal angles.';

export interface FocalLengthInput {
  mode: CalcMode;
  objectSize: string;
  objectSizeUnit: LengthUnit;
  imageSize: string;
  imageSizeUnit: LengthUnit;
  objectDistance: string;
  objectDistanceUnit: LengthUnit;
  imageDistance: string;
  imageDistanceUnit: LengthUnit;
  focalLength: string;
  focalLengthUnit: LengthUnit;
  sensorPreset: SensorPresetId;
  sensorWidth: string;
  sensorHeight: string;
}

export interface FocalLengthResult {
  mode: CalcMode;
  magnification: number | null;
  objectDistanceMm: number | null;
  imageDistanceMm: number | null;
  focalLengthMm: number | null;
  sensorWidthMm: number;
  sensorHeightMm: number;
  aovHDeg: number | null;
  aovVDeg: number | null;
  aovDDeg: number | null;
  summaryText: string;
  explanation: string;
}

export interface FocalLengthFieldErrors {
  form?: string;
  objectSize?: string;
  imageSize?: string;
  objectDistance?: string;
  imageDistance?: string;
  focalLength?: string;
  sensorWidth?: string;
  sensorHeight?: string;
}

export function createDefaultInput(): FocalLengthInput {
  return {
    mode: 'focal-from-sizes',
    objectSize: '100',
    objectSizeUnit: 'mm',
    imageSize: '10',
    imageSizeUnit: 'mm',
    objectDistance: '1000',
    objectDistanceUnit: 'mm',
    imageDistance: '111.111',
    imageDistanceUnit: 'mm',
    focalLength: '50',
    focalLengthUnit: 'mm',
    sensorPreset: 'full-frame',
    sensorWidth: '36',
    sensorHeight: '24',
  };
}

export function createEmptyInput(): FocalLengthInput {
  return createDefaultInput();
}

export function createBlankInput(): FocalLengthInput {
  return {
    mode: 'focal-from-sizes',
    objectSize: '',
    objectSizeUnit: 'mm',
    imageSize: '',
    imageSizeUnit: 'mm',
    objectDistance: '',
    objectDistanceUnit: 'mm',
    imageDistance: '',
    imageDistanceUnit: 'mm',
    focalLength: '',
    focalLengthUnit: 'mm',
    sensorPreset: 'full-frame',
    sensorWidth: '',
    sensorHeight: '',
  };
}
