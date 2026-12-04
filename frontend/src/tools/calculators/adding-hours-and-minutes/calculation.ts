import type { AddingHoursMinutesResult } from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export function timeToMinutes(
  hours: number,
  minutes: number,
  sign: 1 | -1 = 1
): number {
  if (![hours, minutes].every((n) => Number.isFinite(n))) {
    throw new Error('Non-finite time component');
  }
  if (hours < 0 || minutes < 0) {
    throw new Error('Use the row sign for negative durations');
  }
  if (!Number.isInteger(hours) || !Number.isInteger(minutes)) {
    throw new Error('Hours and minutes must be whole numbers');
  }
  return sign * (hours * 60 + minutes);
}

export function minutesToTime(totalMinutes: number): {
  totalMinutes: number;
  totalHoursWhole: number;
  remainingMinutes: number;
  isNegative: boolean;
} {
  if (!Number.isFinite(totalMinutes)) {
    throw new Error('Invalid total minutes');
  }
  const t = Math.trunc(totalMinutes);
  const isNegative = t < 0;
  const abs = Math.abs(t);
  return {
    totalMinutes: t,
    totalHoursWhole: Math.floor(abs / 60),
    remainingMinutes: abs % 60,
    isNegative,
  };
}

export function formatDuration(totalMinutes: number): string {
  const parts = minutesToTime(totalMinutes);
  const sign = parts.isNegative ? '−' : '';
  const h = parts.totalHoursWhole;
  const m = parts.remainingMinutes;
  if (h === 0 && m === 0) return '0 minutes';
  const bits: string[] = [];
  if (h > 0) bits.push(`${h} hour${h === 1 ? '' : 's'}`);
  if (m > 0 || h === 0) bits.push(`${m} minute${m === 1 ? '' : 's'}`);
  return `${sign}${bits.join(' ')}`;
}

export function formatDurationCompact(totalMinutes: number): string {
  const parts = minutesToTime(totalMinutes);
  const sign = parts.isNegative ? '−' : '';
  return `${sign}${parts.totalHoursWhole}h ${parts.remainingMinutes}m`;
}

export function formatEntryLabel(
  hours: number,
  minutes: number,
  sign: 1 | -1
): string {
  const prefix = sign < 0 ? '−' : '';
  return `${prefix}${hours}h ${minutes}m`;
}

export function addHoursAndMinutes(
  entries: readonly { hours: number; minutes: number; sign: 1 | -1 }[]
): number {
  let total = 0;
  for (const e of entries) {
    total += timeToMinutes(e.hours, e.minutes, e.sign);
  }
  return total;
}

export function calculateAddingHoursMinutes(
  entries: readonly { hours: number; minutes: number; sign: 1 | -1 }[]
): AddingHoursMinutesResult {
  const totalMinutes = addHoursAndMinutes(entries);
  const parts = minutesToTime(totalMinutes);
  return {
    totalMinutes: parts.totalMinutes,
    totalHoursWhole: parts.totalHoursWhole,
    remainingMinutes: parts.remainingMinutes,
    isNegative: parts.isNegative,
    formattedTotal: formatDuration(totalMinutes),
    formattedCompact: formatDurationCompact(totalMinutes),
    entriesCount: entries.length,
    entryLabels: entries.map((e) =>
      formatEntryLabel(e.hours, e.minutes, e.sign)
    ),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: AddingHoursMinutesResult,
  pageUrl: string
): string {
  return [
    'Adding Hours and Minutes Calculator — Omega Calculators',
    '',
    ...result.entryLabels.map((label, i) => `Time ${i + 1}: ${label}`),
    '',
    `Total time: ${result.formattedTotal} (${result.formattedCompact})`,
    `Total minutes: ${result.totalMinutes}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
