import type { SobrietyInput, SobrietyResult } from './types';

const ISO = /^(\d{4})-(\d{2})-(\d{2})$/;

type Civil = { year: number; month: number; day: number };

export function isValidIsoDate(iso: string): boolean {
  if (!ISO.test(iso.trim())) return false;
  const [, y, m, d] = ISO.exec(iso.trim())!;
  const utc = new Date(Date.UTC(Number(y), Number(m) - 1, Number(d)));
  return (
    utc.getUTCFullYear() === Number(y) &&
    utc.getUTCMonth() === Number(m) - 1 &&
    utc.getUTCDate() === Number(d)
  );
}

function parseCivil(iso: string): Civil | null {
  if (!isValidIsoDate(iso)) return null;
  const [, y, m, d] = ISO.exec(iso.trim())!;
  return { year: Number(y), month: Number(m), day: Number(d) };
}

function toIso(c: Civil): string {
  return `${String(c.year).padStart(4, '0')}-${String(c.month).padStart(2, '0')}-${String(c.day).padStart(2, '0')}`;
}

function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

function compareCivil(a: Civil, b: Civil): number {
  if (a.year !== b.year) return a.year - b.year;
  if (a.month !== b.month) return a.month - b.month;
  return a.day - b.day;
}

/** Add calendar months with month-end clamp (Jan 31 + 1 mo → Feb 28/29). */
export function addCalendarMonths(iso: string, monthsToAdd: number): string {
  const c = parseCivil(iso);
  if (!c) throw new Error(`Invalid ISO date "${iso}"`);
  const total = c.year * 12 + (c.month - 1) + monthsToAdd;
  const year = Math.floor(total / 12);
  const month = (total % 12) + 1;
  const dim = daysInMonth(year, month);
  const day = Math.min(c.day, dim);
  return toIso({ year, month, day });
}

/**
 * Civil calendar difference via anniversary advancement:
 * whole years, then months (month-end clamp), then leftover days.
 */
export function calendarYmdDiff(
  startIso: string,
  endIso: string,
): { years: number; months: number; days: number } | null {
  const start = parseCivil(startIso);
  const end = parseCivil(endIso);
  if (!start || !end) return null;
  if (compareCivil(end, start) < 0) return null;

  let years = end.year - start.year;
  let anchor = addCalendarMonths(startIso, years * 12);
  if (compareCivil(parseCivil(anchor)!, end) > 0) {
    years -= 1;
    anchor = addCalendarMonths(startIso, years * 12);
  }

  let months = 0;
  while (true) {
    const next = addCalendarMonths(anchor, months + 1);
    if (compareCivil(parseCivil(next)!, end) > 0) break;
    months += 1;
    if (months > 12) break;
  }
  anchor = addCalendarMonths(anchor, months);

  const a = parseCivil(anchor)!;
  const days = totalDaysBetween(toIso(a), endIso);

  return { years, months, days };
}

/** Absolute day count (UTC date-only); DST-safe. */
export function totalDaysBetween(startIso: string, endIso: string): number {
  const a = ISO.exec(startIso.trim())!;
  const b = ISO.exec(endIso.trim())!;
  const t0 = Date.UTC(Number(a[1]), Number(a[2]) - 1, Number(a[3]));
  const t1 = Date.UTC(Number(b[1]), Number(b[2]) - 1, Number(b[3]));
  return Math.round((t1 - t0) / 86_400_000);
}

export function calculateSobriety(input: SobrietyInput): SobrietyResult | null {
  const start = input.sobrietyDateIso.trim();
  const end = input.currentDateIso.trim();
  if (!isValidIsoDate(start) || !isValidIsoDate(end)) return null;

  const ymd = calendarYmdDiff(start, end);
  if (!ymd) return null;

  return {
    years: ymd.years,
    months: ymd.months,
    days: ymd.days,
    totalDays: totalDaysBetween(start, end),
  };
}
