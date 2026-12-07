/**
 * PPI Calculator — pure engine (no React / HTTP / Mongo).
 * Reuses inch/cm/mm helpers from pixels-to-print-size.
 */

import { simplifyAspectRatio } from '@/tools/calculators/aspect-ratio/calculation';
import {
  CM_PER_INCH,
  MM_PER_INCH,
  fromInches,
  inchesToCm,
  inchesToMm,
  inchesToPixels,
  megapixels,
  pixelsToInches,
  requiredPpi,
  toInches,
  totalPixels,
} from '@/tools/calculators/pixels-to-print-size/calculation';
import type { PrintUnit } from '@/tools/calculators/pixels-to-print-size/types';
import {
  DISCLAIMER,
  MODEL_NOTE,
  type CalcMode,
  type DensityBand,
  type LengthUnit,
  type PpiResult,
} from './types';

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

const AXIS_MATCH_EPS = 1e-3;

export function lengthToInches(value: number, unit: LengthUnit): number {
  return toInches(value, unit as PrintUnit);
}

export function inchesToLength(inches: number, unit: LengthUnit): number {
  return fromInches(inches, unit as PrintUnit);
}

export function horizontalPpi(widthPx: number, widthIn: number): number {
  return requiredPpi(widthPx, widthIn);
}

export function verticalPpi(heightPx: number, heightIn: number): number {
  return requiredPpi(heightPx, heightIn);
}

export function axesMatch(ppiX: number, ppiY: number): boolean {
  if (!Number.isFinite(ppiX) || !Number.isFinite(ppiY)) return false;
  return Math.abs(ppiX - ppiY) <= AXIS_MATCH_EPS;
}

/** Diagonal screen PPI = √(W²+H²) / Din */
export function screenDiagonalPpi(
  widthPx: number,
  heightPx: number,
  diagonalIn: number,
): number {
  if (!(widthPx > 0) || !(heightPx > 0) || !(diagonalIn > 0)) return NaN;
  return clean(Math.hypot(widthPx, heightPx) / diagonalIn);
}

export function pixelsPerCmFromPpi(ppi: number): number {
  if (!(ppi > 0)) return NaN;
  return clean(ppi / CM_PER_INCH);
}

export function classifyDensity(ppi: number): {
  band: DensityBand;
  label: string;
} {
  if (!(ppi > 0)) return { band: 'custom', label: 'Invalid PPI' };
  if (ppi < 72) {
    return {
      band: 'low',
      label: 'Below 72 PPI: low pixel density for close viewing',
    };
  }
  if (ppi < 150) {
    return {
      band: 'limited',
      label: '72–149 PPI: limited or moderate pixel density',
    };
  }
  if (ppi < 200) {
    return {
      band: 'moderate',
      label: '150–199 PPI: moderate pixel density',
    };
  }
  if (ppi < 300) {
    return {
      band: 'high',
      label: '200–299 PPI: high pixel density for many applications',
    };
  }
  if (ppi < 400) {
    return {
      band: 'print-standard',
      label: '300+ PPI: common high-resolution print range',
    };
  }
  return {
    band: 'very-high',
    label: 'Very high / specialty pixel density',
  };
}

export function formatMeasure(value: number, digits = 5): string {
  if (!Number.isFinite(value)) return '—';
  return String(Number(value.toPrecision(digits)));
}

export function buildPpiFromDimsResult(params: {
  widthPx: number;
  heightPx: number;
  widthIn: number;
  heightIn: number;
  mode: CalcMode;
}): PpiResult {
  const { widthPx, heightPx, widthIn, heightIn, mode } = params;
  const ppiX = horizontalPpi(widthPx, widthIn);
  const ppiY = verticalPpi(heightPx, heightIn);
  const match = axesMatch(ppiX, ppiY);
  const effectivePpi = match ? clean((ppiX + ppiY) / 2) : null;
  const reportPpi = match ? effectivePpi! : ppiX;
  const density = classifyDensity(reportPpi);
  const aspect = simplifyAspectRatio(widthPx, heightPx);
  const pixels = totalPixels(widthPx, heightPx);
  const mp = megapixels(widthPx, heightPx);
  const ppc = match ? pixelsPerCmFromPpi(effectivePpi!) : null;

  const explanation = match
    ? `${widthPx}×${heightPx} px over ${formatMeasure(widthIn)}×${formatMeasure(heightIn)} in → ${formatMeasure(effectivePpi!)} PPI (${aspect.ratioLabel})`
    : `Horizontal PPI ${formatMeasure(ppiX)} ≠ vertical PPI ${formatMeasure(ppiY)} — aspect ratios do not match; values shown separately (not averaged).`;

  const summaryText = [
    'PPI Calculator (Pixels Per Inch)',
    `Pixels: ${widthPx} × ${heightPx}`,
    `Physical: ${formatMeasure(widthIn)} × ${formatMeasure(heightIn)} in`,
    `PPIₓ: ${formatMeasure(ppiX)}`,
    `PPIᵧ: ${formatMeasure(ppiY)}`,
    match
      ? `Effective PPI: ${formatMeasure(effectivePpi!)}`
      : 'Effective PPI: n/a (axes differ)',
    `Pixels: ${pixels.toLocaleString('en-US')} (${mp} MP)`,
    `Aspect: ${aspect.ratioLabel}`,
    density.label,
    'Note: PPI ≠ printer DPI',
  ].join('\n');

  return {
    mode,
    widthPx,
    heightPx,
    physicalWidthIn: widthIn,
    physicalHeightIn: heightIn,
    ppiX,
    ppiY,
    effectivePpi,
    axesMatch: match,
    screenPpi: null,
    diagonalIn: null,
    totalPixels: pixels,
    megapixels: mp,
    aspectRatioLabel: aspect.ratioLabel,
    pixelsPerCm: ppc,
    densityBand: density.band,
    densityLabel: density.label,
    summaryText,
    explanation,
  };
}

