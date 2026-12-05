/**
 * Portrait Aspect Ratio Calculator — presets 9:16 / 2:3 / 4:5 / 3:2 (+ custom).
 * Note: 3:2 is landscape; kept because the product reference includes it.
 */

export type DimensionUnit = 'px' | 'cm' | 'mm' | 'in';

export type EditedDimension = 'width' | 'height';

export type AspectPresetId = '9-16' | '2-3' | '4-5' | '3-2' | 'custom';

export interface AspectPreset {
  id: AspectPresetId;
  label: string;
  ratioWidth: number;
  ratioHeight: number;
}

export const ASPECT_PRESETS: readonly AspectPreset[] = [
  { id: '9-16', label: '9:16', ratioWidth: 9, ratioHeight: 16 },
  { id: '2-3', label: '2:3', ratioWidth: 2, ratioHeight: 3 },
  { id: '4-5', label: '4:5', ratioWidth: 4, ratioHeight: 5 },
  { id: '3-2', label: '3:2', ratioWidth: 3, ratioHeight: 2 },
  { id: 'custom', label: 'Custom', ratioWidth: 9, ratioHeight: 16 },
];

export const DIMENSION_UNITS: readonly DimensionUnit[] = [
  'px',
  'cm',
  'mm',
  'in',
];

export const DIMENSION_UNIT_LABELS: Record<DimensionUnit, string> = {
  px: 'px',
  cm: 'cm',
  mm: 'mm',
  in: 'in',
};

export const MODEL_NOTE =
  'Height = width × (ratioHeight ÷ ratioWidth); width = height × (ratioWidth ÷ ratioHeight). Both fields share one unit label (px/cm/mm/in)—no cross-unit conversion. 3:2 is landscape; other presets are portrait-oriented.';

export const DISCLAIMER =
  'Educational sizing helper for images and video—not a guarantee of crop results, social-platform encoding, or print output.';

export interface PortraitAspectRatioInput {
  presetId: AspectPresetId;
  customRatioWidth: string;
  customRatioHeight: string;
  width: string;
  height: string;
  unit: DimensionUnit;
  lastEdited: EditedDimension;
}

export interface PortraitAspectRatioResult {
  presetId: AspectPresetId;
  ratioWidth: number;
  ratioHeight: number;
  ratioLabel: string;
  simplifiedRatioLabel: string;
  decimalRatio: number;
  width: number;
  height: number;
  unit: DimensionUnit;
  primaryLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type PortraitAspectRatioFieldErrors = {
  form?: string;
  width?: string;
  height?: string;
  customRatioWidth?: string;
  customRatioHeight?: string;
};

export function createEmptyInput(): PortraitAspectRatioInput {
  return {
    presetId: '9-16',
    customRatioWidth: '9',
    customRatioHeight: '16',
    width: '',
    height: '',
    unit: 'px',
    lastEdited: 'width',
  };
}

export function createBlankInput(): PortraitAspectRatioInput {
  return createEmptyInput();
}

export function getPreset(id: AspectPresetId): AspectPreset {
  return ASPECT_PRESETS.find((p) => p.id === id) ?? ASPECT_PRESETS[0]!;
}
