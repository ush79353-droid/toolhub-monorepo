/**
 * Frames ↔ Timecode — pure engine (NDF / DF, rational fps).
 */

import {
  DISCLAIMER,
  FRAME_RATE_PRESETS,
  MODEL_NOTE,
  type FrameRateSpec,
  type FramesToTimecodeResult,
  type TimecodeMode,
} from './types';

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(15));
}

export function resolveFrameRate(
  rateId: string,
  customFps: number | null,
): FrameRateSpec | null {
  const preset = FRAME_RATE_PRESETS.find((p) => p.id === rateId);
  if (!preset) return null;
  if (rateId !== 'custom') return preset;
  if (customFps == null || !(customFps > 0)) return null;
  const nominal = Math.max(1, Math.round(customFps));
  return {
    id: 'custom',
    label: `${customFps} fps (custom)`,
    num: customFps,
    den: 1,
    nominal,
    dropFrameAllowed: false,
  };
}

export function fpsValue(spec: FrameRateSpec): number {
  return clean(spec.num / spec.den);
}

export function pad2(n: number): string {
  return String(Math.trunc(n)).padStart(2, '0');
}

export function formatTimecode(
  h: number,
  m: number,
  s: number,
  f: number,
): string {
  return `${pad2(h)}:${pad2(m)}:${pad2(s)}:${pad2(f)}`;
}

/** Elapsed duration in seconds from frame count and exact fps. */
export function durationSeconds(frames: number, fps: number): number {
  if (!(frames >= 0) || !(fps > 0)) return NaN;
  return clean(frames / fps);
}

/** Non-drop-frame: count with integer nominal rate. */
export function framesToNdfComponents(
  frames: number,
  nominal: number,
): { hours: number; minutes: number; seconds: number; frames: number } {
  if (!(frames >= 0) || !Number.isInteger(frames) || !(nominal > 0)) {
    return { hours: NaN, minutes: NaN, seconds: NaN, frames: NaN };
  }
  const ff = frames % nominal;
  const totalSeconds = Math.floor(frames / nominal);
  const ss = totalSeconds % 60;
  const totalMinutes = Math.floor(totalSeconds / 60);
  const mm = totalMinutes % 60;
  const hh = Math.floor(totalMinutes / 60);
  return { hours: hh, minutes: mm, seconds: ss, frames: ff };
}

/**
 * Drop-frame conversion for nominal 30 (29.97) or 60 (59.94).
 * Skips labels 00..drop-1 at the start of every minute except every 10th.
 */
export function framesToDfComponents(
  frameNumber: number,
  nominal: 30 | 60,
): { hours: number; minutes: number; seconds: number; frames: number } {
  if (!(frameNumber >= 0) || !Number.isInteger(frameNumber)) {
    return { hours: NaN, minutes: NaN, seconds: NaN, frames: NaN };
  }
  const dropFrames = nominal === 30 ? 2 : 4;
  const framesPerMinute = nominal * 60; // 1800 / 3600
  const framesPer10Minutes = framesPerMinute * 10; // 18000 / 36000
  const framesPer10MinActual = framesPer10Minutes - 9 * dropFrames; // 17982 / 35964
  const framesPerHourActual = framesPer10MinActual * 6; // 107892 / 215784

  let n = frameNumber;
  const hours = Math.floor(n / framesPerHourActual);
  n %= framesPerHourActual;

  const tenBlocks = Math.floor(n / framesPer10MinActual);
  n %= framesPer10MinActual;

  let minutesInTen: number;
  let rem: number;

  if (n < framesPerMinute) {
    // First minute of each 10-minute block — no drop (1800 / 3600 frames).
    minutesInTen = 0;
    rem = n;
  } else {
    const rest = n - framesPerMinute;
    const droppedMinuteUnits = Math.floor(
      rest / (framesPerMinute - dropFrames),
    );
    rem = (rest % (framesPerMinute - dropFrames)) + dropFrames;
    minutesInTen = droppedMinuteUnits + 1;
  }

  let minutes = tenBlocks * 10 + minutesInTen;
  const extraHours = Math.floor(minutes / 60);
  minutes %= 60;
  const seconds = Math.floor(rem / nominal);
  const frames = rem % nominal;

  return {
    hours: hours + extraHours,
    minutes,
    seconds,
    frames,
  };
}

