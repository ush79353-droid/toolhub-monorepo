/**
 * Pixels to Print Size — pure engine (no React / HTTP / Mongo).
 */

import {
  simplifyAspectRatio,
} from '@/tools/calculators/aspect-ratio/calculation';
import {
  CM_PER_INCH,
  DISCLAIMER,
  MM_PER_INCH,
  MODEL_NOTE,
  type CalcMode,
  type PixelsToPrintSizeResult,
  type PrintUnit,
  type QualityBand,
} from './types';

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

export function pixelsToInches(pixels: number, ppi: number): number {
  if (!(pixels > 0) || !(ppi > 0)) return NaN;
  return clean(pixels / ppi);
}

export function inchesToPixels(inches: number, ppi: number): number {
  if (!(inches > 0) || !(ppi > 0)) return NaN;
  return clean(inches * ppi);
}

export function requiredPpi(pixels: number, inches: number): number {
  if (!(pixels > 0) || !(inches > 0)) return NaN;
  return clean(pixels / inches);
}

export function inchesToCm(inches: number): number {
  return clean(inches * CM_PER_INCH);
}

export function inchesToMm(inches: number): number {
  return clean(inches * MM_PER_INCH);
}

export function cmToInches(cm: number): number {
  return clean(cm / CM_PER_INCH);
}

export function mmToInches(mm: number): number {
  return clean(mm / MM_PER_INCH);
}

export function toInches(value: number, unit: PrintUnit): number {
  if (!(value > 0)) return NaN;
  if (unit === 'in') return value;
  if (unit === 'cm') return cmToInches(value);
  return mmToInches(value);
}

export function fromInches(inches: number, unit: PrintUnit): number {
  if (!Number.isFinite(inches)) return NaN;
  if (unit === 'in') return inches;
  if (unit === 'cm') return inchesToCm(inches);
  return inchesToMm(inches);
}

export function totalPixels(widthPx: number, heightPx: number): number {
  if (!(widthPx > 0) || !(heightPx > 0)) return NaN;
  return clean(widthPx * heightPx);
}

export function megapixels(widthPx: number, heightPx: number): number {
  const p = totalPixels(widthPx, heightPx);
  if (!Number.isFinite(p)) return NaN;
  return clean(p / 1_000_000);
}

export function classifyPpi(ppi: number): {
  band: QualityBand;
  label: string;
} {
  if (!(ppi > 0)) return { band: 'custom', label: 'Invalid PPI' };
  if (ppi < 84) return { band: 'low', label: 'Low print resolution (~72 PPI class)' };
  if (ppi < 120) return { band: 'screen', label: 'Screen-oriented resolution (~96 PPI)' };
  if (ppi < 175) return { band: 'moderate', label: 'Moderate print resolution (~150 PPI)' };
  if (ppi < 220) return { band: 'good', label: 'Good general print resolution (~200 PPI)' };
  if (ppi < 270) return { band: 'high', label: 'High-quality print resolution (~240 PPI)' };
  if (ppi < 325) return { band: 'standard', label: 'Common high-quality print standard (~300 PPI)' };
  if (ppi < 400) return { band: 'very-high', label: 'Very high print resolution (~350 PPI)' };
  return { band: 'custom', label: 'Custom / specialty print resolution' };
}

export function formatMeasure(value: number, digits = 4): string {
  if (!Number.isFinite(value)) return '—';
  return String(Number(value.toPrecision(digits)));
}

export function buildPixelsToPrintResult(params: {
  widthPx: number;
  heightPx: number;
  ppi: number;
  printUnit: PrintUnit;
  mode: CalcMode;
}): PixelsToPrintSizeResult {
  const { widthPx, heightPx, ppi, printUnit, mode } = params;
  const printWidthIn = pixelsToInches(widthPx, ppi);
  const printHeightIn = pixelsToInches(heightPx, ppi);
  const printWidthCm = inchesToCm(printWidthIn);
  const printHeightCm = inchesToCm(printHeightIn);
  const printWidthMm = inchesToMm(printWidthIn);
  const printHeightMm = inchesToMm(printHeightIn);
  const displayWidth = fromInches(printWidthIn, printUnit);
  const displayHeight = fromInches(printHeightIn, printUnit);
  const pixels = totalPixels(widthPx, heightPx);
  const mp = megapixels(widthPx, heightPx);
  const aspect = simplifyAspectRatio(widthPx, heightPx);
  const quality = classifyPpi(ppi);

  const unitLabel =
    printUnit === 'in' ? 'in' : printUnit === 'cm' ? 'cm' : 'mm';

  const explanation = `${widthPx}×${heightPx} px @ ${ppi} PPI → ${formatMeasure(displayWidth)} × ${formatMeasure(displayHeight)} ${unitLabel} (${mp} MP, ${aspect.ratioLabel})`;

  const summaryText = [
    'Pixels to Print Size Calculator',
    `Image: ${widthPx} × ${heightPx} px`,
    `PPI: ${ppi} (not DPI)`,
    `Print: ${formatMeasure(printWidthIn)} × ${formatMeasure(printHeightIn)} in`,
    `Print: ${formatMeasure(printWidthCm)} × ${formatMeasure(printHeightCm)} cm`,
    `Print: ${formatMeasure(printWidthMm)} × ${formatMeasure(printHeightMm)} mm`,
    `Pixels: ${pixels.toLocaleString('en-US')} (${mp} MP)`,
    `Aspect: ${aspect.ratioLabel}`,
    quality.label,
  ].join('\n');

  return {
    widthPx,
    heightPx,
    ppi,
    printWidthIn,
    printHeightIn,
    printWidthCm,
    printHeightCm,
    printWidthMm,
    printHeightMm,
    displayWidth,
    displayHeight,
    printUnit,
    totalPixels: pixels,
    megapixels: mp,
    aspectRatioLabel: aspect.ratioLabel,
    aspectDecimal: clean(widthPx / heightPx),
    qualityBand: quality.band,
    qualityLabel: quality.label,
    mode,
    summaryText,
    explanation,
  };
}

/** Pixel requirements at a given PPI for a print size in inches. */
export function pixelRequirements(
  widthIn: number,
  heightIn: number,
  ppi: number,
): { widthPx: number; heightPx: number } {
  return {
    widthPx: inchesToPixels(widthIn, ppi),
    heightPx: inchesToPixels(heightIn, ppi),
  };
}

export function formatResultSummary(
  result: PixelsToPrintSizeResult,
  pageUrl: string,
): string {
  return `${result.summaryText}\n${pageUrl}\n${MODEL_NOTE}\n${DISCLAIMER}`;
}

export function formatNumberForInput(n: number): string {
  if (!Number.isFinite(n)) return '';
  if (Math.abs(n - Math.round(n)) < 1e-9) return String(Math.round(n));
  return String(clean(n));
}

export { DISCLAIMER, MODEL_NOTE, CM_PER_INCH, MM_PER_INCH };
