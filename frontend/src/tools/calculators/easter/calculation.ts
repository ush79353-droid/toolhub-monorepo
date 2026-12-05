import {
  calendarDayIndex,
  formatLongDate,
} from '../calendar-countdown/calculation';
import {
  DISCLAIMER,
  MAX_YEAR,
  MIN_YEAR,
  MODEL_NOTE,
  type EasterDateParts,
  type EasterResult,
  type EasterYearRow,
} from './types';

const WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

function toIso(year: number, month: number, day: number): string {
  return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function parts(year: number, month: number, day: number): EasterDateParts {
  return { year, month, day, iso: toIso(year, month, day) };
}

function formatParts(p: EasterDateParts): string {
  return `${MONTHS[p.month - 1]} ${p.day}, ${p.year}`;
}

/**
 * Meeus/Jones/Butcher Gregorian Easter Sunday.
 * Returns UTC calendar components (month 1–12).
 */
export function calculateEasterDate(year: number): EasterDateParts {
  if (!Number.isInteger(year)) {
    throw new Error('Year must be an integer.');
  }
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return parts(year, month, day);
}

/**
 * Ecclesiastical Paschal Full Moon from the same Meeus intermediates:
 * PFM = Easter − (ℓ + 1) calendar days.
 */
export function calculatePaschalFullMoon(year: number): EasterDateParts {
  if (!Number.isInteger(year)) {
    throw new Error('Year must be an integer.');
  }
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  const easterUtc = Date.UTC(year, month - 1, day);
  const pfmUtc = easterUtc - (l + 1) * 86400000;
  const pfm = new Date(pfmUtc);
  return parts(
    pfm.getUTCFullYear(),
    pfm.getUTCMonth() + 1,
    pfm.getUTCDate()
  );
}

export function getEasterWeekday(year: number): string {
  const e = calculateEasterDate(year);
  const dow = new Date(Date.UTC(e.year, e.month - 1, e.day)).getUTCDay();
  return WEEKDAYS[dow]!;
}

export function formatEasterDate(p: EasterDateParts): string {
  return formatParts(p);
}

export function getNextEasterDates(
  startYear: number,
  count: number
): EasterYearRow[] {
  if (!(count > 0) || !Number.isInteger(count)) {
    throw new Error('Invalid count.');
  }
  const rows: EasterYearRow[] = [];
  for (let i = 0; i < count; i++) {
    const year = startYear + i;
    const easterSunday = calculateEasterDate(year);
    const paschalFullMoon = calculatePaschalFullMoon(year);
    rows.push({
      year,
      paschalFullMoon,
      easterSunday,
      paschalLabel: formatParts(paschalFullMoon),
      easterLabel: formatParts(easterSunday),
    });
  }
  return rows;
}

/** Exclusive calendar days from reference ISO date to Easter of `year`. */
export function calculateDaysUntilEaster(
  referenceIso: string,
  year: number
): number {
  const easter = calculateEasterDate(year);
  return calendarDayIndex(easter.iso) - calendarDayIndex(referenceIso);
}

/**
 * Days until the next Easter on or after `referenceIso`.
 * If this year’s Easter has passed, uses next year.
 */
export function daysUntilNextEaster(referenceIso: string): {
  year: number;
  days: number;
} {
  const y = Number(referenceIso.slice(0, 4));
  let year = y;
  let days = calculateDaysUntilEaster(referenceIso, year);
  if (days < 0) {
    year = y + 1;
    days = calculateDaysUntilEaster(referenceIso, year);
  }
  return { year, days };
}

export function localTodayIso(): string {
  const now = new Date();
  return toIso(now.getFullYear(), now.getMonth() + 1, now.getDate());
}

export function generateEasterResult(year: number): EasterResult {
  if (year < MIN_YEAR || year > MAX_YEAR) {
    throw new Error(`Year out of supported range ${MIN_YEAR}–${MAX_YEAR}.`);
  }
  const easter = calculateEasterDate(year);
  const paschalFullMoon = calculatePaschalFullMoon(year);
  const weekdayLabel = getEasterWeekday(year);
  if (weekdayLabel !== 'Sunday') {
    throw new Error('Computus error: Easter is not Sunday.');
  }

  const today = localTodayIso();
  const next = daysUntilNextEaster(today);
  const daysUntil = next.days;
  const daysUntilLabel =
    daysUntil === 0
      ? 'Easter Sunday is today.'
      : daysUntil === 1
        ? '1 calendar day until the next Easter Sunday.'
        : `${daysUntil.toLocaleString('en-US')} calendar days until Easter Sunday ${next.year}.`;

  return {
    year,
    easter,
    paschalFullMoon,
    easterLabel: formatParts(easter),
    paschalLabel: formatParts(paschalFullMoon),
    weekdayLabel,
    daysUntil,
    daysUntilLabel,
    nextTenYears: getNextEasterDates(year, 10),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: EasterResult,
  pageUrl: string
): string {
  return [
    'Easter Calculator — Omega Calculators',
    `Year: ${result.year}`,
    `Easter Sunday (Western Gregorian): ${result.easterLabel} (${result.weekdayLabel})`,
    `Ecclesiastical Paschal Full Moon: ${result.paschalLabel}`,
    result.daysUntilLabel ?? '',
    MODEL_NOTE,
    DISCLAIMER,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}

export { formatLongDate };
