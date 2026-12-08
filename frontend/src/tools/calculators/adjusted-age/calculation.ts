/**
 * Adjusted Age Calculator — preterm corrected age (educational).
 *
 * Chronological age = current − birth (date-only days).
 * Days early = 280 − GA_days (gestational method) or due − birth (due-date method).
 * Due date (GA method) = birth + days early.
 * Adjusted age = chronological − days early (= current − due).
 * Adjusted 18/22-month milestone dates = due date + 18/22 calendar months.
 *
 * Fixture: GA 32 weeks at birth, 12 weeks chronological → 4 weeks adjusted.
 */

import {
  addDaysToIsoDate,
  daysBetweenUtc,
  formatDueDateDisplay,
  isValidIsoDate,
} from '../edd/calculation';
import type { AdjustedAgeInput, AdjustedAgeResult } from './types';

export const FULL_TERM_DAYS = 280;

export const SOURCE_NOTE =
  'Educational preterm adjusted/corrected age using full-term 280 days (40 weeks). Milestone dates add 18 and 22 calendar months to the due date. AAP/CDC/ACOG recommend age adjustment for prematurity until about 24 months adjusted age.';

export const DISCLAIMER =
  'Educational dating worksheet only — not a growth assessment, developmental diagnosis, or clinical care plan. Discuss milestones with a pediatric clinician.';

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

export function addCalendarMonths(isoDate: string, monthsToAdd: number): string {
  const match = ISO_DATE.exec(isoDate.trim());
  if (!match) throw new Error(`Invalid ISO date "${isoDate}"`);
  const y = Number(match[1]);
  const m = Number(match[2]) - 1;
  const d = Number(match[3]);
  const targetMonth = m + monthsToAdd;
  const probe = new Date(Date.UTC(y, targetMonth, d));
  if (probe.getUTCDate() !== d) {
    // Overflow (e.g. Jan 31 + 1 mo) → last day of intended month
    const last = new Date(Date.UTC(y, targetMonth + 1, 0));
    return `${String(last.getUTCFullYear()).padStart(4, '0')}-${String(last.getUTCMonth() + 1).padStart(2, '0')}-${String(last.getUTCDate()).padStart(2, '0')}`;
  }
  return `${String(probe.getUTCFullYear()).padStart(4, '0')}-${String(probe.getUTCMonth() + 1).padStart(2, '0')}-${String(probe.getUTCDate()).padStart(2, '0')}`;
}

/** Calendar months + leftover days between two ISO dates (from → to). */
export function calendarMonthsAndDays(
  fromIso: string,
  toIso: string,
): { months: number; days: number } | null {
  if (!isValidIsoDate(fromIso) || !isValidIsoDate(toIso)) return null;
  const a = ISO_DATE.exec(fromIso.trim())!;
  const b = ISO_DATE.exec(toIso.trim())!;
  const y1 = Number(a[1]);
  const m1 = Number(a[2]) - 1;
  const d1 = Number(a[3]);
  const y2 = Number(b[1]);
  const m2 = Number(b[2]) - 1;
  const d2 = Number(b[3]);

  let months = (y2 - y1) * 12 + (m2 - m1);
  let days = d2 - d1;
  if (days < 0) {
    months -= 1;
    const prev = new Date(Date.UTC(y2, m2, 0));
    days = prev.getUTCDate() + d2 - d1;
  }
  if (months < 0) return { months: 0, days: 0 };
  return { months, days };
}

export function gestationalAgeTotalDays(
  weeks: number,
  days: number,
): number {
  return weeks * 7 + days;
}

export function calculateAdjustedAge(
  input: AdjustedAgeInput,
): AdjustedAgeResult | null {
  const current = input.currentDate.trim();
  const birth = input.birthDate.trim();
  if (!current || !birth) return null;
  if (!isValidIsoDate(current) || !isValidIsoDate(birth)) return null;

  const chronologicalDays = daysBetweenUtc(birth, current);
  if (chronologicalDays == null || chronologicalDays < 0) return null;

  let daysEarly: number;
  let dueDateIso: string;

  if (input.method === 'gestational') {
    if (
      input.gestationalWeeks == null ||
      input.gestationalDays == null ||
      !Number.isFinite(input.gestationalWeeks) ||
      !Number.isFinite(input.gestationalDays)
    ) {
      return null;
    }
    const weeks = Math.floor(input.gestationalWeeks);
    const days = Math.floor(input.gestationalDays);
    if (weeks < 0 || days < 0 || days > 6) return null;
    const gaDays = gestationalAgeTotalDays(weeks, days);
    daysEarly = FULL_TERM_DAYS - gaDays;
    if (daysEarly < 0) daysEarly = 0;
    dueDateIso = addDaysToIsoDate(birth, daysEarly);
  } else {
    const due = input.dueDate.trim();
    if (!due || !isValidIsoDate(due)) return null;
    const early = daysBetweenUtc(birth, due);
    if (early == null) return null;
    daysEarly = Math.max(0, early);
    dueDateIso = due;
  }

  const adjustedDays = chronologicalDays - daysEarly;
  const mosDays = calendarMonthsAndDays(birth, current) ?? {
    months: 0,
    days: 0,
  };
  const adjWeeks = Math.floor(adjustedDays / 7);
  const adjRem = ((adjustedDays % 7) + 7) % 7;
  // When adjusted is negative (before due), show negative weeks cleanly
  const adjWeeksSigned =
    adjustedDays >= 0
      ? adjWeeks
      : -Math.ceil(Math.abs(adjustedDays) / 7);
  const adjRemSigned =
    adjustedDays >= 0 ? adjRem : (7 - (Math.abs(adjustedDays) % 7)) % 7;

  const adjusted18 = addCalendarMonths(dueDateIso, 18);
  const adjusted22 = addCalendarMonths(dueDateIso, 22);

  const formattedChronological = `${mosDays.months} mos · ${mosDays.days} days`;
  const formattedAdjusted =
    adjustedDays >= 0
      ? `${adjWeeks} wks · ${adjRem} days`
      : `${adjWeeksSigned} wks · ${adjRemSigned} days (before due)`;

  return {
    chronologicalDays,
    chronologicalMonths: mosDays.months,
    chronologicalDaysRemainder: mosDays.days,
    adjustedDays,
    adjustedWeeks: adjWeeksSigned,
    adjustedDaysRemainder: adjRemSigned,
    daysEarly,
    dueDateIso,
    adjusted18MonthsIso: adjusted18,
    adjusted22MonthsIso: adjusted22,
    formattedChronological,
    formattedAdjusted,
    formattedDueDate: formatDueDateDisplay(dueDateIso),
    formatted18: formatDueDateDisplay(adjusted18),
    formatted22: formatDueDateDisplay(adjusted22),
    explanation: `Chronological ${chronologicalDays} days; days early ${daysEarly}; adjusted ${adjustedDays} days. Milestones = due date + 18/22 calendar months.`,
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}
