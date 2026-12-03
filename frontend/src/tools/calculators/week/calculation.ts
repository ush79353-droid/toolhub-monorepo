import {
  formatLongDate,
  isValidDate,
  parseDateOnly,
} from '../age/calculation';
import type {
  ISOWeekResult,
  WeekCalculatorInput,
  WeekCalculatorResult,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

const MS_DAY = 86_400_000;

export { isValidDate, parseDateOnly, formatLongDate };

function toUtcMidnightMs(iso: string): number {
  const p = parseDateOnly(iso);
  if (!p) throw new Error('Invalid date');
  return Date.UTC(p.year, p.month - 1, p.day);
}

function isoFromUtcMs(ms: number): string {
  const d = new Date(ms);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/** Exclusive elapsed calendar days (start not counted). Same day → 0. */
export function calculateDaysBetween(
  startDate: string,
  endDate: string
): number {
  const a = toUtcMidnightMs(startDate);
  const b = toUtcMidnightMs(endDate);
  return Math.trunc((b - a) / MS_DAY);
}

export function calculateCompleteWeeks(totalDays: number): number {
  if (!Number.isFinite(totalDays)) throw new Error('Invalid days');
  const d = Math.trunc(totalDays);
  if (d < 0) throw new Error('Negative days');
  return Math.floor(d / 7);
}

export function calculateRemainingDays(totalDays: number): number {
  if (!Number.isFinite(totalDays)) throw new Error('Invalid days');
  const d = Math.trunc(totalDays);
  if (d < 0) throw new Error('Negative days');
  return d - calculateCompleteWeeks(d) * 7;
}

/**
 * ISO 8601 week: Monday-first; week 1 contains January 4
 * (equivalently the week with the year's first Thursday).
 */
export function getISOWeekNumber(date: string): ISOWeekResult {
  const p = parseDateOnly(date);
  if (!p) throw new Error('Invalid date');

  const utc = new Date(Date.UTC(p.year, p.month - 1, p.day));
  // ISO day: Mon=1 … Sun=7
  const isoDow = utc.getUTCDay() === 0 ? 7 : utc.getUTCDay();
  // Move to Thursday of this ISO week
  utc.setUTCDate(utc.getUTCDate() + 4 - isoDow);
  const weekYear = utc.getUTCFullYear();
  const yearStart = new Date(Date.UTC(weekYear, 0, 1));
  const weekNumber = Math.ceil(
    ((utc.getTime() - yearStart.getTime()) / MS_DAY + 1) / 7
  );

  // Monday of this week
  const mondayMs =
    Date.UTC(p.year, p.month - 1, p.day) - (isoDow - 1) * MS_DAY;
  const sundayMs = mondayMs + 6 * MS_DAY;

  return {
    weekNumber,
    weekYear,
    weekStart: isoFromUtcMs(mondayMs),
    weekEnd: isoFromUtcMs(sundayMs),
  };
}

export function validateDateRange(input: WeekCalculatorInput): boolean {
  if (!isValidDate(input.startingDate) || !isValidDate(input.endingDate)) {
    return false;
  }
  return calculateDaysBetween(input.startingDate, input.endingDate) >= 0;
}

function plural(n: number, unit: string): string {
  return `${n} ${unit}${n === 1 ? '' : 's'}`;
}

export function calculateWeeksBetweenDates(
  input: WeekCalculatorInput
): WeekCalculatorResult {
  const totalDays = calculateDaysBetween(
    input.startingDate,
    input.endingDate
  );
  if (totalDays < 0) {
    throw new Error('Last day must be on or after the starting day');
  }

  const completeWeeks = calculateCompleteWeeks(totalDays);
  const remainingDays = calculateRemainingDays(totalDays);

  const formattedResult =
    remainingDays === 0
      ? plural(completeWeeks, 'week')
      : `${plural(completeWeeks, 'week')} and ${plural(remainingDays, 'day')}`;

  const startIso = getISOWeekNumber(input.startingDate);
  const endIso = getISOWeekNumber(input.endingDate);

  return {
    totalDays,
    completeWeeks,
    remainingDays,
    formattedResult,
    primaryLabel: formattedResult,
    startLabel: formatLongDate(input.startingDate),
    endLabel: formatLongDate(input.endingDate),
    startIsoWeek: `ISO week ${startIso.weekNumber}, ${startIso.weekYear}`,
    endIsoWeek: `ISO week ${endIso.weekNumber}, ${endIso.weekYear}`,
    secondaryLines: [
      `Starting day: ${formatLongDate(input.startingDate)}`,
      `Last day: ${formatLongDate(input.endingDate)}`,
      `Total elapsed days: ${totalDays}`,
      `Complete weeks: ${completeWeeks}`,
      `Remaining days: ${remainingDays}`,
      `Starting date ISO: week ${startIso.weekNumber} of ${startIso.weekYear} (${startIso.weekStart}–${startIso.weekEnd})`,
      `Ending date ISO: week ${endIso.weekNumber} of ${endIso.weekYear} (${endIso.weekStart}–${endIso.weekEnd})`,
    ],
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: WeekCalculatorResult,
  pageUrl: string
): string {
  return [
    'Week Calculator — Omega Calculators',
    '',
    result.primaryLabel,
    ...result.secondaryLines,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