export function framesToTimecodeComponents(
  frames: number,
  nominal: number,
  mode: TimecodeMode,
  dropFrameAllowed: boolean,
): { hours: number; minutes: number; seconds: number; frames: number } {
  if (mode === 'df') {
    if (!dropFrameAllowed || (nominal !== 30 && nominal !== 60)) {
      return { hours: NaN, minutes: NaN, seconds: NaN, frames: NaN };
    }
    return framesToDfComponents(frames, nominal as 30 | 60);
  }
  return framesToNdfComponents(frames, nominal);
}

/** Reverse: NDF components → frame count. */
export function ndfToFrames(
  hours: number,
  minutes: number,
  seconds: number,
  frames: number,
  nominal: number,
): number {
  if (
    !(hours >= 0) ||
    !(minutes >= 0) ||
    !(seconds >= 0) ||
    !(frames >= 0) ||
    !(nominal > 0) ||
    !Number.isInteger(hours) ||
    !Number.isInteger(minutes) ||
    !Number.isInteger(seconds) ||
    !Number.isInteger(frames)
  ) {
    return NaN;
  }
  if (minutes >= 60 || seconds >= 60 || frames >= nominal) return NaN;
  return (
    ((hours * 60 + minutes) * 60 + seconds) * nominal + frames
  );
}

/**
 * Reverse DF → frame count.
 * Rejects invalid skipped labels (ff < drop at non-tenth minutes).
 */
export function dfToFrames(
  hours: number,
  minutes: number,
  seconds: number,
  frames: number,
  nominal: 30 | 60,
): number {
  if (
    !(hours >= 0) ||
    !(minutes >= 0) ||
    !(seconds >= 0) ||
    !(frames >= 0) ||
    !Number.isInteger(hours) ||
    !Number.isInteger(minutes) ||
    !Number.isInteger(seconds) ||
    !Number.isInteger(frames)
  ) {
    return NaN;
  }
  if (minutes >= 60 || seconds >= 60 || frames >= nominal) return NaN;

  const dropFrames = nominal === 30 ? 2 : 4;
  const totalMinutes = hours * 60 + minutes;
  // Invalid DF labels: minutes not divisible by 10, seconds==0, frames < drop
  if (totalMinutes % 10 !== 0 && seconds === 0 && frames < dropFrames) {
    return NaN;
  }

  const dropFramesTotal =
    dropFrames * (totalMinutes - Math.floor(totalMinutes / 10));
  const raw =
    ((hours * 60 + minutes) * 60 + seconds) * nominal + frames;
  return raw - dropFramesTotal;
}

export function buildFramesToTimecodeResult(params: {
  frames: number;
  spec: FrameRateSpec;
  tcMode: TimecodeMode;
}): FramesToTimecodeResult {
  const { frames, spec, tcMode } = params;
  const fps = fpsValue(spec);
  const mode: TimecodeMode =
    tcMode === 'df' && spec.dropFrameAllowed ? 'df' : 'ndf';

  const duration = durationSeconds(frames, fps);
  const hoursTotal = clean(duration / 3600);
  const minutesTotal = clean(duration / 60);
  const secondsTotal = duration;
  const milliseconds = clean((duration % 1) * 1000);

  const tc = framesToTimecodeComponents(
    frames,
    spec.nominal,
    mode,
    spec.dropFrameAllowed,
  );

  const timecode = formatTimecode(
    tc.hours,
    tc.minutes,
    tc.seconds,
    tc.frames,
  );

  const explanation = `${frames.toLocaleString()} frames @ ${spec.label} (${mode.toUpperCase()}) → ${timecode} · duration ${Number(duration.toPrecision(8))} s.`;

  return {
    frames,
    fps,
    fpsLabel: spec.label,
    nominal: spec.nominal,
    tcMode: mode,
    durationSeconds: duration,
    hoursTotal,
    minutesTotal,
    secondsTotal,
    milliseconds,
    tcHours: tc.hours,
    tcMinutes: tc.minutes,
    tcSeconds: tc.seconds,
    tcFrames: tc.frames,
    excessFrames: tc.frames,
    timecode,
    summaryText: explanation,
    explanation,
  };
}

export function formatResultSummary(
  result: FramesToTimecodeResult,
  pageUrl: string,
): string {
  return `${result.explanation}\n${pageUrl}\n${MODEL_NOTE}\n${DISCLAIMER}`;
}

export { DISCLAIMER, MODEL_NOTE };
