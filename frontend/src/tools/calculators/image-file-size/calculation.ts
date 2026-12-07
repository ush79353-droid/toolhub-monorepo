/**
 * Image File Size Calculator — pure engine (no React / HTTP / Mongo).
 */

import {
  BIT_DEPTH_PRESETS,
  DISCLAIMER,
  MODEL_NOTE,
  SIZE_UNITS,
  type BitDepthPreset,
  type ColorMode,
  type ImageFileSizeResult,
  type ResolutionUnit,
  type SizeUnit,
} from './types';

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(15));
}

export function totalPixels(widthPx: number, heightPx: number): number {
  if (!(widthPx > 0) || !(heightPx > 0)) return NaN;
  return clean(widthPx * heightPx);
}

export function bitsPerPixelFromChannels(
  bitsPerChannel: number,
  channels: number,
): number {
  if (!(bitsPerChannel > 0) || !(channels > 0)) return NaN;
  return clean(bitsPerChannel * channels);
}

export function resolveBitsPerPixel(opts: {
  colorMode: ColorMode;
  bitDepthPreset: BitDepthPreset;
  customBitsPerPixel: number | null;
  bitsPerChannel: number | null;
  channels: number | null;
}): number {
  const { colorMode } = opts;
  if (colorMode === 'grayscale') {
    const b = opts.bitsPerChannel ?? 8;
    return bitsPerPixelFromChannels(b, 1);
  }
  if (colorMode === 'rgb') {
    const b = opts.bitsPerChannel ?? 8;
    return bitsPerPixelFromChannels(b, 3);
  }
  if (colorMode === 'rgba') {
    const b = opts.bitsPerChannel ?? 8;
    return bitsPerPixelFromChannels(b, 4);
  }
  if (colorMode === 'custom-channels') {
    if (opts.bitsPerChannel == null || opts.channels == null) return NaN;
    return bitsPerPixelFromChannels(opts.bitsPerChannel, opts.channels);
  }
  // preset-bpp: total bits per pixel — do not multiply by channels again
  if (opts.bitDepthPreset === 'custom') {
    return opts.customBitsPerPixel != null && opts.customBitsPerPixel > 0
      ? opts.customBitsPerPixel
      : NaN;
  }
  const preset = BIT_DEPTH_PRESETS.find((p) => p.id === opts.bitDepthPreset);
  return preset?.bitsPerPixel ?? NaN;
}

export function uncompressedBits(
  widthPx: number,
  heightPx: number,
  bitsPerPixel: number,
): number {
  const p = totalPixels(widthPx, heightPx);
  if (!(p > 0) || !(bitsPerPixel > 0)) return NaN;
  return clean(p * bitsPerPixel);
}

export function bitsToBytes(bits: number): number {
  if (!(bits >= 0) || !Number.isFinite(bits)) return NaN;
  return clean(bits / 8);
}

export function bytesToUnit(bytes: number, unit: SizeUnit): number {
  if (!(bytes >= 0) || !Number.isFinite(bytes)) return NaN;
  switch (unit) {
    case 'bits':
      return clean(bytes * 8);
    case 'bytes':
      return bytes;
    case 'KiB':
      return clean(bytes / 1024);
    case 'MiB':
      return clean(bytes / 1024 ** 2);
    case 'GiB':
      return clean(bytes / 1024 ** 3);
    case 'KB':
      return clean(bytes / 1e3);
    case 'MB':
      return clean(bytes / 1e6);
    case 'GB':
      return clean(bytes / 1e9);
  }
}

export function pickDefaultSizeUnit(bytes: number): SizeUnit {
  if (!(bytes >= 0) || !Number.isFinite(bytes)) return 'bytes';
  if (bytes >= 1024 ** 3) return 'GiB';
  if (bytes >= 1024 ** 2) return 'MiB';
  if (bytes >= 1024) return 'KiB';
  if (bytes >= 1) return 'bytes';
  return 'bits';
}

function trimNum(n: number, maxDecimals: number): string {
  if (!Number.isFinite(n)) return '—';
  if (Math.abs(n - Math.round(n)) < 1e-9 && Math.abs(n) < 1e15) {
    return String(Math.round(n));
  }
  const fixed = n.toFixed(maxDecimals);
  return fixed.replace(/\.?0+$/, '');
}

export function formatSizeValue(value: number, unit: SizeUnit): string {
  if (!Number.isFinite(value)) return '—';
  const decimals =
    unit === 'bits' || unit === 'bytes' ? 0 : value >= 100 ? 2 : 4;
  return `${trimNum(value, decimals)} ${unit}`;
}

