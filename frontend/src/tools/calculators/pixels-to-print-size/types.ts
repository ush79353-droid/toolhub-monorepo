/**
 * Pixels to Print Size Calculator — PPI ↔ physical print dimensions.
 */

export type PrintUnit = 'in' | 'cm' | 'mm';

export type CalcMode = 'pixels-to-print' | 'print-to-ppi' | 'print-to-pixels';

export type PpiPresetId =
  | '72'
  | '96'
  | '150'
  | '200'
  | '240'
  | '300'
  | '350'
  | 'custom';

export const CM_PER_INCH = 2.54;
export const MM_PER_INCH = 25.4;

export const PPI_PRESETS: readonly {
  id: PpiPresetId;
  label: string;
  ppi: number | null;
}[] = [
  { id: '72', label: '72 PPI', ppi: 72 },
  { id: '96', label: '96 PPI', ppi: 96 },
  { id: '150', label: '150 PPI', ppi: 150 },
  { id: '200', label: '200 PPI', ppi: 200 },
  { id: '240', label: '240 PPI', ppi: 240 },
  { id: '300', label: '300 PPI', ppi: 300 },
  { id: '350', label: '350 PPI', ppi: 350 },
  { id: 'custom', label: 'Custom PPI', ppi: null },
];

export const PRINT_UNITS: readonly { id: PrintUnit; label: string }[] = [
  { id: 'in', label: 'Inches' },
  { id: 'cm', label: 'Centimeters' },
  { id: 'mm', label: 'Millimeters' },
];

export const MODEL_NOTE =
  'Print size (inches) = pixels / PPI. PPI is image pixel density for print layout — not printer DPI (ink dots). Changing PPI without resampling does not create more image detail.';

export const DISCLAIMER =
  'Educational print-layout estimate. Perceived quality also depends on viewing distance, paper, printer capability, sharpening, and image content.';

export const GUIDANCE_NOTE =
  'Enter pixel width/height and PPI to get physical print size, or use reverse modes for required PPI or required pixels. Output units convert inches ↔ cm ↔ mm.';

export interface PixelsToPrintSizeInput {
  mode: CalcMode;
  widthPx: string;
  heightPx: string;
  ppiPreset: PpiPresetId;
  ppi: string;
  printWidth: string;
  printHeight: string;
  printUnit: PrintUnit;
}

export type QualityBand =
  | 'low'
  | 'screen'
  | 'moderate'
  | 'good'
  | 'high'
  | 'standard'
  | 'very-high'
  | 'custom';

export interface PixelsToPrintSizeResult {
  widthPx: number;
  heightPx: number;
  ppi: number;
  printWidthIn: number;
  printHeightIn: number;
  printWidthCm: number;
  printHeightCm: number;
  printWidthMm: number;
  printHeightMm: number;
  displayWidth: number;
  displayHeight: number;
  printUnit: PrintUnit;
  totalPixels: number;
  megapixels: number;
  aspectRatioLabel: string;
  aspectDecimal: number;
  qualityBand: QualityBand;
  qualityLabel: string;
  mode: CalcMode;
  summaryText: string;
  explanation: string;
}

export interface PixelsToPrintSizeFieldErrors {
  form?: string;
  widthPx?: string;
  heightPx?: string;
  ppi?: string;
  printWidth?: string;
  printHeight?: string;
  printUnit?: string;
}

export function createDefaultInput(): PixelsToPrintSizeInput {
  return {
    mode: 'pixels-to-print',
    widthPx: '3000',
    heightPx: '2000',
    ppiPreset: '300',
    ppi: '300',
    printWidth: '10',
    printHeight: '6.66666666667',
    printUnit: 'in',
  };
}

export function createEmptyInput(): PixelsToPrintSizeInput {
  return createDefaultInput();
}

export function createBlankInput(): PixelsToPrintSizeInput {
  return {
    mode: 'pixels-to-print',
    widthPx: '',
    heightPx: '',
    ppiPreset: '300',
    ppi: '',
    printWidth: '',
    printHeight: '',
    printUnit: 'in',
  };
}
