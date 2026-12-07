/**
 * Crop Factor Calculator — sensor diagonal CF vs 35mm full-frame.
 */

export type CalcMode = 'to-equivalent' | 'from-equivalent';

export type SensorPresetId =
  | 'full-frame'
  | 'aps-h'
  | 'aps-c-canon'
  | 'aps-c-nikon'
  | 'mft'
  | 'four-thirds'
  | 'one-inch'
  | 'one-1-7'
  | 'one-2-3'
  | 'medium-format-44x33'
  | 'custom';

export const MODE_OPTIONS: readonly { id: CalcMode; label: string }[] = [
  { id: 'to-equivalent', label: 'Actual → 35mm equivalent' },
  { id: 'from-equivalent', label: '35mm equivalent → actual' },
];

/** Approximate published sensor sizes (mm). Inch labels are optical formats, not literal diagonals. */
export const SENSOR_PRESETS: readonly {
  id: SensorPresetId;
  label: string;
  widthMm: number;
  heightMm: number;
  note?: string;
}[] = [
  { id: 'full-frame', label: 'Full-frame (36×24 mm)', widthMm: 36, heightMm: 24 },
  { id: 'aps-h', label: 'APS-H (~27.9×18.6 mm)', widthMm: 27.9, heightMm: 18.6 },
  {
    id: 'aps-c-canon',
    label: 'APS-C Canon (~22.3×14.9 mm)',
    widthMm: 22.3,
    heightMm: 14.9,
  },
  {
    id: 'aps-c-nikon',
    label: 'APS-C Nikon/Sony (~23.5×15.6 mm)',
    widthMm: 23.5,
    heightMm: 15.6,
  },
  {
    id: 'mft',
    label: 'Micro Four Thirds (~17.3×13.0 mm)',
    widthMm: 17.3,
    heightMm: 13.0,
  },
  {
    id: 'four-thirds',
    label: 'Four Thirds (~17.3×13.0 mm)',
    widthMm: 17.3,
    heightMm: 13.0,
  },
  {
    id: 'one-inch',
    label: '1″ type (~13.2×8.8 mm)',
    widthMm: 13.2,
    heightMm: 8.8,
    note: 'Optical format name, not a 1″ diagonal.',
  },
  {
    id: 'one-1-7',
    label: '1/1.7″ type (~7.6×5.7 mm)',
    widthMm: 7.6,
    heightMm: 5.7,
    note: 'Optical format name; dimensions approximate.',
  },
  {
    id: 'one-2-3',
    label: '1/2.3″ type (~6.17×4.55 mm)',
    widthMm: 6.17,
    heightMm: 4.55,
    note: 'Optical format name; dimensions approximate.',
  },
  {
    id: 'medium-format-44x33',
    label: 'Medium format 44×33 mm',
    widthMm: 44,
    heightMm: 33,
  },
  { id: 'custom', label: 'Custom sensor', widthMm: 36, heightMm: 24 },
];

export const APERTURE_PRESETS = [
  1.4, 1.8, 2, 2.8, 4, 5.6, 8, 11, 16,
] as const;

export const MODEL_NOTE =
  'Crop factor CF = D_FF / D_sensor with D_FF = √(36²+24²) ≈ 43.27 mm. F_eq = F × CF. Horizontal/vertical crop ratios may differ when aspect ratios differ. CF does not change physical focal length or f-number for exposure.';

export const DISCLAIMER =
  'Sensor sizes are approximate and manufacturer-specific. Equivalent focal length describes field-of-view relationship vs full-frame, not optical zoom or a changed lens. Equivalent f-number is for depth-of-field comparison only.';

export const GUIDANCE_NOTE =
  'Select your sensor (or enter custom mm), then convert actual focal length to 35mm equivalent — or reverse. Optional aperture shows DOF-comparable f-number × CF.';

export interface CropFactorInput {
  mode: CalcMode;
  sensorPreset: SensorPresetId;
  sensorWidth: string;
  sensorHeight: string;
  actualFocal: string;
  equivalentFocal: string;
  aperture: string;
}

export interface CropFactorResult {
  widthMm: number;
  heightMm: number;
  diagonalMm: number;
  fullFrameDiagonalMm: number;
  cropFactor: number;
  cropFactorH: number;
  cropFactorV: number;
  actualFocalMm: number;
  equivalentFocalMm: number;
  aperture: number | null;
  equivalentAperture: number | null;
  summaryText: string;
  explanation: string;
}

export interface CropFactorFieldErrors {
  form?: string;
  sensorWidth?: string;
  sensorHeight?: string;
  actualFocal?: string;
  equivalentFocal?: string;
  aperture?: string;
}

export function createDefaultInput(): CropFactorInput {
  return {
    mode: 'to-equivalent',
    sensorPreset: 'aps-c-nikon',
    sensorWidth: '23.5',
    sensorHeight: '15.6',
    actualFocal: '50',
    equivalentFocal: '75',
    aperture: '2.8',
  };
}

export function createEmptyInput(): CropFactorInput {
  return createDefaultInput();
}

export function createBlankInput(): CropFactorInput {
  return {
    mode: 'to-equivalent',
    sensorPreset: 'aps-c-nikon',
    sensorWidth: '',
    sensorHeight: '',
    actualFocal: '',
    equivalentFocal: '',
    aperture: '',
  };
}