export function colorModeLabel(
  colorMode: ColorMode,
  bitsPerPixel: number,
  bitsPerChannel?: number,
  channels?: number,
): string {
  switch (colorMode) {
    case 'grayscale':
      return `Grayscale (${bitsPerChannel ?? 8} bit/channel × 1)`;
    case 'rgb':
      return `RGB (${bitsPerChannel ?? 8} bit/channel × 3 = ${bitsPerPixel} bpp)`;
    case 'rgba':
      return `RGBA (${bitsPerChannel ?? 8} bit/channel × 4 = ${bitsPerPixel} bpp)`;
    case 'custom-channels':
      return `Custom channels (${bitsPerChannel} × ${channels} = ${bitsPerPixel} bpp)`;
    default:
      return `${bitsPerPixel} bits per pixel`;
  }
}

/** Physical print size from pixels ÷ resolution. Does not affect file size. */
export function printSizeFromPixels(
  pixels: number,
  resolution: number,
  unit: ResolutionUnit,
): number {
  if (!(pixels > 0) || !(resolution > 0)) return NaN;
  return clean(pixels / resolution);
}

export function buildImageFileSizeResult(params: {
  widthPx: number;
  heightPx: number;
  bitsPerPixel: number;
  colorMode: ColorMode;
  bitsPerChannel?: number;
  channels?: number;
  sizeUnit: SizeUnit;
  resolution: number | null;
  resolutionUnit: ResolutionUnit;
}): ImageFileSizeResult {
  const {
    widthPx,
    heightPx,
    bitsPerPixel,
    colorMode,
    sizeUnit,
    resolution,
    resolutionUnit,
  } = params;

  const pixels = totalPixels(widthPx, heightPx);
  const bits = uncompressedBits(widthPx, heightPx, bitsPerPixel);
  const bytes = bitsToBytes(bits);
  const kib = bytesToUnit(bytes, 'KiB');
  const mib = bytesToUnit(bytes, 'MiB');
  const gib = bytesToUnit(bytes, 'GiB');
  const kb = bytesToUnit(bytes, 'KB');
  const mb = bytesToUnit(bytes, 'MB');
  const gb = bytesToUnit(bytes, 'GB');
  const primaryValue = bytesToUnit(bytes, sizeUnit);
  const primaryLabel = formatSizeValue(primaryValue, sizeUnit);

  const modeLabel = colorModeLabel(
    colorMode,
    bitsPerPixel,
    params.bitsPerChannel,
    params.channels,
  );

  let printWidth: number | null = null;
  let printHeight: number | null = null;
  let printUnitLabel: string | null = null;
  if (resolution != null && resolution > 0) {
    printWidth = printSizeFromPixels(widthPx, resolution, resolutionUnit);
    printHeight = printSizeFromPixels(heightPx, resolution, resolutionUnit);
    printUnitLabel = resolutionUnit === 'ppi' ? 'in' : 'cm';
  }

  const explanation = `${widthPx}×${heightPx} px · ${modeLabel} → ${trimNum(pixels, 0)} pixels · ${primaryLabel} uncompressed`;

  const summaryText = [
    'Image File Size Calculator',
    `Dimensions: ${widthPx} × ${heightPx} px`,
    `Bit depth: ${modeLabel}`,
    `Pixels: ${trimNum(pixels, 0)}`,
    `Bits: ${trimNum(bits, 0)}`,
    `Bytes: ${trimNum(bytes, 0)}`,
    `Size: ${primaryLabel}`,
    DISCLAIMER,
  ].join('\n');

  return {
    widthPx,
    heightPx,
    bitsPerPixel,
    colorModeLabel: modeLabel,
    totalPixels: pixels,
    totalBits: bits,
    totalBytes: bytes,
    kib,
    mib,
    gib,
    kb,
    mb,
    gb,
    primaryValue,
    primaryLabel,
    sizeUnit,
    resolution,
    resolutionUnit: resolution != null ? resolutionUnit : null,
    printWidth,
    printHeight,
    printUnitLabel,
    summaryText,
    explanation,
  };
}

export function formatResultSummary(
  result: ImageFileSizeResult,
  pageUrl: string,
): string {
  return `${result.summaryText}\n${pageUrl}\n${MODEL_NOTE}`;
}

export { DISCLAIMER, MODEL_NOTE, SIZE_UNITS };
