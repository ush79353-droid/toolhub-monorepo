/**
 * Playback Speed Calculator — media duration at speed S.
 * New = Original / S (seconds); Saved = Original − New.
 */

export const MODEL_NOTE =
  'New duration = original duration ÷ playback speed (computed in seconds). Time difference = original − new. Speeds above 1× show time saved; below 1× show additional time. Displayed HMS values round to the nearest second.';

export const DISCLAIMER =
  'Educational estimate only—assumes continuous playback and does not model pauses, buffering, or device quirks.';

/** Common playback multipliers (default 1×). */
export const SPEED_PRESETS = [
  0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.25, 2.5, 3, 4,
] as const;

export type TimeDeltaKind = 'saved' | 'none' | 'extra';

export interface PlaybackSpeedInput {
  hours: string;
  minutes: string;
  seconds: string;
  playbackSpeed: string;
}

export interface PlaybackSpeedResult {
  originalSeconds: number;
  newSeconds: number;
  deltaSeconds: number;
  playbackSpeed: number;
  formattedOriginal: string;
  formattedNew: string;
  formattedDelta: string;
  deltaKind: TimeDeltaKind;
  deltaLabel: string;
  primaryLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type PlaybackSpeedFieldErrors = {
  form?: string;
  hours?: string;
  minutes?: string;
  seconds?: string;
  playbackSpeed?: string;
  duration?: string;
};

export function createEmptyInput(): PlaybackSpeedInput {
  return {
    hours: '',
    minutes: '',
    seconds: '',
    playbackSpeed: '1',
  };
}

export function createBlankInput(): PlaybackSpeedInput {
  return createEmptyInput();
}
