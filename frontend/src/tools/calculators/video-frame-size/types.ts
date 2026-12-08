/**
 * Video Frame Size Calculator — uncompressed W×H×CD frame + total size.
 */

export type ColorDepthId = '8' | '16' | '24' | '30' | '32' | '36' | '48';

export type FpsPresetId =
  | '12'
  | '15'
  | '24'
  | '25'
  | '30'
  | '50'
  | '60'
  | '90'
  | '120'
  | '240'
  | 'custom';

export type FrameSizeUnit = 'KB' | 'KiB' | 'MB' | 'MiB';
export type TotalSizeUnit = 'MB' | 'MiB' | 'GB' | 'GiB';

export const COLOR_DEPTH_OPTIONS: readonly {
  id: ColorDepthId;
  label: string;
  bits: number;
}[] = [
  { id: '8', label: '8 bit', bits: 8 },
  { id: '16', label: '16 bit', bits: 16 },
  { id: '24', label: '24 bit', bits: 24 },
  { id: '30', label: '30 bit', bits: 30 },
  { id: '32', label: '32 bit', bits: 32 },
  { id: '36', label: '36 bit', bits: 36 },
  { id: '48', label: '48 bit', bits: 48 },
];

export const FPS_PRESETS: readonly {
  id: FpsPresetId;
  label: string;
  value: number | null;
}[] = [
  { id: '12', label: '12 fps', value: 12 },
  { id: '15', label: '15 fps', value: 15 },
  { id: '24', label: '24 fps', value: 24 },
  { id: '25', label: '25 fps', value: 25 },
  { id: '30', label: '30 fps', value: 30 },
  { id: '50', label: '50 fps', value: 50 },
  { id: '60', label: '60 fps', value: 60 },
  { id: '90', label: '90 fps', value: 90 },
  { id: '120', label: '120 fps', value: 120 },
  { id: '240', label: '240 fps', value: 240 },
  { id: 'custom', label: 'Custom FPS', value: null },
];

export const BYTES_PER_KB = 1_000;
export const BYTES_PER_MB = 1_000_000;
export const BYTES_PER_GB = 1_000_000_000;
export const BYTES_PER_KIB = 1024;
export const BYTES_PER_MIB = 1024 ** 2;
export const BYTES_PER_GIB = 1024 ** 3;

export const MODEL_NOTE =
  'Uncompressed: FrameBytes = W×H×CD/8. VideoBytes = FrameBytes×FPS×Duration. FPS changes total size only — not one-frame size. MB≠MiB.';

export const DISCLAIMER =
  'Uncompressed pixel-data estimate only. Real video files use compression (H.264/HEVC/AV1, etc.) and are usually much smaller.';

export const GUIDANCE_NOTE =
  'Set resolution, duration, color depth, and FPS. One frame size ignores FPS; total size multiplies by FPS × duration.';

export interface VideoFrameSizeInput {
  width: string;
  height: string;
  hours: string;
  minutes: string;
  seconds: string;
  colorDepth: ColorDepthId;
  fpsPreset: FpsPresetId;
  customFps: string;
  frameSizeUnit: FrameSizeUnit;
  totalSizeUnit: TotalSizeUnit;
}

export interface VideoFrameSizeResult {
  width: number;
  height: number;
  colorDepth: number;
  fps: number;
  durationSeconds: number;
  pixelCount: number;
  frameBits: number;
  frameBytes: number;
  totalFrames: number;
  totalBytes: number;
  frameDisplay: string;
  totalDisplay: string;
  summaryText: string;
  explanation: string;
}

export interface VideoFrameSizeFieldErrors {
  form?: string;
  width?: string;
  height?: string;
  hours?: string;
  minutes?: string;
  seconds?: string;
  customFps?: string;
}

export function createDefaultInput(): VideoFrameSizeInput {
  return {
    width: '1920',
    height: '1080',
    hours: '0',
    minutes: '1',
    seconds: '0',
    colorDepth: '24',
    fpsPreset: '24',
    customFps: '24',
    frameSizeUnit: 'MB',
    totalSizeUnit: 'GB',
  };
}

export function createEmptyInput(): VideoFrameSizeInput {
  return createDefaultInput();
}

export function createBlankInput(): VideoFrameSizeInput {
  return {
    width: '',
    height: '',
    hours: '',
    minutes: '',
    seconds: '',
    colorDepth: '24',
    fpsPreset: '24',
    customFps: '',
    frameSizeUnit: 'MB',
    totalSizeUnit: 'GB',
  };
}
