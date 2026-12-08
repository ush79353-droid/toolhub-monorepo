/**
 * Resolution Scale Calculator — pure engine (no React / HTTP / Mongo).
 */

import {
  decimalAspectRatio,
  simplifyAspectRatio,
} from '@/tools/calculators/aspect-ratio/calculation';
import {
  RESOLUTION_PRESETS,
  type ResolutionPresetId,
  type ResolutionScaleResult,
  type ScaleDirection,
  type ScaleMethod,
  type ScaleUniformity,
} from './types';

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

export function resolvePreset(
  id: ResolutionPresetId,
): { widthPx: number; heightPx: number } | null {
  const found = RESOLUTION_PRESETS.find((p) => p.id === id);
  if (!found || found.widthPx == null || found.heightPx == null) return null;
  return { widthPx: found.widthPx, heightPx: found.heightPx };
}

export function horizontalScaleFactor(w1: number, w2: number): number {
  if (!(w1 > 0) || !(w2 > 0)) return NaN;
  return clean(w2 / w1);
}

export function verticalScaleFactor(h1: number, h2: number): number {
  if (!(h1 > 0) || !(h2 > 0)) return NaN;
  return clean(h2 / h1);
}

export function scalePercentFromFactor(factor: number): number {
  if (!(factor > 0)) return NaN;
  return clean(factor * 100);
}

export function factorFromPercent(percent: number): number {
  if (!(percent > 0)) return NaN;
  return clean(percent / 100);
}

export function scaleDimension(value: number, factor: number): number {
  if (!(value > 0) || !(factor > 0)) return NaN;
  return clean(value * factor);
}

export function scaleByPercent(value: number, percent: number): number {
  return scaleDimension(value, factorFromPercent(percent));
}

/** Final display pixels — round exact scaled side to nearest integer ≥ 1. */
export function roundPixelDimension(exact: number): number {
  if (!(exact > 0) || !Number.isFinite(exact)) return NaN;
  const r = Math.round(exact);
  return r < 1 ? 1 : r;
}

export function heightFromWidthPreserve(
  w2: number,
  w1: number,
  h1: number,
): number {
  if (!(w2 > 0) || !(w1 > 0) || !(h1 > 0)) return NaN;
  return clean(w2 * (h1 / w1));
}

export function widthFromHeightPreserve(
  h2: number,
  w1: number,
  h1: number,
): number {
  if (!(h2 > 0) || !(w1 > 0) || !(h1 > 0)) return NaN;
  return clean(h2 * (w1 / h1));
}

export function pixelCount(width: number, height: number): number {
  if (!(width > 0) || !(height > 0)) return NaN;
  return clean(width * height);
}

export function megapixels(width: number, height: number): number {
  const p = pixelCount(width, height);
  if (!Number.isFinite(p)) return NaN;
  return clean(p / 1_000_000);
}

export function pixelDifference(p1: number, p2: number): number {
  if (!Number.isFinite(p1) || !Number.isFinite(p2)) return NaN;
  return clean(p2 - p1);
}

export function pixelPercentChange(p1: number, p2: number): number {
  if (!(p1 > 0) || !Number.isFinite(p2)) return NaN;
  return clean(((p2 - p1) / p1) * 100);
}

export function areaRatio(p1: number, p2: number): number {
  if (!(p1 > 0) || !(p2 > 0)) return NaN;
  return clean(p2 / p1);
}

export function aspectDifference(ar1: number, ar2: number): number {
  if (!Number.isFinite(ar1) || !Number.isFinite(ar2)) return NaN;
  return clean(ar2 - ar1);
}

export function aspectsEquivalent(
  w1: number,
  h1: number,
  w2: number,
  h2: number,
  tol = 1e-6,
): boolean {
  if (!(w1 > 0) || !(h1 > 0) || !(w2 > 0) || !(h2 > 0)) return false;
  return Math.abs(w1 / h1 - w2 / h2) <= tol;
}

export function classifyDirection(overallFactor: number): ScaleDirection {
  if (!(overallFactor > 0)) return 'unchanged';
  if (Math.abs(overallFactor - 1) < 1e-9) return 'unchanged';
  return overallFactor > 1 ? 'upscaled' : 'downscaled';
}

