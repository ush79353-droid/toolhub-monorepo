/**
 * Projector Calculator — screen size, viewing distance, brightness, throw, offset.
 */

export type LengthUnit = 'in' | 'cm';
export type DistanceUnit = 'm' | 'ft';
export type ScreenDrive = 'diagonal' | 'width' | 'height';
export type ThrowDrive = 'ratio' | 'distance' | 'width';
export type ViewingStandard = 'thx' | 'smpte' | 'custom';
export type AmbientPreset = 'dark' | 'dim' | 'moderate' | 'bright';
export type MountPosition = 'ceiling' | 'table' | 'rear';
export type BrightnessBand = 'low' | 'moderate' | 'recommended' | 'high';

export type AspectPresetId =
  | '4-3'
  | '16-9'
  | '16-10'
  | '21-9'
  | '2.35-1'
  | '2.40-1'
  | 'custom';

export type ResolutionPresetId =
  | '720p'
  | '1080p'
  | '1440p'
  | '4k-uhd'
  | '4k-dci'
  | '8k-uhd'
  | 'custom';

export const CM_PER_INCH = 2.54;
export const INCHES_PER_FOOT = 12;
export const FEET_PER_METER = 3.28084;
export const FL_TO_CD_M2 = 3.426;

/** THX-style horizontal FOV target (degrees). */
export const THX_HORIZONTAL_DEG = 36;
/** SMPTE-style horizontal FOV target (degrees). */
export const SMPTE_HORIZONTAL_DEG = 30;
/** Closer seating reference angle (degrees). */
export const MIN_DISTANCE_ANGLE_DEG = 40;
/** Farther seating reference angle (degrees). */
export const MAX_DISTANCE_ANGLE_DEG = 20;

export const ASPECT_PRESETS: readonly {
  id: AspectPresetId;
  label: string;
  a: number;
  b: number;
}[] = [
  { id: '4-3', label: '4:3', a: 4, b: 3 },
  { id: '16-9', label: '16:9 HDTV', a: 16, b: 9 },
  { id: '16-10', label: '16:10', a: 16, b: 10 },
  { id: '21-9', label: '21:9 ultrawide', a: 21, b: 9 },
  { id: '2.35-1', label: '2.35:1 CinemaScope', a: 2.35, b: 1 },
  { id: '2.40-1', label: '2.40:1 CinemaScope', a: 2.4, b: 1 },
  { id: 'custom', label: 'Custom', a: 16, b: 9 },
];

export const RESOLUTION_PRESETS: readonly {
  id: ResolutionPresetId;
  label: string;
  widthPx: number | null;
  heightPx: number | null;
}[] = [
  { id: '720p', label: '720p (1280 × 720)', widthPx: 1280, heightPx: 720 },
  { id: '1080p', label: '1080p (1920 × 1080)', widthPx: 1920, heightPx: 1080 },
  { id: '1440p', label: '1440p (2560 × 1440)', widthPx: 2560, heightPx: 1440 },
  { id: '4k-uhd', label: '4K UHD (3840 × 2160)', widthPx: 3840, heightPx: 2160 },
  { id: '4k-dci', label: '4K DCI (4096 × 2160)', widthPx: 4096, heightPx: 2160 },
  { id: '8k-uhd', label: '8K UHD (7680 × 4320)', widthPx: 7680, heightPx: 4320 },
  { id: 'custom', label: 'Custom resolution', widthPx: null, heightPx: null },
];

export const AMBIENT_PRESETS: readonly {
  id: AmbientPreset;
  label: string;
  /** Illustrative mid-target foot-lamberts for classification only. */
  targetFl: number;
}[] = [
  { id: 'dark', label: 'Dark room', targetFl: 14 },
  { id: 'dim', label: 'Dim room', targetFl: 22 },
  { id: 'moderate', label: 'Moderate ambient light', targetFl: 35 },
  { id: 'bright', label: 'Bright room', targetFl: 55 },
];

export const MODEL_NOTE =
  'Screen sides follow the selected aspect ratio. Viewing distances use horizontal FOV (THX≈36°, SMPTE≈30°). Brightness fL = (lumens × gain) / area_ft². Throw distance = throw ratio × image width. Offset % × screen height is manufacturer-convention dependent.';

export const DISCLAIMER =
  'Educational home-theater planning estimates. Manufacturer throw maps, offset definitions, lens shift, lamp modes, and room reflectance alter real results. Recommendations are viewing-angle based, not universal requirements.';

