/**
 * Camera Field of View Calculator — rectilinear AOV / FOV geometry.
 *
 * AOV_i = 2·atan(S_i / (2·f))
 * FOV_i = 2·d·tan(AOV_i / 2)  ≡  d·S_i / f  (same units)
 */

export type CalcMode = 'fov' | 'distance' | 'focal-length';

export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';

export type SensorPresetId =
  | 'full-frame'
  | 'aps-c-canon'
  | 'aps-c-nikon'
  | 'mft'
  | 'one-inch'
  | 'custom';

export const MODE_OPTIONS: readonly { id: CalcMode; label: string }[] = [
  { id: 'fov', label: 'Field of view' },
  { id: 'distance', label: 'Required distance' },
  { id: 'focal-length', label: 'Required focal length' },
];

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

/** Sensor size in millimeters (width × height). */
export const SENSOR_PRESETS: readonly {
  id: SensorPresetId;
  label: string;
  widthMm: number;
  heightMm: number;
}[] = [
  { id: 'full-frame', label: 'Full-frame (36×24 mm)', widthMm: 36, heightMm: 24 },
  {
    id: 'aps-c-canon',
    label: 'APS-C Canon (22.3×14.9 mm)',
    widthMm: 22.3,
    heightMm: 14.9,
  },
  {
    id: 'aps-c-nikon',
    label: 'APS-C Nikon/Sony (23.5×15.6 mm)',
    widthMm: 23.5,
    heightMm: 15.6,
  },
  {
    id: 'mft',
    label: 'Micro Four Thirds (17.3×13.0 mm)',
    widthMm: 17.3,
    heightMm: 13.0,
  },
  {
    id: 'one-inch',
    label: '1″ type (13.2×8.8 mm)',
    widthMm: 13.2,
    heightMm: 8.8,
  },
  { id: 'custom', label: 'Custom sensor', widthMm: 36, heightMm: 24 },
];

export const MODEL_NOTE =
  'Rectilinear thin-lens model focused at infinity: AOV = 2·atan(S/(2f)); FOV = d·S/f (= 2·d·tan(AOV/2)). Subject plane perpendicular to the optical axis; no distortion or focus breathing.';

export const DISCLAIMER =
  'Planning estimate only. Real lenses have pupil/principal-plane offsets, distortion, and focus breathing. Verify critical framing against manufacturer data.';

export const GUIDANCE_NOTE =
  'Choose a calculation mode, set sensor size and focal length (or coverage), then review horizontal, vertical, and diagonal angle and field of view.';

export interface CameraFovInput {
  mode: CalcMode;
  sensorPreset: SensorPresetId;
  sensorWidth: string;
  sensorHeight: string;
  sensorUnit: LengthUnit;
  focalLength: string;
  focalUnit: LengthUnit;
  distance: string;
  distanceUnit: LengthUnit;
  /** Desired coverage for distance / focal-length modes (horizontal). */
  coverage: string;
  coverageUnit: LengthUnit;
  coverageAxis: 'horizontal' | 'vertical' | 'diagonal';
}

export interface CameraFovResult {
  mode: CalcMode;
  sensorWidthMm: number;
  sensorHeightMm: number;
  sensorDiagonalMm: number;
  focalLengthMm: number;
  distanceMm: number | null;
  aovHDeg: number;
  aovVDeg: number;
  aovDDeg: number;
  fovHMm: number | null;
  fovVMm: number | null;
  fovDMm: number | null;
  requiredDistanceMm: number | null;
  requiredFocalMm: number | null;
  cropFactor: number;
  summaryText: string;
  explanation: string;
}

export interface CameraFovFieldErrors {
  form?: string;
  sensorWidth?: string;
  sensorHeight?: string;
  focalLength?: string;
  distance?: string;
  coverage?: string;
}

export function createDefaultInput(): CameraFovInput {
  return {
    mode: 'fov',
    sensorPreset: 'full-frame',
    sensorWidth: '36',
    sensorHeight: '24',
    sensorUnit: 'mm',
    focalLength: '50',
    focalUnit: 'mm',
    distance: '5',
    distanceUnit: 'm',
    coverage: '3.6',
    coverageUnit: 'm',
    coverageAxis: 'horizontal',
  };
}

export function createEmptyInput(): CameraFovInput {
  return createDefaultInput();
}

export function createBlankInput(): CameraFovInput {
  return {
    mode: 'fov',
    sensorPreset: 'full-frame',
    sensorWidth: '',
    sensorHeight: '',
    sensorUnit: 'mm',
    focalLength: '',
    focalUnit: 'mm',
    distance: '',
    distanceUnit: 'm',
    coverage: '',
    coverageUnit: 'm',
    coverageAxis: 'horizontal',
  };
}
