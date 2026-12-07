/**
 * Contrast Ratio Calculator — pure WCAG engine (no React / HTTP / Mongo).
 * Reuses HEX↔RGB from rgb-to-hex.
 */

import {
  hexToRgb as sharedHexToRgb,
  rgbToHex as sharedRgbToHex,
  tryHexToRgb,
  tryRgbToHex,
} from '@/tools/calculators/rgb-to-hex/calculation';
import {
  DISCLAIMER,
  MODEL_NOTE,
  WCAG,
  type AccessibilityFocus,
  type ContrastRatioResult,
  type WcagPassFail,
} from './types';

export type RGB = { r: number; g: number; b: number };

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

export function hexToRgb(hex: string): RGB {
  return sharedHexToRgb(hex);
}

export function rgbToHex(r: number, g: number, b: number): string {
  return sharedRgbToHex(r, g, b);
}

export { tryHexToRgb, tryRgbToHex };

/** sRGB channel 0–255 → linear RGB component. */
export function srgbChannelToLinear(channel: number): number {
  if (!(channel >= 0) || !(channel <= 255) || !Number.isFinite(channel)) {
    return NaN;
  }
  const c = channel / 255;
  if (c <= 0.04045) return c / 12.92;
  return ((c + 0.055) / 1.055) ** 2.4;
}

/** Relative luminance L ∈ [0, 1]. */
export function relativeLuminance(rgb: RGB): number {
  const R = srgbChannelToLinear(rgb.r);
  const G = srgbChannelToLinear(rgb.g);
  const B = srgbChannelToLinear(rgb.b);
  if (![R, G, B].every(Number.isFinite)) return NaN;
  return clean(0.2126 * R + 0.7152 * G + 0.0722 * B);
}

/** Contrast ratio (Llighter+0.05)/(Ldarker+0.05), always ≥ 1. */
export function contrastRatio(l1: number, l2: number): number {
  if (!Number.isFinite(l1) || !Number.isFinite(l2)) return NaN;
  if (l1 < 0 || l1 > 1 || l2 < 0 || l2 > 1) return NaN;
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return clean((lighter + 0.05) / (darker + 0.05));
}

export function formatContrastRatio(ratio: number, digits = 2): string {
  if (!Number.isFinite(ratio)) return '—';
  return `${ratio.toFixed(digits)}:1`;
}

export function evaluateWcag(ratio: number): WcagPassFail {
  if (!Number.isFinite(ratio)) {
    return {
      aaNormal: false,
      aaaNormal: false,
      aaLarge: false,
      aaaLarge: false,
      aaUi: false,
    };
  }
  return {
    aaNormal: ratio >= WCAG.aaNormal,
    aaaNormal: ratio >= WCAG.aaaNormal,
    aaLarge: ratio >= WCAG.aaLarge,
    aaaLarge: ratio >= WCAG.aaaLarge,
    aaUi: ratio >= WCAG.aaUi,
  };
}

export function focusMessage(
  focus: AccessibilityFocus,
  passes: WcagPassFail,
  ratioLabel: string,
): string {
  switch (focus) {
    case 'normal-text':
      if (passes.aaaNormal) {
        return `This color combination (${ratioLabel}) meets WCAG AAA for normal text.`;
      }
      if (passes.aaNormal) {
        return `This color combination (${ratioLabel}) meets WCAG AA for normal text but not AAA (needs 7:1).`;
      }
      return `This color combination (${ratioLabel}) does not meet WCAG AA for normal text (needs 4.5:1).`;
    case 'large-text':
      if (passes.aaaLarge) {
        return `This color combination (${ratioLabel}) meets WCAG AAA for large text.`;
      }
      if (passes.aaLarge) {
        return `This color combination (${ratioLabel}) meets WCAG AA for large text but not AAA (needs 4.5:1).`;
      }
      return `This color combination (${ratioLabel}) does not meet WCAG AA for large text (needs 3:1).`;
    case 'ui-components':
      if (passes.aaUi) {
        return `This color combination (${ratioLabel}) meets the WCAG 1.4.11 AA non-text contrast threshold (3:1). There is no general AAA threshold for this criterion.`;
      }
      return `This color combination (${ratioLabel}) does not meet WCAG 1.4.11 AA non-text contrast (needs 3:1).`;
  }
}

/**
 * Suggest darker/lighter HEX neighbors that improve contrast vs the other color.
 * Does not mutate inputs — returns candidates only.
 */
export function suggestImprovedColors(
  base: RGB,
  other: RGB,
  role: 'foreground' | 'background',
): { hex: string; ratio: number; passesAaNormal: boolean }[] {
  const otherL = relativeLuminance(other);
  const suggestions: { hex: string; ratio: number; passesAaNormal: boolean }[] =
    [];
  const steps = [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1];
  for (const t of steps) {
    const towardBlack: RGB = {
      r: Math.round(base.r * (1 - t)),
      g: Math.round(base.g * (1 - t)),
      b: Math.round(base.b * (1 - t)),
    };
    const towardWhite: RGB = {
      r: Math.round(base.r + (255 - base.r) * t),
      g: Math.round(base.g + (255 - base.g) * t),
      b: Math.round(base.b + (255 - base.b) * t),
    };
    for (const cand of [towardBlack, towardWhite]) {
      const L = relativeLuminance(cand);
      const ratio = contrastRatio(L, otherL);
      if (!Number.isFinite(ratio)) continue;
      const hex = rgbToHex(cand.r, cand.g, cand.b);
      if (suggestions.some((s) => s.hex === hex)) continue;
      suggestions.push({
        hex,
        ratio,
        passesAaNormal: ratio >= WCAG.aaNormal,
      });
    }
  }
  void role;
  suggestions.sort((a, b) => b.ratio - a.ratio);
  const originalHex = rgbToHex(base.r, base.g, base.b);
  return suggestions.filter((s) => s.hex !== originalHex).slice(0, 6);
}

export function buildContrastResult(params: {
  rgb1: RGB;
  rgb2: RGB;
  focus: AccessibilityFocus;
}): ContrastRatioResult {
  const { rgb1, rgb2, focus } = params;
  const hex1 = rgbToHex(rgb1.r, rgb1.g, rgb1.b);
  const hex2 = rgbToHex(rgb2.r, rgb2.g, rgb2.b);
  const luminance1 = relativeLuminance(rgb1);
  const luminance2 = relativeLuminance(rgb2);
  const ratio = contrastRatio(luminance1, luminance2);
  const contrastLabel = formatContrastRatio(ratio);
  const passes = evaluateWcag(ratio);
  const message = focusMessage(focus, passes, contrastLabel);

  return {
    hex1,
    hex2,
    rgb1,
    rgb2,
    luminance1,
    luminance2,
    contrastRatio: ratio,
    contrastLabel,
    passes,
    focus,
    focusMessage: message,
    summaryText: [
      `Contrast ${contrastLabel}`,
      `L1 ${luminance1.toFixed(4)}`,
      `L2 ${luminance2.toFixed(4)}`,
      `FG ${hex1}`,
      `BG ${hex2}`,
      message,
    ].join(' · '),
  };
}

export function formatResultSummary(
  result: ContrastRatioResult,
  pageUrl: string,
): string {
  return `${result.summaryText}\n${pageUrl}\n${MODEL_NOTE}\n${DISCLAIMER}`;
}

export { DISCLAIMER, MODEL_NOTE, WCAG };