export const GUIDANCE_NOTE =
  'Set resolution and aspect ratio, drive screen size from diagonal or a side, then expand brightness, throw, and offset sections as needed.';

export interface ProjectorInput {
  resolutionPreset: ResolutionPresetId;
  customWidthPx: string;
  customHeightPx: string;
  aspectPreset: AspectPresetId;
  customAspectA: string;
  customAspectB: string;
  screenDrive: ScreenDrive;
  diagonal: string;
  diagonalUnit: LengthUnit;
  width: string;
  height: string;
  sizeUnit: LengthUnit;
  viewingStandard: ViewingStandard;
  customViewAngleDeg: string;
  distanceUnit: DistanceUnit;
  showAltRecommendations: boolean;
  lumens: string;
  screenGain: string;
  ambient: AmbientPreset;
  desiredFl: string;
  throwDrive: ThrowDrive;
  throwRatio: string;
  throwDistance: string;
  throwDistanceUnit: LengthUnit;
  throwWidth: string;
  throwWidthUnit: LengthUnit;
  offsetPct: string;
  mountPosition: MountPosition;
  lensShiftPct: string;
}

export interface ProjectorResult {
  aspectA: number;
  aspectB: number;
  aspectLabel: string;
  widthPx: number;
  heightPx: number;
  totalPixels: number;
  diagonalIn: number;
  widthIn: number;
  heightIn: number;
  areaIn2: number;
  areaFt2: number;
  areaM2: number;
  ppiX: number;
  ppiY: number;
  minDistanceIn: number;
  maxDistanceIn: number;
  idealDistanceIn: number;
  thxDistanceIn: number;
  smpteDistanceIn: number;
  idealAngleDeg: number;
  horizontalFovAtIdealDeg: number;
  verticalFovAtIdealDeg: number;
  seatingNote: string;
  resolutionNote: string;
  lumens: number;
  screenGain: number;
  screenFl: number;
  screenCdM2: number;
  brightnessBand: BrightnessBand;
  brightnessLabel: string;
  recommendedLumens: number | null;
  throwRatio: number;
  throwDistanceIn: number;
  throwImageWidthIn: number;
  throwMinIn: number | null;
  throwMaxIn: number | null;
  throwPositionNote: string;
  offsetPct: number;
  offsetDistanceIn: number;
  lensShiftPct: number;
  lensShiftDistanceIn: number;
  mountNote: string;
  summaryText: string;
  explanation: string;
}

export interface ProjectorFieldErrors {
  form?: string;
  customWidthPx?: string;
  customHeightPx?: string;
  customAspectA?: string;
  customAspectB?: string;
  diagonal?: string;
  width?: string;
  height?: string;
  customViewAngleDeg?: string;
  lumens?: string;
  screenGain?: string;
  desiredFl?: string;
  throwRatio?: string;
  throwDistance?: string;
  throwWidth?: string;
  offsetPct?: string;
  lensShiftPct?: string;
}

export function createDefaultInput(): ProjectorInput {
  return {
    resolutionPreset: '1080p',
    customWidthPx: '1920',
    customHeightPx: '1080',
    aspectPreset: '16-9',
    customAspectA: '16',
    customAspectB: '9',
    screenDrive: 'diagonal',
    diagonal: '100',
    diagonalUnit: 'in',
    width: '87.16',
    height: '49.03',
    sizeUnit: 'in',
    viewingStandard: 'thx',
    customViewAngleDeg: '36',
    distanceUnit: 'ft',
    showAltRecommendations: false,
    lumens: '2000',
    screenGain: '1',
    ambient: 'dark',
    desiredFl: '',
    throwDrive: 'ratio',
    throwRatio: '1.5',
    throwDistance: '130.74',
    throwDistanceUnit: 'in',
    throwWidth: '87.16',
    throwWidthUnit: 'in',
    offsetPct: '10',
    mountPosition: 'ceiling',
    lensShiftPct: '0',
  };
}

export function createEmptyInput(): ProjectorInput {
  return createDefaultInput();
}

export function createBlankInput(): ProjectorInput {
  return {
    ...createDefaultInput(),
    customWidthPx: '',
    customHeightPx: '',
    customAspectA: '',
    customAspectB: '',
    diagonal: '',
    width: '',
    height: '',
    customViewAngleDeg: '',
    lumens: '',
    screenGain: '',
    desiredFl: '',
    throwRatio: '',
    throwDistance: '',
    throwWidth: '',
    offsetPct: '',
    lensShiftPct: '',
  };
}
