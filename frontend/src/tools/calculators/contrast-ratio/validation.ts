import { buildContrastResult, tryHexToRgb, tryRgbToHex } from './calculation';
import {
  ACCESSIBILITY_FOCUS_OPTIONS,
  DISPLAY_MODE_OPTIONS,
  type AccessibilityFocus,
  type ContrastRatioFieldErrors,
  type ContrastRatioInput,
  type ContrastRatioResult,
  type DisplayMode,
} from './types';

const MODE_IDS = new Set(DISPLAY_MODE_OPTIONS.map((m) => m.id));
const FOCUS_IDS = new Set(ACCESSIBILITY_FOCUS_OPTIONS.map((f) => f.id));

function parseChannel(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || !Number.isInteger(n) || n < 0 || n > 255) {
    return null;
  }
  return n;
}

function resolveRgb(
  hex: string,
  r: string,
  g: string,
  b: string,
): { rgb: { r: number; g: number; b: number } | null; via: 'hex' | 'rgb' | null } {
  const fromHex = tryHexToRgb(hex);
  if (fromHex) return { rgb: fromHex, via: 'hex' };

  const rr = parseChannel(r);
  const gg = parseChannel(g);
  const bb = parseChannel(b);
  if (rr != null && gg != null && bb != null) {
    return { rgb: { r: rr, g: gg, b: bb }, via: 'rgb' };
  }
  return { rgb: null, via: null };
}

export function validateContrastRatioInput(
  input: ContrastRatioInput,
): ContrastRatioFieldErrors {
  const errors: ContrastRatioFieldErrors = {};

  if (!MODE_IDS.has(input.displayMode as DisplayMode)) {
    errors.form = 'Select a valid display mode.';
  }
  if (!FOCUS_IDS.has(input.accessibilityFocus as AccessibilityFocus)) {
    errors.form = 'Select a valid accessibility focus.';
  }

  const c1 = resolveRgb(
    input.color1.hex,
    input.color1.r,
    input.color1.g,
    input.color1.b,
  );
  const c2 = resolveRgb(
    input.color2.hex,
    input.color2.r,
    input.color2.g,
    input.color2.b,
  );

  if (!c1.rgb) {
    if (input.color1.hex.trim() && !tryHexToRgb(input.color1.hex)) {
      errors.hex1 = 'Enter a valid 3- or 6-digit HEX color.';
    }
    if (parseChannel(input.color1.r) == null && input.color1.r.trim()) {
      errors.r1 = 'R must be an integer 0–255.';
    }
    if (parseChannel(input.color1.g) == null && input.color1.g.trim()) {
      errors.g1 = 'G must be an integer 0–255.';
    }
    if (parseChannel(input.color1.b) == null && input.color1.b.trim()) {
      errors.b1 = 'B must be an integer 0–255.';
    }
    if (!errors.hex1 && !errors.r1 && !errors.g1 && !errors.b1) {
      errors.color1 = 'Enter a valid HEX or RGB for color 1.';
    }
  }

  if (!c2.rgb) {
    if (input.color2.hex.trim() && !tryHexToRgb(input.color2.hex)) {
      errors.hex2 = 'Enter a valid 3- or 6-digit HEX color.';
    }
    if (parseChannel(input.color2.r) == null && input.color2.r.trim()) {
      errors.r2 = 'R must be an integer 0–255.';
    }
    if (parseChannel(input.color2.g) == null && input.color2.g.trim()) {
      errors.g2 = 'G must be an integer 0–255.';
    }
    if (parseChannel(input.color2.b) == null && input.color2.b.trim()) {
      errors.b2 = 'B must be an integer 0–255.';
    }
    if (!errors.hex2 && !errors.r2 && !errors.g2 && !errors.b2) {
      errors.color2 = 'Enter a valid HEX or RGB for color 2.';
    }
  }

  return errors;
}

/** Sync HEX ↔ RGB when one side changes. */
export function syncColorFromHex(hex: string): {
  hex: string;
  r: string;
  g: string;
  b: string;
} | null {
  const rgb = tryHexToRgb(hex);
  if (!rgb) return null;
  const normalized = tryRgbToHex(rgb.r, rgb.g, rgb.b);
  if (!normalized) return null;
  return {
    hex: normalized,
    r: String(rgb.r),
    g: String(rgb.g),
    b: String(rgb.b),
  };
}

export function syncColorFromRgb(
  r: string,
  g: string,
  b: string,
): { hex: string; r: string; g: string; b: string } | null {
  const rr = parseChannel(r);
  const gg = parseChannel(g);
  const bb = parseChannel(b);
  if (rr == null || gg == null || bb == null) return null;
  const hex = tryRgbToHex(rr, gg, bb);
  if (!hex) return null;
  return { hex, r: String(rr), g: String(gg), b: String(bb) };
}

export function evaluateContrastRatio(input: ContrastRatioInput): {
  errors: ContrastRatioFieldErrors;
  result: ContrastRatioResult | null;
} {
  const errors = validateContrastRatioInput(input);
  if (
    errors.form ||
    errors.color1 ||
    errors.color2 ||
    errors.hex1 ||
    errors.hex2 ||
    errors.r1 ||
    errors.g1 ||
    errors.b1 ||
    errors.r2 ||
    errors.g2 ||
    errors.b2
  ) {
    return { errors, result: null };
  }

  const c1 = resolveRgb(
    input.color1.hex,
    input.color1.r,
    input.color1.g,
    input.color1.b,
  );
  const c2 = resolveRgb(
    input.color2.hex,
    input.color2.r,
    input.color2.g,
    input.color2.b,
  );
  if (!c1.rgb || !c2.rgb) {
    return { errors, result: null };
  }

  return {
    errors,
    result: buildContrastResult({
      rgb1: c1.rgb,
      rgb2: c2.rgb,
      focus: input.accessibilityFocus,
    }),
  };
}
