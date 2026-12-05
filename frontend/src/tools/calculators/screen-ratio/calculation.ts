/**
 * Screen ratio engine — pure math, no React/Mongo/HTTP.
 */

import type {
  AspectPresetId,
  DimensionUnit,
  EditedDimension,
  ScreenRatioResult,
  StandardRatio,
} from './types';
import {
  CLOSEST_RATIO_TOLERANCE,
  DISCLAIMER,
  MODEL_NOTE,
  STANDARD_RATIOS,
  getPreset,
} from './types';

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

/** Simplify W:H; integers use exact GCD, decimals scale ×1000 then GCD. */
export function simplifyAspectRatio(width: number, height: number): string {
  if (
    !Number.isFinite(width) ||
    !Number.isFinite(height) ||
    width <= 0 ||
    height <= 0
  ) {
    return '—';
  }
  if (Number.isInteger(width) && Number.isInteger(height)) {
    const d = gcd(width, height);
    return `${width / d}:${height / d}`;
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

export function formatDecimalRatio(decimal: number): string {
  if (!Number.isFinite(decimal)) return '—';
  return `${formatDimension(Number(decimal.toFixed(4)))}:1`;
}

export function resolveRatioParts(
  presetId: AspectPresetId,
  customRatioWidth: number,
  customRatioHeight: number
): {
  ratioWidth: number;
  ratioHeight: number;
  ratioLabel: string;
  classification: string;
} {
  if (presetId === 'custom') {
    return {
      ratioWidth: customRatioWidth,
      ratioHeight: customRatioHeight,
      ratioLabel: `${formatDimension(customRatioWidth)}:${formatDimension(customRatioHeight)}`,
      classification: 'Custom',
    };
  }
  const preset = getPreset(presetId);
  return {
    ratioWidth: preset.ratioWidth,
    ratioHeight: preset.ratioHeight,
    ratioLabel: `${preset.ratioWidth}:${preset.ratioHeight}`,
    classification: preset.classification,
  };
}

/**
 * Closest unique standard. Null if outside tolerance.
 * Never substitutes for the actual simplified ratio in results.
 */
export function findClosestStandard(
  width: number,
  height: number,
  tolerance = CLOSEST_RATIO_TOLERANCE
): { standard: StandardRatio; exact: boolean; relativeError: number } | null {
  if (height <= 0 || !Number.isFinite(width) || !Number.isFinite(height)) {
    return null;
  }
  const actual = width / height;
  let best: StandardRatio | null = null;
  let bestErr = Infinity;
  for (const s of STANDARD_RATIOS) {
    const target = s.ratioWidth / s.ratioHeight;
    const err = Math.abs(actual - target) / target;
    if (err < bestErr) {
      bestErr = err;
      best = s;
    }
  }
  if (!best || bestErr > tolerance) return null;
  return {
    standard: best,
    exact: bestErr < 1e-9,
    relativeError: bestErr,
  };
}

export function classifyFromDecimal(decimal: number): string {
  if (!Number.isFinite(decimal)) return 'Unknown';
  if (Math.abs(decimal - 1) < 0.02) return 'Square';
  if (decimal < 1) return 'Portrait';
  if (decimal >= 3.2) return 'Super ultrawide';
  if (decimal >= 2.2) return 'Ultrawide';
  if (decimal >= 1.55) return 'Widescreen';
  return 'Standard';
}

function buildResult(args: {
  presetId: AspectPresetId;
  selectedRatioLabel: string;
  selectedClassification: string;
  ratioWidth: number;
  ratioHeight: number;
  width: number;
  height: number;
  unit: DimensionUnit;
}): ScreenRatioResult {
  const {
    presetId,
    selectedRatioLabel,
    selectedClassification,
    ratioWidth,
    ratioHeight,
    width: w,
    height: h,
    unit,
  } = args;

  const simplifiedRatioLabel = simplifyAspectRatio(w, h);
  const decimalRatio = w / h;
  const closest = findClosestStandard(w, h);
  const matchesSelected =
    Math.abs(w / h - ratioWidth / ratioHeight) < 1e-6;

  const classification = closest?.exact
    ? closest.standard.classification
    : matchesSelected
      ? selectedClassification
      : classifyFromDecimal(decimalRatio);

  return {
    presetId,
    selectedRatioLabel,
    simplifiedRatioLabel,
    decimalRatio,
    decimalRatioLabel: formatDecimalRatio(decimalRatio),
    width: w,
    height: h,
    unit,
    ratioWidth,
    ratioHeight,
    matchesSelected,
    closestStandardLabel: closest
      ? closest.exact
        ? closest.standard.label
        : `${closest.standard.label} (approx.)`
      : null,
    closestExact: closest?.exact ?? false,
    classification,
    primaryLabel: simplifiedRatioLabel,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

/** Measure mode: ratio from both entered dimensions. */
export function calculateScreenRatioFromDimensions(args: {
  presetId: AspectPresetId;
  selectedRatioLabel: string;
  selectedClassification: string;
  ratioWidth: number;
  ratioHeight: number;
  width: number;
  height: number;
  unit: DimensionUnit;
}): ScreenRatioResult {
  return buildResult(args);
}

/** Fill missing side from selected preset using lastEdited. */
export function calculateScreenRatio(args: {
  presetId: AspectPresetId;
  ratioWidth: number;
  ratioHeight: number;
  selectedRatioLabel: string;
  selectedClassification: string;
  width: number;
  height: number;
  unit: DimensionUnit;
  lastEdited: EditedDimension;
}): ScreenRatioResult {
  const {
    presetId,
    ratioWidth,
    ratioHeight,
    selectedRatioLabel,
    selectedClassification,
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

  return buildResult({
    presetId,
    selectedRatioLabel,
    selectedClassification,
    ratioWidth,
    ratioHeight,
    width: w,
    height: h,
    unit,
  });
}

export function formatResultSummary(
  result: ScreenRatioResult,
  pageUrl: string
): string {
  return [
    'Screen Ratio Calculator — Omega Calculators',
    '',
    `Width: ${formatDimension(result.width)} ${result.unit}`,
    `Height: ${formatDimension(result.height)} ${result.unit}`,
    `Simplified aspect ratio: ${result.simplifiedRatioLabel}`,
    `Decimal ratio: ${result.decimalRatioLabel}`,
    `Selected preset: ${result.selectedRatioLabel}`,
    result.closestStandardLabel
      ? `Closest standard: ${result.closestStandardLabel}`
      : null,
    `Classification: ${result.classification}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ]
    .filter((line): line is string => line != null)
    .join('\n');
}