export function buildDimsFromPpiResult(params: {
  widthPx: number;
  heightPx: number;
  ppi: number;
  mode: CalcMode;
}): PpiResult {
  const { widthPx, heightPx, ppi, mode } = params;
  const widthIn = pixelsToInches(widthPx, ppi);
  const heightIn = pixelsToInches(heightPx, ppi);
  return buildPpiFromDimsResult({
    widthPx,
    heightPx,
    widthIn,
    heightIn,
    mode,
  });
}

export function buildPixelsFromPpiResult(params: {
  widthIn: number;
  heightIn: number;
  ppi: number;
  mode: CalcMode;
}): PpiResult {
  const { widthIn, heightIn, ppi, mode } = params;
  const widthPx = Math.round(inchesToPixels(widthIn, ppi));
  const heightPx = Math.round(inchesToPixels(heightIn, ppi));
  return buildPpiFromDimsResult({
    widthPx,
    heightPx,
    widthIn,
    heightIn,
    mode,
  });
}

export function buildScreenPpiResult(params: {
  widthPx: number;
  heightPx: number;
  diagonalIn: number;
  mode: CalcMode;
}): PpiResult {
  const { widthPx, heightPx, diagonalIn, mode } = params;
  const screenPpi = screenDiagonalPpi(widthPx, heightPx, diagonalIn);
  // Physical width/height from aspect ratio of the rectangle inscribed in the diagonal
  const aspect = widthPx / heightPx;
  const heightIn = clean(diagonalIn / Math.hypot(aspect, 1));
  const widthIn = clean(heightIn * aspect);
  const ppiX = horizontalPpi(widthPx, widthIn);
  const ppiY = verticalPpi(heightPx, heightIn);
  const density = classifyDensity(screenPpi);
  const simp = simplifyAspectRatio(widthPx, heightPx);
  const pixels = totalPixels(widthPx, heightPx);
  const mp = megapixels(widthPx, heightPx);

  const explanation = `Screen ${widthPx}×${heightPx} · diagonal ${formatMeasure(diagonalIn)} in → ${formatMeasure(screenPpi)} PPI (√(W²+H²)/D)`;

  const summaryText = [
    'PPI Calculator — screen mode',
    `Resolution: ${widthPx} × ${heightPx}`,
    `Diagonal: ${formatMeasure(diagonalIn)} in`,
    `Screen PPI: ${formatMeasure(screenPpi)}`,
    `PPIₓ (from derived width): ${formatMeasure(ppiX)}`,
    `PPIᵧ (from derived height): ${formatMeasure(ppiY)}`,
    `Pixels: ${pixels.toLocaleString('en-US')} (${mp} MP)`,
    `Aspect: ${simp.ratioLabel}`,
    density.label,
  ].join('\n');

  return {
    mode,
    widthPx,
    heightPx,
    physicalWidthIn: widthIn,
    physicalHeightIn: heightIn,
    ppiX,
    ppiY,
    effectivePpi: screenPpi,
    axesMatch: axesMatch(ppiX, ppiY),
    screenPpi,
    diagonalIn,
    totalPixels: pixels,
    megapixels: mp,
    aspectRatioLabel: simp.ratioLabel,
    pixelsPerCm: pixelsPerCmFromPpi(screenPpi),
    densityBand: density.band,
    densityLabel: density.label,
    summaryText,
    explanation,
  };
}

export function formatNumberForInput(n: number): string {
  if (!Number.isFinite(n)) return '';
  if (Math.abs(n - Math.round(n)) < 1e-9) return String(Math.round(n));
  return String(clean(n));
}

export function formatResultSummary(result: PpiResult, pageUrl: string): string {
  return `${result.summaryText}\n${pageUrl}\n${MODEL_NOTE}\n${DISCLAIMER}`;
}

export {
  DISCLAIMER,
  MODEL_NOTE,
  CM_PER_INCH,
  MM_PER_INCH,
  inchesToCm,
  inchesToMm,
  inchesToPixels,
  pixelsToInches,
  totalPixels,
  megapixels,
};