export function classifyUniformity(
  sx: number,
  sy: number,
  tol = 1e-6,
): ScaleUniformity {
  if (!(sx > 0) || !(sy > 0)) return 'non-uniform';
  return Math.abs(sx - sy) <= tol ? 'uniform' : 'non-uniform';
}

export function formatNumberForInput(n: number, digits = 6): string {
  if (!Number.isFinite(n)) return '';
  const t = Number(n.toFixed(digits));
  return String(t);
}

export function formatResultSummary(
  result: ResolutionScaleResult,
  pageUrl: string,
): string {
  return [
    `Original ${result.originalWidth} × ${result.originalHeight} (${result.originalAspectLabel})`,
    `Scaled ${result.scaledWidth} × ${result.scaledHeight} (${result.scaledAspectLabel})`,
    `Scale ${result.horizontalPercent.toFixed(2)}% × ${result.verticalPercent.toFixed(2)}% (${result.uniformity})`,
    `Pixels ${result.originalPixels.toLocaleString()} → ${result.scaledPixels.toLocaleString()} (${result.pixelPercentChange.toFixed(2)}%)`,
    pageUrl,
  ].join('\n');
}

export function buildResolutionScaleResult(args: {
  w1: number;
  h1: number;
  w2Exact: number;
  h2Exact: number;
  method: ScaleMethod;
}): ResolutionScaleResult {
  const { w1, h1, w2Exact, h2Exact, method } = args;
  const w2 = roundPixelDimension(w2Exact);
  const h2 = roundPixelDimension(h2Exact);
  const sx = horizontalScaleFactor(w1, w2Exact);
  const sy = verticalScaleFactor(h1, h2Exact);
  const px = scalePercentFromFactor(sx);
  const py = scalePercentFromFactor(sy);
  const overall = clean(Math.sqrt(sx * sy));
  const origAr = simplifyAspectRatio(w1, h1);
  const scaledAr = simplifyAspectRatio(w2, h2);
  const origDec = decimalAspectRatio(w1, h1);
  const scaledDec = decimalAspectRatio(w2, h2);
  const p1 = pixelCount(w1, h1);
  const p2 = pixelCount(w2, h2);
  const uniformity = classifyUniformity(sx, sy);
  const direction = classifyDirection(overall);
  const preserved = aspectsEquivalent(w1, h1, w2Exact, h2Exact);

  const summaryText = `${w1}×${h1} → ${w2}×${h2} · ${px.toFixed(1)}%×${py.toFixed(1)}% · ${direction}`;

  const explanation = `Sx=${sx.toFixed(6)}, Sy=${sy.toFixed(6)}. Pixels ${p1.toLocaleString()} → ${p2.toLocaleString()} (Δ ${pixelPercentChange(p1, p2).toFixed(2)}%). Aspect ${origAr.ratioLabel} → ${scaledAr.ratioLabel}${preserved ? ' (preserved)' : ''}.`;

  return {
    originalWidth: w1,
    originalHeight: h1,
    scaledWidth: w2,
    scaledHeight: h2,
    scaledWidthExact: w2Exact,
    scaledHeightExact: h2Exact,
    horizontalFactor: sx,
    verticalFactor: sy,
    horizontalPercent: px,
    verticalPercent: py,
    overallFactor: overall,
    originalAspectLabel: origAr.ratioLabel,
    scaledAspectLabel: scaledAr.ratioLabel,
    originalAspectDecimal: origDec,
    scaledAspectDecimal: scaledDec,
    aspectDifference: aspectDifference(origDec, scaledDec),
    aspectPreserved: preserved,
    originalPixels: p1,
    scaledPixels: p2,
    pixelDifference: pixelDifference(p1, p2),
    pixelPercentChange: pixelPercentChange(p1, p2),
    areaRatio: areaRatio(p1, p2),
    originalMegapixels: megapixels(w1, h1),
    scaledMegapixels: megapixels(w2, h2),
    horizontalPixelDiff: clean(w2 - w1),
    verticalPixelDiff: clean(h2 - h1),
    direction,
    uniformity,
    method,
    summaryText,
    explanation,
  };
}
