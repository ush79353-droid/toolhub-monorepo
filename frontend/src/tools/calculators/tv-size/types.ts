/**
 * TV Size Calculator — resolution / diagonal / aspect → dims, Dopt, Dmin, PPI.
 */

export type DiagonalUnit = 'in' | 'cm';
export type DistanceDisplayUnit = 'm' | 'ft';

export type ResolutionId =
  | '480p'
  | '720p'
  | '1080p'
  | '1440p'
  | '2160p'
  | '4320p';

export type AspectPresetId = '4:3' | '16:9' | '21:9' | '32:9';

/** 20/20 acuity: one arcminute (1/60°) — pixel-visibility threshold for Dmin. */
export const ACUITY_ARCMIN_DEG = 1 / 60;

export const M_PER_INCH = 0.0254;
export const CM_PER_M = 100;
export const FT_PER_M = 1 / 0.3048;

export const RESOLUTION_PRESETS: readonly {
  id: ResolutionId;
  label: string;
  verticalPx: number;
  /** Standard 16:9 horizontal pixel count. */
  horizontalPx16x9: number;
}[] = [
  { id: '480p', label: '480p', verticalPx: 480, horizontalPx16x9: 854 },
  { id: '720p', label: '720p', verticalPx: 720, horizontalPx16x9: 1280 },
  { id: '1080p', label: '1080p', verticalPx: 1080, horizontalPx16x9: 1920 },
  { id: '1440p', label: '1440p', verticalPx: 1440, horizontalPx16x9: 2560 },
  {
    id: '2160p',
    label: '2160p (4K UHD)',
    verticalPx: 2160,
    horizontalPx16x9: 3840,
  },
  {
    id: '4320p',
    label: '4320p (8K UHD)',
    verticalPx: 4320,
    horizontalPx16x9: 7680,
  },
];

export const ASPECT_PRESETS: readonly {
  id: AspectPresetId;
  label: string;
  a: number;
  b: number;
}[] = [
  { id: '4:3', label: '4:3', a: 4, b: 3 },
  { id: '16:9', label: '16:9', a: 16, b: 9 },
  { id: '21:9', label: '21:9', a: 21, b: 9 },
  { id: '32:9', label: '32:9', a: 32, b: 9 },
];

export const MODEL_NOTE =
  'W,H from diagonal × aspect. Dopt = W/(2 tan(θ/2)). Dmin from pixel pitch W/Nh at 1′ visual acuity. PPI = √(Nh²+Nv²)/Sin.';

export const DISCLAIMER =
  'Planning estimates only. Comfort, content, and eyesight vary. Dmin is a theoretical pixel-visibility distance, not a medical or manufacturer guarantee.';

export const GUIDANCE_NOTE =
  'Pick resolution and diagonal. Optionally open width/aspect/angle controls. Optimal and minimum distances update automatically.';

export interface TvSizeInput {
  resolution: ResolutionId;
  screenSize: string;
  screenUnit: DiagonalUnit;
  showWidthAngle: boolean;
  aspectPreset: AspectPresetId;
  viewingAngleDeg: string;
  distanceUnit: DistanceDisplayUnit;
}

export interface TvSizeResult {
  resolution: ResolutionId;
  horizontalPx: number;
  verticalPx: number;
  aspectA: number;
  aspectB: number;
  diagonalM: number;
  diagonalIn: number;
  widthM: number;
  heightM: number;
  viewingAngleDeg: number;
  optimalDistanceM: number;
  minimalDistanceM: number;
  pixelPitchM: number;
  ppi: number;
  acuityArcminDeg: number;
  summaryText: string;
  explanation: string;
}

export interface TvSizeFieldErrors {
  form?: string;
  screenSize?: string;
  viewingAngleDeg?: string;
}

export function createDefaultInput(): TvSizeInput {
  return {
    resolution: '1080p',
    screenSize: '55',
    screenUnit: 'in',
    showWidthAngle: true,
    aspectPreset: '16:9',
    viewingAngleDeg: '30',
    distanceUnit: 'm',
  };
}

export function createEmptyInput(): TvSizeInput {
  return createDefaultInput();
}

export function createBlankInput(): TvSizeInput {
  return {
    resolution: '1080p',
    screenSize: '',
    screenUnit: 'in',
    showWidthAngle: true,
    aspectPreset: '16:9',
    viewingAngleDeg: '',
    distanceUnit: 'm',
  };
}
