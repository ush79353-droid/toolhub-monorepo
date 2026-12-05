/**
 * Pure time-adder engine — seconds-based duration sum (no 24h wrap).
 */

import type { TimeAdderResult } from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export interface NormalizedTimeEntry {
  hours: number;
  minutes: number;
  seconds: number;
}

export function convertTimeToSeconds(
  hours: number,
  minutes: number,
  seconds: number
): number {
  if (
    !Number.isFinite(hours) ||
    !Number.isFinite(minutes) ||
    !Number.isFinite(seconds)
  ) {
    return NaN;
  }
  if (hours < 0 || minutes < 0 || seconds < 0) return NaN;
  return hours * 3600 + minutes * 60 + seconds;
}

export function convertSecondsToTime(totalSeconds: number): {
  hours: number;
  minutes: number;
  seconds: number;
} {
  const t = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(t / 3600);
  const minutes = Math.floor((t % 3600) / 60);
  const seconds = t % 60;
  return { hours, minutes, seconds };
}

export function normalizeTimeEntry(entry: NormalizedTimeEntry): number {
  return convertTimeToSeconds(entry.hours, entry.minutes, entry.seconds);
}

export function addTimes(
  entries: readonly NormalizedTimeEntry[]
): number {
  let total = 0;
  for (const e of entries) {
    const sec = normalizeTimeEntry(e);
    if (!Number.isFinite(sec)) return NaN;
    total += sec;
  }
  return total;
}

export function formatTotalTime(totalSeconds: number): string {
  const { hours, minutes, seconds } = convertSecondsToTime(totalSeconds);
  return `${hours.toLocaleString('en-US')} hrs | ${minutes} min | ${seconds} sec`;
}

export function formatTotalTimeWords(totalSeconds: number): string {
  const { hours, minutes, seconds } = convertSecondsToTime(totalSeconds);
  return [
    `${hours} hour${hours === 1 ? '' : 's'}`,
    `${minutes} minute${minutes === 1 ? '' : 's'}`,
    `${seconds} second${seconds === 1 ? '' : 's'}`,
  ].join(', ');
}

export function formatEntryLabel(entry: NormalizedTimeEntry): string {
  const bits: string[] = [];
  if (entry.hours > 0) {
    bits.push(`${entry.hours} hour${entry.hours === 1 ? '' : 's'}`);
  }
  if (entry.minutes > 0) {
    bits.push(`${entry.minutes} minute${entry.minutes === 1 ? '' : 's'}`);
  }
  if (entry.seconds > 0 || bits.length === 0) {
    bits.push(`${entry.seconds} second${entry.seconds === 1 ? '' : 's'}`);
  }
  return bits.join(', ');
}

export function calculateTotalTime(
  entries: readonly NormalizedTimeEntry[]
): TimeAdderResult {
  const totalSeconds = addTimes(entries);
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) {
    throw new Error('Unable to calculate the total time.');
  }
  const parts = convertSecondsToTime(totalSeconds);
  return {
    totalSeconds,
    hours: parts.hours,
    minutes: parts.minutes,
    seconds: parts.seconds,
    formattedResult: formatTotalTime(totalSeconds),
    formattedCompact: formatTotalTimeWords(totalSeconds),
    entryLabels: entries.map(formatEntryLabel),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

/** Alias matching brief naming. */
export function addTimesResult(
  entries: readonly NormalizedTimeEntry[]
): TimeAdderResult {
  return calculateTotalTime(entries);
}

export function getTimeAdditionSummary(
  result: TimeAdderResult,
  pageUrl: string
): string {
  return [
    'Time Adder Calculator — Omega Calculators',
    '',
    ...result.entryLabels.map((label, i) => `Time ${i + 1}: ${label}.`),
    '',
    `Total: ${result.formattedCompact}.`,
    `${result.formattedResult}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}

export function formatResultSummary(
  result: TimeAdderResult,
  pageUrl: string
): string {
  return getTimeAdditionSummary(result, pageUrl);
}
