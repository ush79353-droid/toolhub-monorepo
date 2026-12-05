/**
 * Screen Ratio Calculator — aspect ratio from screen width × height.
 * HD and Full HD share 16:9 math; labels differ for UX only.
 */

export type DimensionUnit = 'px' | 'in' | 'cm' | 'mm';

export type EditedDimension = 'width' | 'height';

export type AspectPresetId =
  | '4-3'
  | 'hd-16-9'
  | 'fhd-16-9'
  | '16-10'
  | '21-9'
  | '32-9'
  | '1-1'
  | '3-2'
  | '5-4'
  | '2-1'
  | 'custom';

export interface AspectPreset {
  id: AspectPresetId;
  label: string;
  ratioWidth: number;
  ratioHeight: number;
  classification: string;
}

/** Unique math standards used for closest-match (no duplicate 16:9). */
export interface StandardRatio {
  label: string;
  ratioWidth: number;
  ratioHeight: number;
  classification: string;
}

export const ASPECT_PRESETS: readonly AspectPreset[] = [
  { id: '4-3', label: '4:3', ratioWidth: 4, ratioHeight: 3, classification: 'Standard' },
  {
    id: 'hd-16-9',
    label: 'HD / 16:9',
    ratioWidth: 16,
    ratioHeight: 9,
    classification: 'Widescreen',
  },
  {
    id: 'fhd-16-9',
    label: 'Full HD / 16:9',
    ratioWidth: 16,
    ratioHeight: 9,
    classification: 'Widescreen',
  },
  {
    id: '16-10',
    label: 'Widescreen / 16:10',
    ratioWidth: 16,
    ratioHeight: 10,
    classification: 'Widescreen',
  },
  {
    id: '21-9',
    label: 'Ultrawide / 21:9',
    ratioWidth: 21,
    ratioHeight: 9,
    classification: 'Ultrawide',
  },
  {
    id: '32-9',
    label: 'Super Ultrawide / 32:9',
    ratioWidth: 32,
    ratioHeight: 9,
    classification: 'Super ultrawide',
  },
  {
    id: '1-1',
    label: 'Square / 1:1',
    ratioWidth: 1,
    ratioHeight: 1,
    classification: 'Square',
  },
  { id: '3-2', label: '3:2', ratioWidth: 3, ratioHeight: 2, classification: 'Photography' },
  { id: '5-4', label: '5:4', ratioWidth: 5, ratioHeight: 4, classification: 'Standard display' },
  { id: '2-1', label: '2:1', ratioWidth: 2, ratioHeight: 1, classification: 'Cinema-like' },
  {
    id: 'custom',
    label: 'Custom',
    ratioWidth: 16,
    ratioHeight: 9,
    classification: 'Custom',
  },
];

export const STANDARD_RATIOS: readonly StandardRatio[] = [
  { label: '4:3', ratioWidth: 4, ratioHeight: 3, classification: 'Standard' },
  { label: '5:4', ratioWidth: 5, ratioHeight: 4, classification: 'Standard display' },
  { label: '3:2', ratioWidth: 3, ratioHeight: 2, classification: 'Photography' },
  { label: '16:10', ratioWidth: 16, ratioHeight: 10, classification: 'Widescreen' },
  { label: '16:9', ratioWidth: 16, ratioHeight: 9, classification: 'Widescreen' },
  { label: '2:1', ratioWidth: 2, ratioHeight: 1, classification: 'Cinema-like' },
  { label: '21:9', ratioWidth: 21, ratioHeight: 9, classification: 'Ultrawide' },
  { label: '32:9', ratioWidth: 32, ratioHeight: 9, classification: 'Super ultrawide' },
  { label: '1:1', ratioWidth: 1, ratioHeight: 1, classification: 'Square' },
];

/** Relative tolerance for closest-standard match (~2%). */
export const CLOSEST_RATIO_TOLERANCE = 0.02;

export const DIMENSION_UNITS: readonly DimensionUnit[] = [
  'px',
  'in',
  'cm',
  'mm',
];

export const DIMENSION_UNIT_LABELS: Record<DimensionUnit, string> = {
  px: 'px',
  in: 'in',
  cm: 'cm',
  mm: 'mm',
};

export const MODEL_NOTE =
  'Screen aspect ratio = width ÷ height (same unit). Simplified W:H uses GCD (decimals scaled ×1000). Missing side follows the selected preset. Closest standard is labeled separately and never replaces the actual simplified ratio.';

export const DISCLAIMER =
  'Educational display helper—not a guarantee of panel native resolution, overscan, or content encoding.';

export interface ScreenRatioInput {
  presetId: AspectPresetId;
  customRatioWidth: string;
  customRatioHeight: string;
  width: string;
  height: string;
  unit: DimensionUnit;
  lastEdited: EditedDimension;
}

export interface ScreenRatioResult {
  presetId: AspectPresetId;
  selectedRatioLabel: string;
  simplifiedRatioLabel: string;
  decimalRatio: number;
  decimalRatioLabel: string;
  width: number;
  height: number;
  unit: DimensionUnit;
  ratioWidth: number;
  ratioHeight: number;
  matchesSelected: boolean;
  closestStandardLabel: string | null;
  closestExact: boolean;
  classification: string;
  primaryLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type ScreenRatioFieldErrors = {
  form?: string;
  width?: string;
  height?: string;
  customRatioWidth?: string;
  customRatioHeight?: string;
};

export function createEmptyInput(): ScreenRatioInput {
  return {
    presetId: 'hd-16-9',
    customRatioWidth: '16',
    customRatioHeight: '9',
    width: '',
    height: '',
    unit: 'px',
    lastEdited: 'width',
  };
}

export function createBlankInput(): ScreenRatioInput {
  return createEmptyInput();
}

export function getPreset(id: AspectPresetId): AspectPreset {
  return ASPECT_PRESETS.find((p) => p.id === id) ?? ASPECT_PRESETS[1]!;
}
