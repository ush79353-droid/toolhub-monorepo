/**
 * 16:9 aspect ratio engine — pure math, no React/Mongo/HTTP.
 */

import type {
  AspectRatio169Result,
  DimensionUnit,
  EditedDimension,
} from './types';
import {
  DECIMAL_RATIO,
  DISCLAIMER,
  MODEL_NOTE,
  RATIO_HEIGHT,
  RATIO_WIDTH,
  SIMPLIFIED_RATIO_LABEL,
  STANDARD_RATIO_LABEL,
} from './types';

/** Millimeters per unit (px via CSS 96 dpi: 1 in = 96 px → 1 px = 25.4/96 mm). */
const MM_PER: Record<DimensionUnit, number> = {
  mm: 1,
  cm: 10,
  m: 1000,
  in: 25.4,
  px: 25.4 / 96,
};

export function convertDimensionUnit(
  value: number,
  fromUnit: DimensionUnit,
  toUnit: DimensionUnit
): number {
  if (fromUnit === toUnit) return value;
  const mm = value * MM_PER[fromUnit];
  return mm / MM_PER[toUnit];
}

export function calculateHeightFromWidth(width: number): number {
  return (width * RATIO_HEIGHT) / RATIO_WIDTH;
}

export function calculateWidthFromHeight(height: number): number {
  return (height * RATIO_WIDTH) / RATIO_HEIGHT;
}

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

/** Simplify integer width:height; non-integers fall back to 16:9. */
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
    return SIMPLIFIED_RATIO_LABEL;
  }
  const scale = 1000;
  const w = Math.round(width * scale);
  const h = Math.round(height * scale);
  const d = gcd(w, h);
  return `${w / d}:${h / d}`;
}

export function formatDimension(n: number): string {
  if (!Number.isFinite(n)) return '—';
  const abs = Math.abs(n);
  const digits = abs >= 100 ? 2 : abs >= 1 ? 4 : 6;
  const s = n.toFixed(digits);
  return s.replace(/\.?0+$/, '') || '0';
}

export function calculateAspectRatio169(
  width: number,
  height: number,
  unit: DimensionUnit,
  lastEdited: EditedDimension
): AspectRatio169Result {
  const decimalRatio = width / height;
  const widthLabel = `${formatDimension(width)} ${unit}`;
  const heightLabel = `${formatDimension(height)} ${unit}`;
  return {
    width,
    height,
    unit,
    ratioLabel: STANDARD_RATIO_LABEL,
    simplifiedRatioLabel: simplifyAspectRatio(width, height),
    decimalRatio,
    lastEdited,
    widthLabel,
    heightLabel,
    primaryLabel: `${widthLabel} × ${heightLabel} (${STANDARD_RATIO_LABEL})`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function pairFromWidth(
  width: number,
  unit: DimensionUnit
): AspectRatio169Result {
  return calculateAspectRatio169(
    width,
    calculateHeightFromWidth(width),
    unit,
    'width'
  );
}

export function pairFromHeight(
  height: number,
  unit: DimensionUnit
): AspectRatio169Result {
  return calculateAspectRatio169(
    calculateWidthFromHeight(height),
    height,
    unit,
    'height'
  );
}

export function formatResultSummary(
  result: AspectRatio169Result,
  pageUrl: string
): string {
  return [
    '16:9 Aspect Ratio Calculator — Omega Calculators',
    '',
    `Aspect ratio: ${result.ratioLabel} (≈ ${formatDimension(result.decimalRatio)}:1, simplifies to ${result.simplifiedRatioLabel})`,
    `Width: ${result.widthLabel}`,
    `Height: ${result.heightLabel}`,
    `Unit: ${result.unit}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}

export { DECIMAL_RATIO, RATIO_HEIGHT, RATIO_WIDTH };
