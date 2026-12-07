/**
 * PPI Calculator (Pixels Per Inch) — image + screen density modes.
 */

export type LengthUnit = 'in' | 'cm' | 'mm';

export type CalcMode =
  | 'ppi-from-dims'
  | 'dims-from-ppi'
  | 'pixels-from-ppi'
  | 'screen-ppi';

export type PpiPresetId =
  | '72'
  | '96'
  | '120'
  | '150'
  | '200'
  | '240'
  | '300'
  | '350'
  | '600'
  | 'custom';

export const LENGTH_UNITS: readonly { id: LengthUnit; label: string }[] = [
  { id: 'in', label: 'Inches' },
  { id: 'cm', label: 'Centimeters' },
  { id: 'mm', label: 'Millimeters' },
];

export const PPI_PRESETS: readonly {
  id: PpiPresetId;
  label: string;
  ppi: number | null;
}[] = [
  { id: '72', label: '72 PPI', ppi: 72 },
  { id: '96', label: '96 PPI', ppi: 96 },
  { id: '120', label: '120 PPI', ppi: 120 },
  { id: '150', label: '150 PPI', ppi: 150 },
  { id: '200', label: '200 PPI', ppi: 200 },
  { id: '240', label: '240 PPI', ppi: 240 },
  { id: '300', label: '300 PPI', ppi: 300 },
  { id: '350', label: '350 PPI', ppi: 350 },
  { id: '600', label: '600 PPI', ppi: 600 },
  { id: 'custom', label: 'Custom PPI', ppi: null },
];

export const MODEL_NOTE =
  'PPI = pixels ÷ inches (per axis). Screen mode: PPI = √(W²+H²) / diagonal inches. PPI is image/display pixel density — not printer DPI. Mismatched horizontal/vertical PPI means aspect ratios do not match.';

export const DISCLAIMER =
  'Educational density estimate. Perceived sharpness also depends on viewing distance, content, device, and processing. Classifications are indicative only.';

export const GUIDANCE_NOTE =
  'Choose a mode, enter pixel and physical dimensions (or screen diagonal), and review horizontal/vertical or diagonal PPI. Presets fill target PPI for reverse modes.';

export interface PpiInput {
  mode: CalcMode;
  widthPx: string;
  heightPx: string;
  physicalWidth: string;
  physicalHeight: string;
  physicalUnit: LengthUnit;
  ppiPreset: PpiPresetId;
  ppi: string;
  diagonal: string;
  diagonalUnit: LengthUnit;
}

export type DensityBand =
  | 'low'
  | 'limited'
  | 'moderate'
  | 'high'
  | 'print-standard'
  | 'very-high'
  | 'custom';

export interface PpiResult {
  mode: CalcMode;
  widthPx: number;
  heightPx: number;
  physicalWidthIn: number;
  physicalHeightIn: number;
  ppiX: number;
  ppiY: number;
  /** Present when axes match within tolerance; otherwise null (do not average). */
  effectivePpi: number | null;
  axesMatch: boolean;
  screenPpi: number | null;
  diagonalIn: number | null;
  totalPixels: number;
  megapixels: number;
  aspectRatioLabel: string;
  pixelsPerCm: number | null;
  densityBand: DensityBand;
  densityLabel: string;
  summaryText: string;
  explanation: string;
}

export interface PpiFieldErrors {
  form?: string;
  widthPx?: string;
  heightPx?: string;
  physicalWidth?: string;
  physicalHeight?: string;
  ppi?: string;
  diagonal?: string;
  physicalUnit?: string;
  diagonalUnit?: string;
}

export function createDefaultInput(): PpiInput {
  return {
    mode: 'ppi-from-dims',
    widthPx: '3000',
    heightPx: '2000',
    physicalWidth: '10',
    physicalHeight: '6.66666666667',
    physicalUnit: 'in',
    ppiPreset: '300',
    ppi: '300',
    diagonal: '24',
    diagonalUnit: 'in',
  };
}

export function createEmptyInput(): PpiInput {
  return createDefaultInput();
}

export function createBlankInput(): PpiInput {
  return {
    mode: 'ppi-from-dims',
    widthPx: '',
    heightPx: '',
    physicalWidth: '',
    physicalHeight: '',
    physicalUnit: 'in',
    ppiPreset: '300',
    ppi: '',
    diagonal: '',
    diagonalUnit: 'in',
  };
}
