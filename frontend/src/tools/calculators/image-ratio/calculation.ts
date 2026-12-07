/**
 * Image Ratio Calculator — pure engine (no React / HTTP / Mongo).
 * Reuses GCD / simplify helpers from aspect-ratio.
 */

import {
  decimalAspectRatio,
  formatResolution,
  gcd,
  simplifyAspectRatio,
} from '@/tools/calculators/aspect-ratio/calculation';
import {
  DISCLAIMER,
  MODEL_NOTE,
  RATIO_PRESETS,
  type DriveField,
  type ImageRatioResult,
  type RatioPresetId,
} from './types';

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

export { gcd, simplifyAspectRatio, decimalAspectRatio, formatResolution };

export function resolvePresetRatio(
  presetId: RatioPresetId,
  customW: number | null,
  customH: number | null,
): { width: number; height: number; label: string } | null {
  if (presetId === 'custom') {
    if (customW == null || customH == null || !(customW > 0) || !(customH > 0)) {
      return null;
    }
    const s = simplifyAspectRatio(customW, customH);
    return {
      width: customW,
      height: customH,
      label: s.ratioLabel,
    };
  }
  const p = RATIO_PRESETS.find((row) => row.id === presetId);
  if (!p) return null;
  return { width: p.width, height: p.height, label: p.label };
}

export function heightFromWidth(
  w1: number,
  h1: number,
  w2: number,
): number {
  if (!(w1 > 0) || !(h1 > 0) || !(w2 > 0)) return NaN;
  return clean(h1 * (w2 / w1));
}

export function widthFromHeight(
  w1: number,
  h1: number,
  h2: number,
): number {
  if (!(w1 > 0) || !(h1 > 0) || !(h2 > 0)) return NaN;
  return clean(w1 * (h2 / h1));
}

export function scaleByPercent(
  value: number,
  percent: number,
): number {
  if (!(value > 0) || !Number.isFinite(percent)) return NaN;
  return clean(value * (1 + percent / 100));
}

export function percentChange(from: number, to: number): number {
  if (!(from > 0) || !Number.isFinite(to)) return NaN;
  return clean(((to - from) / from) * 100);
}

export function ratiosMatch(
  w1: number,
  h1: number,
  w2: number,
  h2: number,
  eps = 1e-6,
): boolean {
  if (!(w1 > 0) || !(h1 > 0) || !(w2 > 0) || !(h2 > 0)) return false;
  return Math.abs(w1 / h1 - w2 / h2) <= eps;
}

export function heightFromPresetRatio(
  width: number,
  ratioW: number,
  ratioH: number,
): number {
  if (!(width > 0) || !(ratioW > 0) || !(ratioH > 0)) return NaN;
  return clean(width * (ratioH / ratioW));
}

export function widthFromPresetRatio(
  height: number,
  ratioW: number,
  ratioH: number,
): number {
  if (!(height > 0) || !(ratioW > 0) || !(ratioH > 0)) return NaN;
  return clean(height * (ratioW / ratioH));
}

export function solveResize(params: {
  w1: number;
  h1: number;
  drive: DriveField;
  w2?: number | null;
  h2?: number | null;
  pct?: number | null;
}): { w2: number; h2: number; pct: number } | null {
  const { w1, h1, drive } = params;
  if (!(w1 > 0) || !(h1 > 0)) return null;

  if (drive === 'pct') {
    if (params.pct == null || !Number.isFinite(params.pct)) return null;
    if (params.pct <= -100) return null;
    const w2 = scaleByPercent(w1, params.pct);
    const h2 = scaleByPercent(h1, params.pct);
    if (!(w2 > 0) || !(h2 > 0)) return null;
    return { w2, h2, pct: params.pct };
  }

  if (drive === 'w2') {
    if (params.w2 == null || !(params.w2 > 0)) return null;
    const w2 = params.w2;
    const h2 = heightFromWidth(w1, h1, w2);
    const pct = percentChange(w1, w2);
    return { w2, h2, pct };
  }

  if (drive === 'h2') {
    if (params.h2 == null || !(params.h2 > 0)) return null;
    const h2 = params.h2;
    const w2 = widthFromHeight(w1, h1, h2);
    const pct = percentChange(h1, h2);
    return { w2, h2, pct };
  }

  return null;
}

function fmtDim(n: number): string {
  if (!Number.isFinite(n)) return '—';
  if (Math.abs(n - Math.round(n)) < 1e-6) return String(Math.round(n));
  return String(clean(n));
}

function fmtPct(n: number): string {
  if (!Number.isFinite(n)) return '—';
  const rounded = Math.abs(n) >= 10 ? n.toFixed(2) : n.toFixed(4);
  return `${rounded.replace(/\.?0+$/, '')}%`;
}

export function buildImageRatioResult(params: {
  w1: number;
  h1: number;
  w2: number;
  h2: number;
  drive: DriveField;
  presetLabel: string;
}): ImageRatioResult {
  const { w1, h1, w2, h2, drive, presetLabel } = params;
  const original = simplifyAspectRatio(w1, h1);
  const next = simplifyAspectRatio(w2, h2);
  const originalDecimal = decimalAspectRatio(w1, h1);
  const newDecimal = decimalAspectRatio(w2, h2);
  const pctWidth = percentChange(w1, w2);
  const pctHeight = percentChange(h1, h2);
  const pct = pctWidth;
  const ratioMaintained = ratiosMatch(w1, h1, w2, h2);

  const explanation = ratioMaintained
    ? `${formatResolution(w1, h1)} (${original.ratioLabel}) → ${formatResolution(w2, h2)} (${next.ratioLabel}); change ${fmtPct(pct)}. Aspect ratio maintained.`
    : `${formatResolution(w1, h1)} (${original.ratioLabel}) → ${formatResolution(w2, h2)} (${next.ratioLabel}). Aspect ratio changed (width ${fmtPct(pctWidth)}, height ${fmtPct(pctHeight)}).`;

  const summaryText = [
    'Image Ratio Calculator',
    `Original: ${fmtDim(w1)} × ${fmtDim(h1)} (${original.ratioLabel})`,
    `New: ${fmtDim(w2)} × ${fmtDim(h2)} (${next.ratioLabel})`,
    `Percentage: ${fmtPct(pct)}`,
    `Preset: ${presetLabel}`,
    ratioMaintained ? 'Aspect ratio maintained' : 'Aspect ratio changed',
  ].join('\n');

  return {
    h1,
    w1,
    h2,
    w2,
    pct,
    pctWidth,
    pctHeight,
    originalRatioLabel: original.ratioLabel,
    originalDecimal,
    newRatioLabel: next.ratioLabel,
    newDecimal,
    presetLabel,
    ratioMaintained,
    drive,
    summaryText,
    explanation,
  };
}

export function formatResultSummary(
  result: ImageRatioResult,
  pageUrl: string,
): string {
  return `${result.summaryText}\n${pageUrl}\n${MODEL_NOTE}\n${DISCLAIMER}`;
}

export function formatNumberForInput(n: number): string {
  if (!Number.isFinite(n)) return '';
  if (Math.abs(n - Math.round(n)) < 1e-9) return String(Math.round(n));
  return String(clean(n));
}

export { DISCLAIMER, MODEL_NOTE };
