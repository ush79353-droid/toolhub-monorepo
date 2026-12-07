/**
 * Frames ↔ Timecode Calculator — NDF / DF with rational fps.
 */

export type CalcMode = 'frames-to-tc' | 'tc-to-frames';

export type TimecodeMode = 'ndf' | 'df';

/** Rational fps: value = num/den (exact). */
export interface FrameRateSpec {
  id: string;
  label: string;
  /** Exact frames per second (num/den). */
  num: number;
  den: number;
  /** Nominal integer for HH:MM:SS:FF counting (24/25/30/48/50/60…). */
  nominal: number;
  /** Drop-frame allowed (29.97 / 59.94 family). */
  dropFrameAllowed: boolean;
}

export const FRAME_RATE_PRESETS: readonly FrameRateSpec[] = [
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
    id: 'custom',
    label: 'Custom fps',
    num: 24,
    den: 1,
    nominal: 24,
    dropFrameAllowed: false,
  },
];

export const MODE_OPTIONS: readonly { id: CalcMode; label: string }[] = [
  { id: 'frames-to-tc', label: 'Frames → Timecode' },
  { id: 'tc-to-frames', label: 'Timecode → Frames' },
];

export const TC_MODE_OPTIONS: readonly {
  id: TimecodeMode;
  label: string;
}[] = [
  { id: 'ndf', label: 'Non-drop-frame (NDF)' },
  { id: 'df', label: 'Drop-frame (DF)' },
];

export const MODEL_NOTE =
  'Duration t = N / F with exact rational F (e.g. 30000/1001). NDF labels use nominal integer rate. DF (29.97/59.94) skips timecode labels only — not video frames.';

export const DISCLAIMER =
  'Timecode conventions vary by tool and project. Verify DF/NDF and timebase against your NLE or camera documentation for delivery.';

export const GUIDANCE_NOTE =
  'Enter a whole frame count (or a timecode), pick fps, and choose NDF or DF when the rate supports drop-frame. Results update live.';

export interface FramesToTimecodeInput {
  mode: CalcMode;
  frames: string;
  rateId: string;
  customFps: string;
  tcMode: TimecodeMode;
  hours: string;
  minutes: string;
  seconds: string;
  tcFrames: string;
}

export interface FramesToTimecodeResult {
  frames: number;
  fps: number;
  fpsLabel: string;
  nominal: number;
  tcMode: TimecodeMode;
  durationSeconds: number;
  hoursTotal: number;
  minutesTotal: number;
  secondsTotal: number;
  milliseconds: number;
  tcHours: number;
  tcMinutes: number;
  tcSeconds: number;
  tcFrames: number;
  excessFrames: number;
  timecode: string;
  summaryText: string;
  explanation: string;
}

export interface FramesToTimecodeFieldErrors {
  form?: string;
  frames?: string;
  customFps?: string;
  hours?: string;
  minutes?: string;
  seconds?: string;
  tcFrames?: string;
  tcMode?: string;
}

export function createDefaultInput(): FramesToTimecodeInput {
  return {
    mode: 'frames-to-tc',
    frames: '1000',
    rateId: '24',
    customFps: '24',
    tcMode: 'ndf',
    hours: '0',
    minutes: '0',
    seconds: '41',
    tcFrames: '16',
  };
}

export function createEmptyInput(): FramesToTimecodeInput {
  return createDefaultInput();
}

export function createBlankInput(): FramesToTimecodeInput {
  return {
    mode: 'frames-to-tc',
    frames: '',
    rateId: '24',
    customFps: '',
    tcMode: 'ndf',
    hours: '',
    minutes: '',
    seconds: '',
    tcFrames: '',
  };
}
