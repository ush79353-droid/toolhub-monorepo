/**
 * Aspect Ratio Calculator — pure engine (no React / HTTP / Mongo).
 */

import {
  ASPECT_PRESETS,
  DISCLAIMER,
  MODEL_NOTE,
  type AspectRatioResult,
  type ClosestFormat,
  type Orientation,
} from './types';

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

/** Euclidean GCD for non-negative integers. */
export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x;
}

/**
 * Scale nearly-integral floats to integers for GCD (e.g. 19.5 → 195 with ×10).
 * Caps scale so values stay within safe integer range.
 */
export function toIntegerPair(
  width: number,
  height: number,
): { w: number; h: number; scale: number } {
  let scale = 1;
  let w = width;
  let h = height;
  for (let i = 0; i < 6; i++) {
    const wr = Math.round(w);
    const hr = Math.round(h);
    if (Math.abs(w - wr) < 1e-9 && Math.abs(h - hr) < 1e-9) {
      return { w: wr, h: hr, scale };
    }
    w *= 10;
    h *= 10;
    scale *= 10;
  }
  return {
    w: Math.round(w),
    h: Math.round(h),
    scale,
  };
}

export function simplifyAspectRatio(
  width: number,
  height: number,
): { arWidth: number; arHeight: number; ratioLabel: string } {
  if (!(width > 0) || !(height > 0)) {
    return { arWidth: NaN, arHeight: NaN, ratioLabel: '—' };
  }
  const { w, h } = toIntegerPair(width, height);
  const g = gcd(w, h);
  if (g === 0) {
    return { arWidth: NaN, arHeight: NaN, ratioLabel: '—' };
  }
  const arWidth = w / g;
  const arHeight = h / g;
  return {
    arWidth,
    arHeight,
    ratioLabel: `${arWidth}:${arHeight}`,
  };
}

export function decimalAspectRatio(width: number, height: number): number {
  if (!(height > 0) || !(width > 0)) return NaN;
  return clean(width / height);
}

export function detectOrientation(
  width: number,
  height: number,
): Orientation {
  if (!(width > 0) || !(height > 0)) return 'square';
  if (Math.abs(width - height) < 1e-9) return 'square';
  return width > height ? 'landscape' : 'portrait';
}

export function calculateHeightFromRatio(
  width: number,
  ratioWidth: number,
  ratioHeight: number,
): number {
  if (!(width > 0) || !(ratioWidth > 0) || !(ratioHeight > 0)) return NaN;
  return clean(width * (ratioHeight / ratioWidth));
}

export function calculateWidthFromRatio(
  height: number,
  ratioWidth: number,
  ratioHeight: number,
): number {
  if (!(height > 0) || !(ratioWidth > 0) || !(ratioHeight > 0)) return NaN;
  return clean(height * (ratioWidth / ratioHeight));
}

export function matchClosestFormat(decimal: number): ClosestFormat | null {
  if (!Number.isFinite(decimal) || decimal <= 0) return null;
  let best: ClosestFormat | null = null;
  for (const p of ASPECT_PRESETS) {
    const d = p.width / p.height;
    const delta = Math.abs(d - decimal);
    if (!best || delta < best.delta) {
      best = {
        label: p.label,
        use: p.use,
        decimal: clean(d),
        delta: clean(delta),
      };
    }
  }
  return best;
}

export function formatResolution(width: number, height: number): string {
  const w =
    Math.abs(width - Math.round(width)) < 1e-6
      ? String(Math.round(width))
      : String(clean(width));
  const h =
    Math.abs(height - Math.round(height)) < 1e-6
      ? String(Math.round(height))
      : String(clean(height));
  return `${w} × ${h}`;
}

export function buildAspectRatioFromPixels(
  width: number,
  height: number,
): AspectRatioResult {
  const simplified = simplifyAspectRatio(width, height);
  const decimal = decimalAspectRatio(width, height);
  const orientation = detectOrientation(width, height);
  const closest = matchClosestFormat(decimal);
  const summaryText = [
    `Aspect Ratio: ${simplified.ratioLabel}`,
    `Width: ${width} px`,
    `Height: ${height} px`,
    `Decimal Ratio: ${decimal}`,
    `Orientation: ${orientation}`,
    closest
      ? `Closest format: ${closest.label} (${closest.use})`
      : null,
  ]
    .filter(Boolean)
    .join('\n');

  return {
    mode: 'aspect-ratio',
    width,
    height,
    arWidth: simplified.arWidth,
    arHeight: simplified.arHeight,
    ratioLabel: simplified.ratioLabel,
    decimal,
    orientation,
    closest,
    knownSide: null,
    calculatedSide: null,
    wasRounded: false,
    summaryText,
  };
}

export function buildScreenDimensions(params: {
  ratioWidth: number;
  ratioHeight: number;
  knownSide: 'width' | 'height';
  knownValue: number;
}): AspectRatioResult {
  const { ratioWidth, ratioHeight, knownSide, knownValue } = params;
  let width: number;
  let height: number;
  let calculatedSide: 'width' | 'height';

  if (knownSide === 'width') {
    width = knownValue;
    height = calculateHeightFromRatio(knownValue, ratioWidth, ratioHeight);
    calculatedSide = 'height';
  } else {
    height = knownValue;
    width = calculateWidthFromRatio(knownValue, ratioWidth, ratioHeight);
    calculatedSide = 'width';
  }

  const roundedW = Math.round(width);
  const roundedH = Math.round(height);
  const wasRounded =
    Math.abs(width - roundedW) > 1e-6 || Math.abs(height - roundedH) > 1e-6;

  // Display integer pixels when extremely close; keep exact math in fields.
  const displayW = wasRounded ? width : roundedW;
  const displayH = wasRounded ? height : roundedH;

  const simplified = simplifyAspectRatio(ratioWidth, ratioHeight);
  const decimal = decimalAspectRatio(ratioWidth, ratioHeight);
  const orientation = detectOrientation(displayW, displayH);
  const closest = matchClosestFormat(decimal);

  const summaryText = [
    `Aspect Ratio: ${simplified.ratioLabel}`,
    `Width: ${displayW} px`,
    `Height: ${displayH} px`,
    `Decimal Ratio: ${decimal}`,
    `Orientation: ${orientation}`,
    wasRounded ? 'Note: calculated side is non-integer (shown precisely).' : null,
  ]
    .filter(Boolean)
    .join('\n');

  return {
    mode: 'screen-dimensions',
    width: displayW,
    height: displayH,
    arWidth: simplified.arWidth,
    arHeight: simplified.arHeight,
    ratioLabel: simplified.ratioLabel,
    decimal,
    orientation,
    closest,
    knownSide,
    calculatedSide,
    wasRounded,
    summaryText,
  };
}

export function formatResultSummary(
  result: AspectRatioResult,
  pageUrl: string,
): string {
  return `${result.summaryText}\n${pageUrl}\n${MODEL_NOTE}\n${DISCLAIMER}`;
}

export { DISCLAIMER, MODEL_NOTE };
