/**
 * Aspect Ratio Calculator — dual mode: simplify AR from pixels, or solve W/H.
 */

export type AspectMode = 'aspect-ratio' | 'screen-dimensions';

export type KnownDimension = 'width' | 'height';

export type Orientation = 'landscape' | 'portrait' | 'square';

export const MODE_OPTIONS: readonly { id: AspectMode; label: string }[] = [
  { id: 'aspect-ratio', label: 'Aspect ratio' },
  { id: 'screen-dimensions', label: 'Screen dimensions' },
];

export interface AspectPreset {
  id: string;
  label: string;
  width: number;
  height: number;
  use: string;
}

/** Common presets (ratios may be fractional, e.g. 19.5:9). */
export const ASPECT_PRESETS: readonly AspectPreset[] = [
  { id: '1-1', label: '1:1', width: 1, height: 1, use: 'Square images' },
  { id: '4-3', label: '4:3', width: 4, height: 3, use: 'Traditional displays' },
  { id: '3-2', label: '3:2', width: 3, height: 2, use: 'Photography' },
  { id: '5-4', label: '5:4', width: 5, height: 4, use: 'Photography and displays' },
  { id: '16-9', label: '16:9', width: 16, height: 9, use: 'HD and modern video' },
  { id: '16-10', label: '16:10', width: 16, height: 10, use: 'Computer displays' },
  { id: '18-9', label: '18:9', width: 18, height: 9, use: 'Smartphone displays' },
  { id: '19.5-9', label: '19.5:9', width: 19.5, height: 9, use: 'Smartphone displays' },
  { id: '21-9', label: '21:9', width: 21, height: 9, use: 'Ultrawide displays' },
  { id: '32-9', label: '32:9', width: 32, height: 9, use: 'Super ultrawide' },
  { id: '9-16', label: '9:16', width: 9, height: 16, use: 'Vertical video' },
  { id: '4-5', label: '4:5', width: 4, height: 5, use: 'Social media portraits' },
  { id: '3-4', label: '3:4', width: 3, height: 4, use: 'Portrait photography' },
];

export const MODEL_NOTE =
  'Aspect ratios simplify via GCD of the pixel dimensions. Screen-dimension mode solves the missing side from the selected ratio; non-integer results are rounded for display when noted.';

export const DISCLAIMER =
  'Educational sizing aid. Physical screen size (inches/cm) is not the same as pixel resolution. Cropping or letterboxing may still be required for a target format.';

export const GUIDANCE_NOTE =
  'Choose aspect ratio or screen dimensions. Enter pixel sizes or pick a preset ratio, then review the simplified ratio, orientation, and closest common format.';

export const MAX_DIMENSION = 100_000_000;

export interface AspectRatioInput {
  mode: AspectMode;
  /** Mode A: pixel width/height */
  pixelWidth: string;
  pixelHeight: string;
  /** Mode B: ratio + known side */
  ratioWidth: string;
  ratioHeight: string;
  knownSide: KnownDimension;
  knownValue: string;
  presetId: string;
}

export interface ClosestFormat {
  label: string;
  use: string;
  decimal: number;
  delta: number;
}

export interface AspectRatioResult {
  mode: AspectMode;
  width: number;
  height: number;
  arWidth: number;
  arHeight: number;
  ratioLabel: string;
  decimal: number;
  orientation: Orientation;
  closest: ClosestFormat | null;
  knownSide: KnownDimension | null;
  calculatedSide: KnownDimension | null;
  wasRounded: boolean;
  summaryText: string;
}

export interface AspectRatioFieldErrors {
  form?: string;
  pixelWidth?: string;
  pixelHeight?: string;
  ratioWidth?: string;
  ratioHeight?: string;
  knownValue?: string;
}

export function createDefaultInput(): AspectRatioInput {
  return {
    mode: 'aspect-ratio',
    pixelWidth: '1920',
    pixelHeight: '1080',
    ratioWidth: '16',
    ratioHeight: '9',
    knownSide: 'width',
    knownValue: '1920',
    presetId: '16-9',
  };
}

export function createEmptyInput(): AspectRatioInput {
  return createDefaultInput();
}

export function createBlankInput(): AspectRatioInput {
  return {
    mode: 'aspect-ratio',
    pixelWidth: '',
    pixelHeight: '',
    ratioWidth: '16',
    ratioHeight: '9',
    knownSide: 'width',
    knownValue: '',
    presetId: '16-9',
  };
}
