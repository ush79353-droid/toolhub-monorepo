import type { ThirtyMinResult, TimeUnit } from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

const SEC: Record<TimeUnit, number> = {
  seconds: 1,
  minutes: 60,
  hours: 3600,
  days: 86_400,
};

export function convertToSeconds(value: number, unit: TimeUnit): number {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('Invalid duration');
  }
  if (!(unit in SEC)) throw new Error('Unsupported unit');
  return Math.round(value * SEC[unit]);
}

export function convertSecondsToMinutes(seconds: number): number {
  return seconds / 60;
}

export function convertSecondsToHours(seconds: number): number {
  return seconds / 3600;
}

export function addTimeEntries(
  entries: readonly { value: number; unit: TimeUnit }[]
): number {
  let total = 0;
  for (const e of entries) {
    total += convertToSeconds(e.value, e.unit);
  }
  return total;
}

export function formatTotalTime(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) {
    throw new Error('Invalid total');
  }
  const t = Math.round(totalSeconds);
  if (t === 0) return '0 minutes';

  const days = Math.floor(t / 86_400);
  let rem = t % 86_400;
  const hours = Math.floor(rem / 3600);
  rem %= 3600;
  const minutes = Math.floor(rem / 60);
  const seconds = rem % 60;

  const bits: string[] = [];
  if (days > 0) bits.push(`${days} day${days === 1 ? '' : 's'}`);
  if (hours > 0) bits.push(`${hours} hour${hours === 1 ? '' : 's'}`);
  if (minutes > 0) bits.push(`${minutes} minute${minutes === 1 ? '' : 's'}`);
  if (seconds > 0 || bits.length === 0) {
    bits.push(`${seconds} second${seconds === 1 ? '' : 's'}`);
  }
  return bits.join(' ');
}

export function formatEntryLabel(value: number, unit: TimeUnit): string {
  const unitLabel =
    unit === 'seconds'
      ? 'sec'
      : unit === 'minutes'
        ? 'min'
        : unit === 'hours'
          ? 'hr'
          : 'day';
  const trimmed = Number.isInteger(value)
    ? String(value)
    : String(Number(value.toFixed(6)).toString());
  return `${trimmed} ${unitLabel}`;
}

export function calculateThirtyMinResult(
  entries: readonly { value: number; unit: TimeUnit }[]
): ThirtyMinResult {
  const totalSeconds = addTimeEntries(entries);
  const days = Math.floor(totalSeconds / 86_400);
  let rem = totalSeconds % 86_400;
  const hours = Math.floor(rem / 3600);
  rem %= 3600;
  const minutes = Math.floor(rem / 60);
  const seconds = rem % 60;

  return {
    totalSeconds,
    totalMinutes: convertSecondsToMinutes(totalSeconds),
    totalHours: convertSecondsToHours(totalSeconds),
    days,
    hours,
    minutes,
    seconds,
    formattedResult: formatTotalTime(totalSeconds),
    entriesCount: entries.length,
    entryLabels: entries.map((e) => formatEntryLabel(e.value, e.unit)),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: ThirtyMinResult,
  pageUrl: string
): string {
  return [
    '30 Min Calculator — Omega Calculators',
    '',
    ...result.entryLabels.map((label, i) => `Time ${i + 1}: ${label}`),
    '',
    `Total: ${result.formattedResult}`,
    `Total minutes: ${trimFixed(result.totalMinutes, 6)}`,
    `Total hours: ${trimFixed(result.totalHours, 6)}`,
    `Total seconds: ${result.totalSeconds.toLocaleString('en-US')}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}

function trimFixed(n: number, digits: number): string {
  const s = n.toFixed(digits);
  return s.replace(/\.?0+$/, '') || '0';
}
