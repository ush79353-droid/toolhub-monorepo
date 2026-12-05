/**
 * 16:9 Aspect Ratio Calculator — width/height linked by 16:9.
 * Physical units convert via millimeters; px uses CSS 96 dpi (1 in = 96 px).
 */

export const RATIO_WIDTH = 16;
export const RATIO_HEIGHT = 9;
export const DECIMAL_RATIO = RATIO_WIDTH / RATIO_HEIGHT; // ≈ 1.777…
export const STANDARD_RATIO_LABEL = '16:9';
export const SIMPLIFIED_RATIO_LABEL = '16:9';

export type DimensionUnit = 'px' | 'cm' | 'mm' | 'in' | 'm';

export type EditedDimension = 'width' | 'height';

export const DIMENSION_UNITS: readonly DimensionUnit[] = [
  'px',
  'cm',
  'mm',
  'in',
  'm',
];

export const DIMENSION_UNIT_LABELS: Record<DimensionUnit, string> = {
  px: 'px',
  cm: 'cm',
  mm: 'mm',
  in: 'in',
  m: 'm',
};

export const MODEL_NOTE =
  'Height = width × 9/16; width = height × 16/9. Standard designation is 16:9 (already in lowest terms). Physical units convert via millimeters; pixels use the CSS reference of 96 px = 1 in.';

export const DISCLAIMER =
  'Educational sizing helper for images, video, and displays—not a guarantee of device, print, or encoding compatibility.';

export interface AspectRatio169Input {
  width: string;
  height: string;
  unit: DimensionUnit;
  lastEdited: EditedDimension;
}

export interface AspectRatio169Result {
  width: number;
  height: number;
  unit: DimensionUnit;
  ratioLabel: string;
  simplifiedRatioLabel: string;
  decimalRatio: number;
  lastEdited: EditedDimension;
  widthLabel: string;
  heightLabel: string;
  primaryLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type AspectRatio169FieldErrors = {
  form?: string;
  width?: string;
  height?: string;
};

export function createEmptyInput(): AspectRatio169Input {
  return {
    width: '',
    height: '',
    unit: 'cm',
    lastEdited: 'width',
  };
}

export function createBlankInput(): AspectRatio169Input {
  return createEmptyInput();
}
