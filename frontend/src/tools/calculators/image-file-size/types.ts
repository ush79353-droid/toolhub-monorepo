/**
 * Image File Size Calculator — uncompressed raster payload estimates.
 */

export type BitDepthPreset = '1' | '8' | '16' | '24' | '32' | 'custom';

export type ColorMode =
  | 'preset-bpp'
  | 'grayscale'
  | 'rgb'
  | 'rgba'
  | 'custom-channels';

export type SizeUnit = 'bits' | 'bytes' | 'KiB' | 'MiB' | 'GiB' | 'KB' | 'MB' | 'GB';

export type ResolutionUnit = 'ppi' | 'ppcm';

export const MODEL_NOTE =
  'Uncompressed size S_bits = W × H × B (B = bits per pixel). Bytes = bits / 8. Primary display uses binary KiB/MiB/GiB (÷ 1024ⁿ). Resolution (PPI/PPCM) does not change file size when pixel dimensions are fixed.';

export const DISCLAIMER =
  'This is the estimated uncompressed image size. Actual JPEG, PNG, WebP, or AVIF files differ due to compression, format, metadata, and encoding.';

export const GUIDANCE_NOTE =
  'Choose bit depth and enter width × height in pixels. Results update instantly. Resolution is optional for print-size context only — it does not multiply file size.';

export const BIT_DEPTH_PRESETS: readonly {
  id: BitDepthPreset;
  label: string;
  bitsPerPixel: number | null;
}[] = [
  { id: '1', label: '1 bit (black and white)', bitsPerPixel: 1 },
  { id: '8', label: '8 bit', bitsPerPixel: 8 },
  { id: '16', label: '16 bit', bitsPerPixel: 16 },
  { id: '24', label: '24 bit (true color)', bitsPerPixel: 24 },
  { id: '32', label: '32 bit', bitsPerPixel: 32 },
  { id: 'custom', label: 'Custom bit depth', bitsPerPixel: null },
];

export const SIZE_UNITS: readonly {
  id: SizeUnit;
  label: string;
  kind: 'raw' | 'binary' | 'decimal';
}[] = [
  { id: 'bits', label: 'Bits', kind: 'raw' },
  { id: 'bytes', label: 'Bytes', kind: 'raw' },
  { id: 'KiB', label: 'KiB (binary)', kind: 'binary' },
  { id: 'MiB', label: 'MiB (binary)', kind: 'binary' },
  { id: 'GiB', label: 'GiB (binary)', kind: 'binary' },
  { id: 'KB', label: 'KB (decimal)', kind: 'decimal' },
  { id: 'MB', label: 'MB (decimal)', kind: 'decimal' },
  { id: 'GB', label: 'GB (decimal)', kind: 'decimal' },
];

export interface ImageFileSizeInput {
  bitDepthPreset: BitDepthPreset;
  customBitsPerPixel: string;
  colorMode: ColorMode;
  bitsPerChannel: string;
  channels: string;
  widthPx: string;
  heightPx: string;
  resolution: string;
  resolutionUnit: ResolutionUnit;
  sizeUnit: SizeUnit;
}

export interface ImageFileSizeResult {
  widthPx: number;
  heightPx: number;
  bitsPerPixel: number;
  colorModeLabel: string;
  totalPixels: number;
  totalBits: number;
  totalBytes: number;
  kib: number;
  mib: number;
  gib: number;
  kb: number;
  mb: number;
  gb: number;
  primaryValue: number;
  primaryLabel: string;
  sizeUnit: SizeUnit;
  resolution: number | null;
  resolutionUnit: ResolutionUnit | null;
  printWidth: number | null;
  printHeight: number | null;
  printUnitLabel: string | null;
  summaryText: string;
  explanation: string;
}

export interface ImageFileSizeFieldErrors {
  form?: string;
  customBitsPerPixel?: string;
  bitsPerChannel?: string;
  channels?: string;
  widthPx?: string;
  heightPx?: string;
  resolution?: string;
  sizeUnit?: string;
}

export function createDefaultInput(): ImageFileSizeInput {
  return {
    bitDepthPreset: '24',
    customBitsPerPixel: '24',
    colorMode: 'preset-bpp',
    bitsPerChannel: '8',
    channels: '3',
    widthPx: '640',
    heightPx: '480',
    resolution: '72',
    resolutionUnit: 'ppi',
    sizeUnit: 'KiB',
  };
}

export function createEmptyInput(): ImageFileSizeInput {
  return createDefaultInput();
}

export function createBlankInput(): ImageFileSizeInput {
  return {
    bitDepthPreset: '24',
    customBitsPerPixel: '',
    colorMode: 'preset-bpp',
    bitsPerChannel: '',
    channels: '',
    widthPx: '',
    heightPx: '',
    resolution: '',
    resolutionUnit: 'ppi',
    sizeUnit: 'KiB',
  };
}
