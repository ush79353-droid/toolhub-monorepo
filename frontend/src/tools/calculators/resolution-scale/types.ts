/**
 * Resolution Scale Calculator — upscale/downscale pixel dimensions.
 */

export type ResolutionPresetId =
  | '360p'
  | '480p'
  | '720p'
  | '1080p'
  | '1440p'
  | '4k-uhd'
  | '4k-dci'
  | '5k'
  | '8k-uhd'
  | '1280x800'
  | '1920x1200'
  | '2560x1600'
  | '2560x1080'
  | '3440x1440'
  | '3840x1600'
  | 'custom';

export type ScaleMethod =
  | 'percentage'
  | 'multiplier'
  | 'target'
  | 'custom';

export type ScalePresetId =
  | '25'
  | '50'
  | '75'
  | '90'
  | '100'
  | '125'
  | '150'
  | '200'
  | 'custom';

export type TargetDrive = 'both' | 'width' | 'height';

export type ScaleDirection = 'upscaled' | 'downscaled' | 'unchanged';
export type ScaleUniformity = 'uniform' | 'non-uniform';

export const RESOLUTION_PRESETS: readonly {
  id: ResolutionPresetId;
  label: string;
  widthPx: number | null;
  heightPx: number | null;
}[] = [
  { id: '360p', label: '360p — 640 × 360', widthPx: 640, heightPx: 360 },
  { id: '480p', label: '480p — 854 × 480', widthPx: 854, heightPx: 480 },
  { id: '720p', label: '720p — 1280 × 720', widthPx: 1280, heightPx: 720 },
  { id: '1080p', label: '1080p — 1920 × 1080', widthPx: 1920, heightPx: 1080 },
  { id: '1440p', label: '1440p — 2560 × 1440', widthPx: 2560, heightPx: 1440 },
  { id: '4k-uhd', label: '4K UHD — 3840 × 2160', widthPx: 3840, heightPx: 2160 },
  { id: '4k-dci', label: '4K DCI — 4096 × 2160', widthPx: 4096, heightPx: 2160 },
  { id: '5k', label: '5K — 5120 × 2880', widthPx: 5120, heightPx: 2880 },
  { id: '8k-uhd', label: '8K UHD — 7680 × 4320', widthPx: 7680, heightPx: 4320 },
  { id: '1280x800', label: '1280 × 800', widthPx: 1280, heightPx: 800 },
  { id: '1920x1200', label: '1920 × 1200', widthPx: 1920, heightPx: 1200 },
  { id: '2560x1600', label: '2560 × 1600', widthPx: 2560, heightPx: 1600 },
  { id: '2560x1080', label: '2560 × 1080 ultrawide', widthPx: 2560, heightPx: 1080 },
  { id: '3440x1440', label: '3440 × 1440 ultrawide', widthPx: 3440, heightPx: 1440 },
  { id: '3840x1600', label: '3840 × 1600 ultrawide', widthPx: 3840, heightPx: 1600 },
  { id: 'custom', label: 'Custom resolution', widthPx: null, heightPx: null },
];

export const SCALE_PRESETS: readonly {
  id: ScalePresetId;
  label: string;
  percent: number | null;
}[] = [
  { id: '25', label: '25%', percent: 25 },
  { id: '50', label: '50%', percent: 50 },
  { id: '75', label: '75%', percent: 75 },
  { id: '90', label: '90%', percent: 90 },
  { id: '100', label: '100%', percent: 100 },
  { id: '125', label: '125%', percent: 125 },
  { id: '150', label: '150%', percent: 150 },
  { id: '200', label: '200%', percent: 200 },
  { id: 'custom', label: 'Custom', percent: null },
];

export const MODEL_NOTE =
  'Sx = W2/W1, Sy = H2/H1. Percentage P = S×100. Uniform scale uses the same S on both axes. Final pixel sides round to nearest integer. Preserving aspect ratio locks W/H to the original ratio.';

export const DISCLAIMER =
  'Educational pixel-dimension scaling. Upscaling does not invent image detail — interpolation fills pixels. Display PPI and compression are out of scope.';

export const GUIDANCE_NOTE =
  'Pick an original resolution (or custom), choose percentage / multiplier / target / custom axes, optionally lock aspect ratio, then compare scaled dimensions and pixel counts.';

export interface ResolutionScaleInput {
  resolutionPreset: ResolutionPresetId;
  originalWidth: string;
  originalHeight: string;
  method: ScaleMethod;
  scalePreset: ScalePresetId;
  uniformPercent: string;
  scaleFactor: string;
  horizontalPercent: string;
  verticalPercent: string;
  targetWidth: string;
  targetHeight: string;
  targetDrive: TargetDrive;
  maintainAspect: boolean;
}

export interface ResolutionScaleResult {
  originalWidth: number;
  originalHeight: number;
  scaledWidth: number;
  scaledHeight: number;
  scaledWidthExact: number;
  scaledHeightExact: number;
  horizontalFactor: number;
  verticalFactor: number;
  horizontalPercent: number;
  verticalPercent: number;
  overallFactor: number;
  originalAspectLabel: string;
  scaledAspectLabel: string;
  originalAspectDecimal: number;
  scaledAspectDecimal: number;
  aspectDifference: number;
  aspectPreserved: boolean;
  originalPixels: number;
  scaledPixels: number;
  pixelDifference: number;
  pixelPercentChange: number;
  areaRatio: number;
  originalMegapixels: number;
  scaledMegapixels: number;
  horizontalPixelDiff: number;
  verticalPixelDiff: number;
  direction: ScaleDirection;
  uniformity: ScaleUniformity;
  method: ScaleMethod;
  summaryText: string;
  explanation: string;
}

export interface ResolutionScaleFieldErrors {
  form?: string;
  originalWidth?: string;
  originalHeight?: string;
  uniformPercent?: string;
  scaleFactor?: string;
  horizontalPercent?: string;
  verticalPercent?: string;
  targetWidth?: string;
  targetHeight?: string;
}

export function createDefaultInput(): ResolutionScaleInput {
  return {
    resolutionPreset: '1080p',
    originalWidth: '1920',
    originalHeight: '1080',
    method: 'percentage',
    scalePreset: '150',
    uniformPercent: '150',
    scaleFactor: '1.5',
    horizontalPercent: '150',
    verticalPercent: '150',
    targetWidth: '2880',
    targetHeight: '1620',
    targetDrive: 'both',
    maintainAspect: true,
  };
}

export function createEmptyInput(): ResolutionScaleInput {
  return createDefaultInput();
}

export function createBlankInput(): ResolutionScaleInput {
  return {
    ...createDefaultInput(),
    originalWidth: '',
    originalHeight: '',
    uniformPercent: '',
    scaleFactor: '',
    horizontalPercent: '',
    verticalPercent: '',
    targetWidth: '',
    targetHeight: '',
    scalePreset: 'custom',
    resolutionPreset: 'custom',
  };
}
