/**
 * Playback speed engine — pure math in seconds (no React/Mongo/HTTP).
 *
 * Rounding: new duration = Math.round(originalSeconds / speed).
 * Delta = originalSeconds − newSeconds (same integer basis as the display).
 */

import type {
  PlaybackSpeedResult,
  TimeDeltaKind,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export function durationToSeconds(
  hours: number,
  minutes: number,
  seconds: number
): number {
  if (
    !Number.isFinite(hours) ||
    !Number.isFinite(minutes) ||
    !Number.isFinite(seconds)
  ) {
    throw new Error('Non-finite duration');
  }
  if (hours < 0 || minutes < 0 || seconds < 0) {
    throw new Error('Duration parts must be nonnegative');
  }
  return hours * 3600 + minutes * 60 + seconds;
}

export function secondsToParts(totalSeconds: number): {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
} {
  const t = Math.max(0, Math.round(totalSeconds));
  const days = Math.floor(t / 86400);
  const rem = t % 86400;
  const hours = Math.floor(rem / 3600);
  const minutes = Math.floor((rem % 3600) / 60);
  const seconds = rem % 60;
  return { days, hours, minutes, seconds };
}

function plural(n: number, unit: string): string {
  return `${n} ${unit}${n === 1 ? '' : 's'}`;
}

/** Human-readable duration; omits zero leading parts; supports days. */
export function formatDuration(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds)) return '—';
  const sign = totalSeconds < 0 ? '−' : '';
  const { days, hours, minutes, seconds } = secondsToParts(
    Math.abs(totalSeconds)
  );
  const parts: string[] = [];
  if (days > 0) parts.push(plural(days, 'day'));
  if (hours > 0) parts.push(plural(hours, 'hour'));
  if (minutes > 0) parts.push(plural(minutes, 'minute'));
  if (seconds > 0 || parts.length === 0) parts.push(plural(seconds, 'second'));
  return sign + parts.join(', ');
}

export function calculateNewDurationSeconds(
  originalSeconds: number,
  speed: number
): number {
  if (!Number.isFinite(originalSeconds) || !Number.isFinite(speed)) {
    throw new Error('Non-finite');
  }
  if (originalSeconds <= 0) throw new Error('Duration must be > 0');
  if (speed <= 0) throw new Error('Speed must be > 0');
  return originalSeconds / speed;
}

export function calculateDeltaSeconds(
  originalSeconds: number,
  newSeconds: number
): number {
  return originalSeconds - newSeconds;
}

export function deltaKindFrom(deltaSeconds: number): TimeDeltaKind {
  if (deltaSeconds > 0) return 'saved';
  if (deltaSeconds < 0) return 'extra';
  return 'none';
}

export function calculatePlaybackSpeed(input: {
  hours: number;
  minutes: number;
  seconds: number;
  playbackSpeed: number;
}): PlaybackSpeedResult {
  const originalSeconds = durationToSeconds(
    input.hours,
    input.minutes,
    input.seconds
  );
  if (originalSeconds <= 0) {
    throw new Error('Duration must be greater than zero');
  }
  const exactNew = calculateNewDurationSeconds(
    originalSeconds,
    input.playbackSpeed
  );
  const newSeconds = Math.round(exactNew);
  const deltaSeconds = calculateDeltaSeconds(originalSeconds, newSeconds);
  const deltaKind = deltaKindFrom(deltaSeconds);
  const absDelta = Math.abs(deltaSeconds);

  const deltaLabel =
    deltaKind === 'saved'
      ? 'Time saved'
      : deltaKind === 'extra'
        ? 'Additional time'
        : 'No time saved';

  return {
    originalSeconds,
    newSeconds,
    deltaSeconds,
    playbackSpeed: input.playbackSpeed,
    formattedOriginal: formatDuration(originalSeconds),
    formattedNew: formatDuration(newSeconds),
    formattedDelta: formatDuration(absDelta),
    deltaKind,
    deltaLabel,
    primaryLabel: formatDuration(newSeconds),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

/** Comparison-table helper: original minutes → formatted duration at speed. */
export function durationAtSpeedMinutes(
  originalMinutes: number,
  speed: number
): string {
  const originalSeconds = originalMinutes * 60;
  const newSeconds = Math.round(originalSeconds / speed);
  return formatDuration(newSeconds);
}

export function formatResultSummary(
  result: PlaybackSpeedResult,
  pageUrl: string
): string {
  return [
    'Playback Speed Calculator — Omega Calculators',
    '',
    `Original duration: ${result.formattedOriginal}`,
    `Playback speed: ${result.playbackSpeed}×`,
    `New duration: ${result.formattedNew}`,
    `${result.deltaLabel}: ${result.formattedDelta}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
