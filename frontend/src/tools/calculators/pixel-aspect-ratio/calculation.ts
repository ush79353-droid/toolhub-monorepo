/**
 * Pixel Aspect Ratio engine — frame (display) ratio from integer pixel W×H.
 * Pure math; no React/Mongo/HTTP.
 *
 * Rounding: missing pixel sides use Math.round. The simplified W:H is always
 * taken from the integer pair afterward so any drift from the ideal ratio
 * is visible (wasRounded + matchesSelected).
 */

import type {
  AspectPresetId,
  EditedDimension,
  PixelAspectRatioResult,
} from './types';
import { DISCLAIMER, MODEL_NOTE, getPreset } from './types';

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

/** Exact integer simplify for whole-pixel dimensions. */
export function simplifyAspectRatio(width: number, height: number): string {
  if (
    !Number.isFinite(width) ||
    !Number.isFinite(height) ||
    width <= 0 ||
    height <= 0
  ) {
    return '—';
  }
  const w = Math.round(width);
  const h = Math.round(height);
  if (w <= 0 || h <= 0) return '—';
  const d = gcd(w, h);
  return `${w / d}:${h / d}`;
}

export function calculateMissingHeight(
  width: number,
  ratioWidth: number,
  ratioHeight: number
): number {
  return (width * ratioHeight) / ratioWidth;
}

export function calculateMissingWidth(
  height: number,
  ratioWidth: number,
  ratioHeight: number
): number {
  return (height * ratioWidth) / ratioHeight;
}

/** Cross-multiply compare (exact for integers; epsilon for floats). */
export function compareAspectRatios(
  width: number,
  height: number,
  ratioWidth: number,
  ratioHeight: number,
  epsilon = 1e-9
): boolean {
  if (height === 0 || ratioHeight === 0) return false;
  if (
    Number.isInteger(width) &&
    Number.isInteger(height) &&
    Number.isInteger(ratioWidth) &&
    Number.isInteger(ratioHeight)
  ) {
    return width * ratioHeight === height * ratioWidth;
  }
  return Math.abs(width / height - ratioWidth / ratioHeight) < epsilon;
}

export function formatDimension(n: number): string {
  if (!Number.isFinite(n)) return '—';
  if (Number.isInteger(n)) return String(n);
  const abs = Math.abs(n);
  const digits = abs >= 100 ? 2 : abs >= 1 ? 4 : 6;
  const s = n.toFixed(digits);
  return s.replace(/\.?0+$/, '') || '0';
}

export function resolveRatioParts(
  presetId: AspectPresetId,
  customRatioWidth: number,
  customRatioHeight: number
): { ratioWidth: number; ratioHeight: number; ratioLabel: string } {
  if (presetId === 'custom') {
    let label: string;
    if (
      Number.isInteger(customRatioWidth) &&
      Number.isInteger(customRatioHeight)
    ) {
      const d = gcd(customRatioWidth, customRatioHeight);
      label = `${customRatioWidth / d}:${customRatioHeight / d}`;
    } else {
      label = `${formatDimension(customRatioWidth)}:${formatDimension(customRatioHeight)}`;
    }
    return {
      ratioWidth: customRatioWidth,
      ratioHeight: customRatioHeight,
      ratioLabel: label,
    };
  }
  const preset = getPreset(presetId);
  return {
    ratioWidth: preset.ratioWidth,
    ratioHeight: preset.ratioHeight,
    ratioLabel: `${preset.ratioWidth}:${preset.ratioHeight}`,
  };
}

function formatLabel(presetId: AspectPresetId, ratioLabel: string): string {
  if (presetId === 'custom') return `Custom (${ratioLabel})`;
  const preset = getPreset(presetId);
  const dash = preset.label.indexOf('—');
  if (dash >= 0) return preset.label.slice(dash + 1).trim();
  return preset.label;
}

/**
 * Compute integer pixel dimensions for a selected display aspect ratio.
 * lastEdited decides which side is authoritative; the other is Math.round'ed.
 */
export function calculatePixelAspectRatio(args: {
  presetId: AspectPresetId;
  ratioWidth: number;
  ratioHeight: number;
  width: number;
  height: number;
  lastEdited: EditedDimension;
}): PixelAspectRatioResult {
  const {
    presetId,
    ratioWidth,
    ratioHeight,
    width,
    height,
    lastEdited,
  } = args;

  let widthPx: number;
  let heightPx: number;
  let wasRounded = false;

  if (lastEdited === 'width') {
    widthPx = Math.round(width);
    const idealH = calculateMissingHeight(widthPx, ratioWidth, ratioHeight);
    heightPx = Math.round(idealH);
    wasRounded = Math.abs(idealH - heightPx) > 1e-9;
  } else {
    heightPx = Math.round(height);
    const idealW = calculateMissingWidth(heightPx, ratioWidth, ratioHeight);
    widthPx = Math.round(idealW);
    wasRounded = Math.abs(idealW - widthPx) > 1e-9;
  }

  if (widthPx < 1) widthPx = 1;
  if (heightPx < 1) heightPx = 1;

  const selectedRatioLabel = `${formatDimension(ratioWidth)}:${formatDimension(ratioHeight)}`;
  const simplifiedRatioLabel = simplifyAspectRatio(widthPx, heightPx);
  const decimalRatio = widthPx / heightPx;
  const matchesSelected = compareAspectRatios(
    widthPx,
    heightPx,
    ratioWidth,
    ratioHeight
  );
  const formatLabelText = formatLabel(presetId, selectedRatioLabel);
  const statusLabel = matchesSelected
    ? 'Matches selected aspect ratio'
    : wasRounded
      ? 'Rounded pixels; actual ratio differs slightly from selected'
      : 'Does not match selected aspect ratio';

  return {
    presetId,
    ratioWidth,
    ratioHeight,
    ratioLabel: selectedRatioLabel,
    selectedRatioLabel,
    simplifiedRatioLabel,
    decimalRatio,
    widthPx,
    heightPx,
    matchesSelected,
    wasRounded,
    formatLabel: formatLabelText,
    statusLabel,
    primaryLabel: `${simplifiedRatioLabel}`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: PixelAspectRatioResult,
  pageUrl: string
): string {
  return [
    'Pixel Aspect Ratio Calculator — Omega Calculators',
    '',
    `Pixel width: ${result.widthPx} px`,
    `Pixel height: ${result.heightPx} px`,
    `Simplified aspect ratio: ${result.simplifiedRatioLabel}`,
    `Decimal ratio: ${formatDimension(result.decimalRatio)}`,
    `Selected: ${result.selectedRatioLabel} (${result.formatLabel})`,
    `Status: ${result.statusLabel}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
