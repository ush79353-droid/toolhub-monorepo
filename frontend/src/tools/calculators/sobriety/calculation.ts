import { calculateSpecificTenure } from '../tenure/calculation';
import type { SobrietyInput, SobrietyResult } from './types';

const ISO = /^(\d{4})-(\d{2})-(\d{2})$/;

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

/** Absolute day count (UTC date-only); DST-safe. */
export function totalDaysBetween(startIso: string, endIso: string): number {
  const a = ISO.exec(startIso.trim())!;
  const b = ISO.exec(endIso.trim())!;
  const t0 = Date.UTC(Number(a[1]), Number(a[2]) - 1, Number(a[3]));
  const t1 = Date.UTC(Number(b[1]), Number(b[2]) - 1, Number(b[3]));
  return Math.round((t1 - t0) / 86_400_000);
}

/**
 * Sobriety duration = current − sobriety date as whole calendar years,
 * then months, then remaining days (civil borrow / month-end rule via
 * tenure.calculateSpecificTenure).
 */
export function calculateSobriety(input: SobrietyInput): SobrietyResult | null {
  const start = input.sobrietyDateIso.trim();
  const end = input.currentDateIso.trim();
  if (!isValidIsoDate(start) || !isValidIsoDate(end)) return null;

  const tenure = calculateSpecificTenure(start, end);
  if (!tenure) return null;

  return {
    years: tenure.years,
    months: tenure.months,
    days: tenure.days,
    totalDays: totalDaysBetween(start, end),
  };
}
