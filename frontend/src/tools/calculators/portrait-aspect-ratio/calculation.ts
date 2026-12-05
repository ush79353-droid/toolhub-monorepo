/**
 * Portrait aspect-ratio engine — pure math, no React/Mongo/HTTP.
 */

import type {
  AspectPresetId,
  DimensionUnit,
  EditedDimension,
  PortraitAspectRatioResult,
} from './types';
import { DISCLAIMER, MODEL_NOTE, getPreset } from './types';

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function simplifyAspectRatio(width: number, height: number): string {
  if (
    !Number.isFinite(width) ||
    !Number.isFinite(height) ||
    width <= 0 ||
    height <= 0
  ) {
    return '—';
  }
  const scale = 1000;
  const w = Math.round(width * scale);
  const h = Math.round(height * scale);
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
    return {
      ratioWidth: customRatioWidth,
      ratioHeight: customRatioHeight,
      ratioLabel: `${formatDimension(customRatioWidth)}:${formatDimension(customRatioHeight)}`,
    };
  }
  const preset = getPreset(presetId);
  return {
    ratioWidth: preset.ratioWidth,
    ratioHeight: preset.ratioHeight,
    ratioLabel: `${preset.ratioWidth}:${preset.ratioHeight}`,
  };
}

export function calculatePortraitAspectRatio(args: {
  presetId: AspectPresetId;
  ratioWidth: number;
  ratioHeight: number;
  width: number;
  height: number;
  unit: DimensionUnit;
  lastEdited: EditedDimension;
}): PortraitAspectRatioResult {
  const {
    presetId,
    ratioWidth,
    ratioHeight,
    width,
    height,
    unit,
    lastEdited,
  } = args;

  let w = width;
  let h = height;
  if (lastEdited === 'width') {
    h = calculateMissingHeight(width, ratioWidth, ratioHeight);
  } else {
    w = calculateMissingWidth(height, ratioWidth, ratioHeight);
  }

  const ratioLabel = `${formatDimension(ratioWidth)}:${formatDimension(ratioHeight)}`;
  const simplifiedRatioLabel = simplifyAspectRatio(w, h);

  return {
    presetId,
    ratioWidth,
    ratioHeight,
    ratioLabel,
    simplifiedRatioLabel,
    decimalRatio: w / h,
    width: w,
    height: h,
    unit,
    primaryLabel: `${formatDimension(w)} × ${formatDimension(h)} ${unit} (${ratioLabel})`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: PortraitAspectRatioResult,
  pageUrl: string
): string {
  return [
    'Portrait Aspect Ratio Calculator — Omega Calculators',
    '',
    `Aspect ratio: ${result.ratioLabel}`,
    `Width: ${formatDimension(result.width)} ${result.unit}`,
    `Height: ${formatDimension(result.height)} ${result.unit}`,
    `Final: ${result.primaryLabel}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
