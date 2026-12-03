import {
  compareCalendarDates,
  formatLongDate,
  isValidDate,
  parseDateOnly,
} from '../age/calculation';
import type { BusinessDayMode, BusinessDaysResult } from './types';
import {
  BUSINESS_DAY_MODE_OPTIONS,
  DISCLAIMER,
  MODEL_NOTE,
} from './types';

export { isValidDate, parseDateOnly, compareCalendarDates, formatLongDate };

export function normalizeDate(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (!isValidDate(trimmed)) return null;
  return trimmed;
}

/** UTC weekday: 0=Sun … 6=Sat. */
export function getWeekday(iso: string): number {
  const p = parseDateOnly(iso)!;
  return new Date(Date.UTC(p.year, p.month - 1, p.day)).getUTCDay();
}

export function isWeekend(iso: string): boolean {
  const d = getWeekday(iso);
  return d === 0 || d === 6;
}

export function isSaturday(iso: string): boolean {
  return getWeekday(iso) === 6;
}

export function isSunday(iso: string): boolean {
  return getWeekday(iso) === 0;
}

export function isBusinessDay(iso: string, mode: BusinessDayMode): boolean {
  const d = getWeekday(iso);
  if (mode === 'all-days') return true;
  if (mode === 'exclude-weekends') return d >= 1 && d <= 5;
  return d !== 0; // exclude-sundays
}

export function isHoliday(iso: string, holidaySet: ReadonlySet<string>): boolean {
  return holidaySet.has(iso);
}

export function addDaysIso(iso: string, delta: number): string {
  const p = parseDateOnly(iso)!;
  const utc = new Date(Date.UTC(p.year, p.month - 1, p.day + delta));
  return `${String(utc.getUTCFullYear()).padStart(4, '0')}-${String(utc.getUTCMonth() + 1).padStart(2, '0')}-${String(utc.getUTCDate()).padStart(2, '0')}`;
}

/**
 * Inclusive start → exclusive endUnless includeEndDate.
 * Empty when start > end, or same-day with includeEndDate false.
 */
export function getDateRange(
  startIso: string,
  endIso: string,
  includeEndDate: boolean
): string[] {
  if (compareCalendarDates(startIso, endIso) > 0) return [];
  const dates: string[] = [];
  let cur = startIso;
  const lastExclusive = includeEndDate ? addDaysIso(endIso, 1) : endIso;
  while (compareCalendarDates(cur, lastExclusive) < 0) {
    dates.push(cur);
    cur = addDaysIso(cur, 1);
  }
  return dates;
}

export function calculateCalendarDays(
  startIso: string,
  endIso: string,
  includeEndDate: boolean
): number {
  return getDateRange(startIso, endIso, includeEndDate).length;
}

export function calculateSaturdays(dates: readonly string[]): number {
  return dates.reduce((n, d) => n + (isSaturday(d) ? 1 : 0), 0);
}

export function calculateSundays(dates: readonly string[]): number {
  return dates.reduce((n, d) => n + (isSunday(d) ? 1 : 0), 0);
}

export function calculateWeekendDays(dates: readonly string[]): number {
  return dates.reduce((n, d) => n + (isWeekend(d) ? 1 : 0), 0);
}

/** Unique valid holidays that fall in range and would count as business days. */
export function calculateExcludedHolidays(
  dates: readonly string[],
  mode: BusinessDayMode,
  holidayInputs: readonly string[]
): { count: number; set: Set<string> } {
  const inRange = new Set(dates);
  const unique = new Set<string>();
  for (const raw of holidayInputs) {
    const iso = normalizeDate(raw);
    if (!iso) continue;
    if (!inRange.has(iso)) continue;
    if (!isBusinessDay(iso, mode)) continue;
    unique.add(iso);
  }
  return { count: unique.size, set: unique };
}

export function calculateBusinessDays(
  startIso: string,
  endIso: string,
  includeEndDate: boolean,
  mode: BusinessDayMode,
  holidayInputs: readonly string[]
): BusinessDaysResult {
  const dates = getDateRange(startIso, endIso, includeEndDate);
  const saturdayCount = calculateSaturdays(dates);
  const sundayCount = calculateSundays(dates);
  const weekendDays = calculateWeekendDays(dates);
  const { count: holidayCount, set: holidaySet } = calculateExcludedHolidays(
    dates,
    mode,
    holidayInputs
  );

  let businessDays = 0;
  let modeExcluded = 0;
  for (const d of dates) {
    if (!isBusinessDay(d, mode)) {
      modeExcluded += 1;
      continue;
    }
    if (holidaySet.has(d)) continue;
    businessDays += 1;
  }

  const totalCalendarDays = dates.length;
  const excludedDays = totalCalendarDays - businessDays;
  const modeLabel =
    BUSINESS_DAY_MODE_OPTIONS.find((o) => o.value === mode)?.label ?? mode;

  return {
    totalCalendarDays,
    businessDays,
    saturdayCount,
    sundayCount,
    weekendDays,
    holidayCount,
    excludedDays,
    startDateLabel: formatLongDate(startIso),
    endDateLabel: formatLongDate(endIso),
    includeEndDate,
    mode,
    modeLabel,
    rangeLabel: `${formatLongDate(startIso)} → ${formatLongDate(endIso)}${
      includeEndDate ? ' (end included)' : ' (end excluded)'
    }`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function calculateEffectiveBusinessDays(
  startIso: string,
  endIso: string,
  includeEndDate: boolean,
  mode: BusinessDayMode,
  holidayInputs: readonly string[]
): number {
  return calculateBusinessDays(
    startIso,
    endIso,
    includeEndDate,
    mode,
    holidayInputs
  ).businessDays;
}

export function formatBusinessDaysResult(result: BusinessDaysResult): string {
  return `${result.businessDays.toLocaleString('en-US')} day${
    result.businessDays === 1 ? '' : 's'
  }`;
}

export function formatResultSummary(
  result: BusinessDaysResult,
  pageUrl: string
): string {
  return [
    'Business Days Calculator — Omega Calculators',
    '',
    `Start date: ${result.startDateLabel}`,
    `End date: ${result.endDateLabel}`,
    `Include end date: ${result.includeEndDate ? 'Yes' : 'No'}`,
    `Calculation mode: ${result.modeLabel}`,
    '',
    `Total calendar days: ${result.totalCalendarDays.toLocaleString('en-US')}`,
    `Total business days: ${result.businessDays.toLocaleString('en-US')}`,
    `Saturdays: ${result.saturdayCount}`,
    `Sundays: ${result.sundayCount}`,
    `Weekend days: ${result.weekendDays}`,
    `Excluded holidays (unique, in-range, otherwise working): ${result.holidayCount}`,
    `Total excluded days: ${result.excludedDays}`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
