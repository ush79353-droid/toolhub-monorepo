/**
 * Time Lapse Calculator — clip/recording/FPS/size → photos, interval, memory.
 */

export type TimeUnit = 's' | 'min' | 'h' | 'd';
export type ClipTimeUnit = 's' | 'min' | 'h';
export type IntervalTimeUnit = 's' | 'min' | 'h';
export type StorageUnit = 'KB' | 'MB' | 'GB';

export type FpsPresetId =
  | '12'
  | '15'
  | '24'
  | '25'
  | '30'
  | '48'
  | '50'
  | '60'
  | 'custom';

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
  { id: '48', label: '48 fps', value: 48 },
  { id: '50', label: '50 fps', value: 50 },
  { id: '60', label: '60 fps', value: 60 },
  { id: 'custom', label: 'Custom FPS', value: null },
];

/** Binary storage: 1 MB = 1024 KB, 1 GB = 1024 MB (as in the worked example). */
export const BYTES_PER_KB = 1024;
export const BYTES_PER_MB = 1024 ** 2;
export const BYTES_PER_GB = 1024 ** 3;

export const MODEL_NOTE =
  'Photos P = ⌈clip_s × FPS⌉. Interval I = recording_s / P (photos span the full recording window). Memory = P × image size (binary KB/MB/GB).';

export const DISCLAIMER =
  'Estimates for planning only. Actual file sizes vary by format/compression; battery, light changes, and intervalometers can alter real capture counts.';

export const GUIDANCE_NOTE =
  'Set clip length, recording time, FPS, and image size. Capture interval, photo count, and memory update automatically.';

export interface TimeLapseInput {
  clipLength: string;
  clipUnit: ClipTimeUnit;
  recordingTime: string;
  recordingUnit: TimeUnit;
  fpsPreset: FpsPresetId;
  customFps: string;
  imageSize: string;
  imageUnit: StorageUnit;
}

export interface TimeLapseResult {
  clipSeconds: number;
  recordingSeconds: number;
  fps: number;
  imageBytes: number;
  photoCount: number;
  captureIntervalSeconds: number;
  memoryBytes: number;
  memoryMb: number;
  memoryGb: number;
  summaryText: string;
  explanation: string;
}

export interface TimeLapseFieldErrors {
  form?: string;
  clipLength?: string;
  recordingTime?: string;
  customFps?: string;
  imageSize?: string;
}

export function createDefaultInput(): TimeLapseInput {
  return {
    clipLength: '30',
    clipUnit: 's',
    recordingTime: '30',
    recordingUnit: 'min',
    fpsPreset: '24',
    customFps: '24',
    imageSize: '5',
    imageUnit: 'MB',
  };
}

export function createEmptyInput(): TimeLapseInput {
  return createDefaultInput();
}

export function createBlankInput(): TimeLapseInput {
  return {
    clipLength: '',
    clipUnit: 's',
    recordingTime: '',
    recordingUnit: 'min',
    fpsPreset: '24',
    customFps: '',
    imageSize: '',
    imageUnit: 'MB',
  };
}
