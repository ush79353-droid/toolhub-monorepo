/**
 * Timecode → Frames — pure engine; reuses NDF/DF converters from frames-to-timecode.
 */

import {
  dfToFrames,
  durationSeconds,
  formatTimecode,
  fpsValue,
  ndfToFrames,
} from '@/tools/calculators/frames-to-timecode/calculation';
import {
  DISCLAIMER,
  FRAME_RATE_PRESETS,
  MODEL_NOTE,
  type FrameRateSpec,
  type TimecodeMode,
  type TimecodeToFramesResult,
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

/** T = H×3600 + M×60 + S (whole seconds component of the timecode). */
export function timecodeToSeconds(
  hours: number,
  minutes: number,
  seconds: number,
): number {
  if (
    !(hours >= 0) ||
    !(minutes >= 0) ||
    !(seconds >= 0) ||
    !Number.isInteger(hours) ||
    !Number.isInteger(minutes) ||
    !Number.isInteger(seconds)
  ) {
    return NaN;
  }
  if (minutes >= 60 || seconds >= 60) return NaN;
  return hours * 3600 + minutes * 60 + seconds;
}

/**
 * Simple NDF: F = T×FPS + FF with integer FPS (= nominal).
 * Prefer ndfToFrames for validation of FF &lt; nominal.
 */
export function timecodeToFramesSimple(
  hours: number,
  minutes: number,
  seconds: number,
  frames: number,
  fps: number,
): number {
  if (!(fps > 0) || !Number.isInteger(fps)) return NaN;
  return ndfToFrames(hours, minutes, seconds, frames, fps);
}

export function timecodeToTotalFrames(
  hours: number,
  minutes: number,
  seconds: number,
  frames: number,
  spec: FrameRateSpec,
  tcMode: TimecodeMode,
): number {
  const mode: TimecodeMode =
    tcMode === 'df' && spec.dropFrameAllowed ? 'df' : 'ndf';
  if (mode === 'df') {
    if (spec.nominal !== 30 && spec.nominal !== 60) return NaN;
    return dfToFrames(
      hours,
      minutes,
      seconds,
      frames,
      spec.nominal as 30 | 60,
    );
  }
  return ndfToFrames(hours, minutes, seconds, frames, spec.nominal);
}

export function buildTimecodeToFramesResult(params: {
  hours: number;
  minutes: number;
  seconds: number;
  tcFrames: number;
  spec: FrameRateSpec;
  tcMode: TimecodeMode;
}): TimecodeToFramesResult | null {
  const { hours, minutes, seconds, tcFrames, spec } = params;
  const mode: TimecodeMode =
    params.tcMode === 'df' && spec.dropFrameAllowed ? 'df' : 'ndf';

  const totalFrames = timecodeToTotalFrames(
    hours,
    minutes,
    seconds,
    tcFrames,
    spec,
    mode,
  );
  if (!Number.isFinite(totalFrames) || totalFrames < 0) return null;
  if (!Number.isInteger(totalFrames)) return null;

  const fps = fpsValue(spec);
  const timecode = formatTimecode(hours, minutes, seconds, tcFrames);
  const elapsedSecondsNominal = timecodeToSeconds(hours, minutes, seconds);
  const durationExact = durationSeconds(totalFrames, fps);

  const explanation = `${timecode} @ ${spec.label} (${mode.toUpperCase()}) → ${totalFrames} frames (zero-based index ${totalFrames}). Exact duration ≈ ${Number(durationExact.toPrecision(10))} s.`;

  return {
    hours,
    minutes,
    seconds,
    tcFrames,
    timecode,
    totalFrames,
    frameIndex: totalFrames,
    fps,
    fpsLabel: spec.label,
    nominal: spec.nominal,
    tcMode: mode,
    elapsedSecondsNominal,
    durationSecondsExact: durationExact,
    hoursTotal: clean(durationExact / 3600),
    minutesTotal: clean(durationExact / 60),
    summaryText: `${timecode} → ${totalFrames} frames @ ${spec.label}`,
    explanation,
  };
}

export function formatResultSummary(
  result: TimecodeToFramesResult,
  pageUrl: string,
): string {
  return `${result.explanation}\n${pageUrl}\n${MODEL_NOTE}\n${DISCLAIMER}`;
}

export {
  DISCLAIMER,
  MODEL_NOTE,
  dfToFrames,
  durationSeconds,
  formatTimecode,
  fpsValue,
  ndfToFrames,
};
