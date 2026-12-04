/**
 * CSS aspect-ratio engine — pure math, no React/Mongo/HTTP.
 */

import type {
  AspectPresetId,
  CssAspectRatioResult,
  DimensionUnit,
  EditedDimension,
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

export function simplifyAspectRatio(
  width: number,
  height: number
): string {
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

export function compareAspectRatios(
  width: number,
  height: number,
  ratioWidth: number,
  ratioHeight: number,
  epsilon = 1e-6
): boolean {
  if (height === 0 || ratioHeight === 0) return false;
  return Math.abs(width / height - ratioWidth / ratioHeight) < epsilon;
}

export function formatDimension(n: number): string {
  if (!Number.isFinite(n)) return '—';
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

export function calculateCssAspectRatio(args: {
  presetId: AspectPresetId;
  ratioWidth: number;
  ratioHeight: number;
  width: number;
  height: number;
  unit: DimensionUnit;
  lastEdited: EditedDimension;
}): CssAspectRatioResult {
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
  const decimalRatio = w / h;
  const cssSnippet = `aspect-ratio: ${formatDimension(ratioWidth)} / ${formatDimension(ratioHeight)};`;

  return {
    presetId,
    ratioWidth,
    ratioHeight,
    ratioLabel,
    simplifiedRatioLabel,
    decimalRatio,
    width: w,
    height: h,
    unit,
    cssSnippet,
    matchesPreset: compareAspectRatios(w, h, ratioWidth, ratioHeight),
    primaryLabel: `${formatDimension(w)} × ${formatDimension(h)} ${unit} (${ratioLabel})`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: CssAspectRatioResult,
  pageUrl: string
): string {
  return [
    'CSS Aspect Ratio Calculator — Omega Calculators',
    '',
    `Aspect ratio: ${result.ratioLabel}`,
    `Simplified dimensions: ${result.simplifiedRatioLabel}`,
    `Width: ${formatDimension(result.width)} ${result.unit}`,
    `Height: ${formatDimension(result.height)} ${result.unit}`,
    `CSS: ${result.cssSnippet}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
