/**
 * Timecode to Frames Calculator — HH:MM:SS:FF → total frames (NDF default).
 */

import type {
  FrameRateSpec,
  TimecodeMode,
} from '@/tools/calculators/frames-to-timecode/types';

export type { FrameRateSpec, TimecodeMode };

/** Extended presets including 12 / 15 / 240 for this tool’s reference table. */
export const FRAME_RATE_PRESETS: readonly FrameRateSpec[] = [
  {
    id: '12',
    label: '12 fps',
    num: 12,
    den: 1,
    nominal: 12,
    dropFrameAllowed: false,
  },
  {
    id: '15',
    label: '15 fps',
    num: 15,
    den: 1,
    nominal: 15,
    dropFrameAllowed: false,
  },
  {
    id: '23.976',
    label: '23.976 fps (24000/1001)',
    num: 24000,
    den: 1001,
    nominal: 24,
    dropFrameAllowed: false,
  },
  {
    id: '24',
    label: '24 fps',
    num: 24,
    den: 1,
    nominal: 24,
    dropFrameAllowed: false,
  },
  {
    id: '25',
    label: '25 fps',
    num: 25,
    den: 1,
    nominal: 25,
    dropFrameAllowed: false,
  },
  {
    id: '29.97',
    label: '29.97 fps (30000/1001)',
    num: 30000,
    den: 1001,
    nominal: 30,
    dropFrameAllowed: true,
  },
  {
    id: '30',
    label: '30 fps',
    num: 30,
    den: 1,
    nominal: 30,
    dropFrameAllowed: false,
  },
  {
    id: '48',
    label: '48 fps',
    num: 48,
    den: 1,
    nominal: 48,
    dropFrameAllowed: false,
  },
  {
    id: '50',
    label: '50 fps',
    num: 50,
    den: 1,
    nominal: 50,
    dropFrameAllowed: false,
  },
  {
    id: '59.94',
    label: '59.94 fps (60000/1001)',
    num: 60000,
    den: 1001,
    nominal: 60,
    dropFrameAllowed: true,
  },
  {
    id: '60',
    label: '60 fps',
    num: 60,
    den: 1,
    nominal: 60,
    dropFrameAllowed: false,
  },
  {
    id: '120',
    label: '120 fps',
    num: 120,
    den: 1,
    nominal: 120,
    dropFrameAllowed: false,
  },
  {
    id: '240',
    label: '240 fps',
    num: 240,
    den: 1,
    nominal: 240,
    dropFrameAllowed: false,
  },
  {
    id: 'custom',
    label: 'Custom frame rate',
    num: 24,
    den: 1,
    nominal: 24,
    dropFrameAllowed: false,
  },
];

export const MODEL_NOTE =
  'Default: NDF F = ((H×3600)+(M×60)+S)×nominal + FF (zero-based). Fractional rates keep exact num/den for duration; labels use nominal (e.g. 23.976 → 24). DF adjusts labels for 29.97/59.94 only.';

export const DISCLAIMER =
  'Drop-frame skips timecode labels — it does not delete video frames. Confirm NDF/DF and timebase against your NLE for delivery.';

export const GUIDANCE_NOTE =
  'Pick fps, enter HH:MM:SS:FF, and read the total frame count. Use DF only when your project requires drop-frame on 29.97/59.94.';

export interface TimecodeToFramesInput {
  rateId: string;
  customFps: string;
  tcMode: TimecodeMode;
  hours: string;
  minutes: string;
  seconds: string;
  frames: string;
}

export interface TimecodeToFramesResult {
  hours: number;
  minutes: number;
  seconds: number;
  tcFrames: number;
  timecode: string;
  totalFrames: number;
  /** Same as totalFrames — zero-based elapsed frame index. */
  frameIndex: number;
  fps: number;
  fpsLabel: string;
  nominal: number;
  tcMode: TimecodeMode;
  elapsedSecondsNominal: number;
  durationSecondsExact: number;
  hoursTotal: number;
  minutesTotal: number;
  summaryText: string;
  explanation: string;
}

export interface TimecodeToFramesFieldErrors {
  form?: string;
  customFps?: string;
  hours?: string;
  minutes?: string;
  seconds?: string;
  frames?: string;
}

export function createDefaultInput(): TimecodeToFramesInput {
  return {
    rateId: '24',
    customFps: '24',
    tcMode: 'ndf',
    hours: '0',
    minutes: '0',
    seconds: '35',
    frames: '13',
  };
}

export function createEmptyInput(): TimecodeToFramesInput {
  return createDefaultInput();
}

export function createBlankInput(): TimecodeToFramesInput {
  return {
    rateId: '24',
    customFps: '',
    tcMode: 'ndf',
    hours: '',
    minutes: '',
    seconds: '',
    frames: '',
  };
}
