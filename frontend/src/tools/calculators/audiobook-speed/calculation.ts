import type { AudiobookSpeedResult } from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export function calculateListeningTime(
  length: number,
  speed: number
): number {
  if (!Number.isFinite(length) || !Number.isFinite(speed)) {
    throw new Error('Non-finite');
  }
  if (length <= 0) throw new Error('Length must be > 0');
  if (speed <= 0) throw new Error('Speed must be > 0');
  return length / speed;
}

export function calculateTimeSaved(length: number, speed: number): number {
  return length - calculateListeningTime(length, speed);
}

export function calculateTimeSavedPercentage(speed: number): number {
  if (!Number.isFinite(speed) || speed <= 0) {
    throw new Error('Speed must be > 0');
  }
  return (1 - 1 / speed) * 100;
}

/** Round absolute decimal hours to nearest whole minute, then split H/M. */
export function formatDuration(decimalHours: number): string {
  if (!Number.isFinite(decimalHours)) return '—';
  const sign = decimalHours < 0 ? '−' : '';
  const abs = Math.abs(decimalHours);
  const totalMinutes = Math.round(abs * 60);
  let hours = Math.floor(totalMinutes / 60);
  let minutes = totalMinutes % 60;

  // Guard float edge: 59.999… rounds already; keep minutes 0–59
  if (minutes === 60) {
    hours += 1;
    minutes = 0;
  }

  if (hours === 0 && minutes === 0) return `${sign}0 minutes`;
  if (hours === 0) {
    return `${sign}${minutes} minute${minutes === 1 ? '' : 's'}`;
  }
  if (minutes === 0) {
    return `${sign}${hours} hour${hours === 1 ? '' : 's'}`;
  }
  return `${sign}${hours} hour${hours === 1 ? '' : 's'} ${minutes} minute${
    minutes === 1 ? '' : 's'
  }`;
}

export function validateAudiobookInput(input: {
  audiobookLength: number;
  playbackSpeed: number;
}): boolean {
  try {
    calculateListeningTime(input.audiobookLength, input.playbackSpeed);
    return true;
  } catch {
    return false;
  }
}

export function calculateAudiobookSpeed(input: {
  audiobookLength: number;
  playbackSpeed: number;
}): AudiobookSpeedResult {
  const { audiobookLength: L, playbackSpeed: S } = input;
  const listening = calculateListeningTime(L, S);
  const saved = calculateTimeSaved(L, S);
  const pct = calculateTimeSavedPercentage(S);
  const isExtraTime = saved < 0;

  const formattedListeningDuration = formatDuration(listening);
  const formattedTimeSaved = formatDuration(saved);
  const formattedOriginalDuration = formatDuration(L);
  const formattedPercentage = `${pct < 0 ? '−' : ''}${Math.abs(pct).toFixed(2)}%`;

  return {
    originalDurationHours: L,
    listeningDurationHours: listening,
    timeSavedHours: saved,
    timeSavedPercentage: pct,
    formattedOriginalDuration,
    formattedListeningDuration,
    formattedTimeSaved,
    formattedPercentage,
    primaryLabel: formattedListeningDuration,
    isExtraTime,
    secondaryLines: [
      `Original length: ${formattedOriginalDuration}`,
      `Playback speed: ${S}×`,
      `Total listening time: ${formattedListeningDuration}`,
      isExtraTime
        ? `Extra listening time: ${formatDuration(Math.abs(saved))} (${formattedPercentage})`
        : `Listening time saved: ${formattedTimeSaved} (${formattedPercentage})`,
    ],
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  lengthRaw: string,
  speedRaw: string,
  result: AudiobookSpeedResult,
  pageUrl: string
): string {
  return [
    'Audiobook Speed Calculator — Omega Calculators',
    '',
    `Audiobook length: ${lengthRaw} h`,
    `Playback speed: ${speedRaw}×`,
    ...result.secondaryLines,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}

/** Required speed to finish L hours in T available hours. */
export function requiredPlaybackSpeed(
  length: number,
  availableHours: number
): number {
  if (!Number.isFinite(length) || !Number.isFinite(availableHours)) {
    throw new Error('Non-finite');
  }
  if (length <= 0 || availableHours <= 0) throw new Error('Must be > 0');
  return length / availableHours;
}
