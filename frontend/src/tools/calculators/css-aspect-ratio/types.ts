/**
 * CSS Aspect Ratio Calculator — presets + custom ratio → width/height.
 */

export type DimensionUnit = 'px' | 'cm' | 'mm' | 'in' | '%';

export type EditedDimension = 'width' | 'height';

export type AspectPresetId =
  | 'hd-16-9'
  | '16-10'
  | '16-9'
  | '17-10'
  | '5-4'
  | '5-3'
  | '4-3'
  | '3-2'
  | '1-1'
  | '3-4'
  | '9-16'
  | 'custom';

export interface AspectPreset {
  id: AspectPresetId;
  label: string;
  ratioWidth: number;
  ratioHeight: number;
}

export const ASPECT_PRESETS: readonly AspectPreset[] = [
  { id: 'hd-16-9', label: '4K / HD / FHD (16:9)', ratioWidth: 16, ratioHeight: 9 },
  { id: '16-10', label: '16:10', ratioWidth: 16, ratioHeight: 10 },
  { id: '16-9', label: '16:9', ratioWidth: 16, ratioHeight: 9 },
  { id: '17-10', label: '17:10', ratioWidth: 17, ratioHeight: 10 },
  { id: '5-4', label: '5:4', ratioWidth: 5, ratioHeight: 4 },
  { id: '5-3', label: '5:3', ratioWidth: 5, ratioHeight: 3 },
  { id: '4-3', label: '4:3', ratioWidth: 4, ratioHeight: 3 },
  { id: '3-2', label: '3:2', ratioWidth: 3, ratioHeight: 2 },
  { id: '1-1', label: '1:1', ratioWidth: 1, ratioHeight: 1 },
  { id: '3-4', label: '3:4', ratioWidth: 3, ratioHeight: 4 },
  { id: '9-16', label: '9:16', ratioWidth: 9, ratioHeight: 16 },
  { id: 'custom', label: 'Custom', ratioWidth: 16, ratioHeight: 9 },
];

export const DIMENSION_UNITS: readonly DimensionUnit[] = [
  'px',
  'cm',
  'mm',
  'in',
  '%',
];

export const DIMENSION_UNIT_LABELS: Record<DimensionUnit, string> = {
  px: 'px',
  cm: 'cm',
  mm: 'mm',
  in: 'in',
  '%': '%',
};

export const MODEL_NOTE =
  'Height = width × (ratioHeight ÷ ratioWidth); width = height × (ratioWidth ÷ ratioHeight). Presets set the CSS aspect-ratio pair. Custom lets you enter both ratio parts. Dimensions stay in the selected unit label (no physical conversion for %/px).';

export const DISCLAIMER =
  'Educational CSS layout helper—not a guarantee of device pixel ratios, image encoding, or browser quirks.';

export interface CssAspectRatioInput {
  presetId: AspectPresetId;
  customRatioWidth: string;
  customRatioHeight: string;
  width: string;
  height: string;
  unit: DimensionUnit;
  lastEdited: EditedDimension;
}

export interface CssAspectRatioResult {
  presetId: AspectPresetId;
  ratioWidth: number;
  ratioHeight: number;
  ratioLabel: string;
  simplifiedRatioLabel: string;
  decimalRatio: number;
  width: number;
  height: number;
  unit: DimensionUnit;
  cssSnippet: string;
  matchesPreset: boolean;
  primaryLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type CssAspectRatioFieldErrors = {
  form?: string;
  width?: string;
  height?: string;
  customRatioWidth?: string;
  customRatioHeight?: string;
};

export function createEmptyInput(): CssAspectRatioInput {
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

export function createBlankInput(): CssAspectRatioInput {
  return createEmptyInput();
}

export function getPreset(id: AspectPresetId): AspectPreset {
  return ASPECT_PRESETS.find((p) => p.id === id) ?? ASPECT_PRESETS[0]!;
}
