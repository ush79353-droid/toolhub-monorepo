import {
  calculateExactAge,
  calculateNextBirthday,
  calculateTotalDays,
  calculateTotalHours,
  calculateTotalMinutes,
  calculateTotalWeeks,
  compareCalendarDates,
  formatExactAge,
  formatLongDate,
  isValidDate,
  parseDateOnly,
} from '../age/calculation';
import type { BabyAgeResult, BabyMilestone, MilestoneStatus } from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export { isValidDate, isLeapYear, getDaysInMonth, parseDateOnly } from '../age/calculation';

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Add calendar months; if day overflows, clamp to last day of target month. */
export function addCalendarMonthsClamped(
  isoDate: string,
  monthsToAdd: number
): string {
  const match = ISO_DATE.exec(isoDate.trim());
  if (!match) throw new Error(`Invalid ISO date "${isoDate}"`);
  const y = Number(match[1]);
  const m = Number(match[2]) - 1;
  const d = Number(match[3]);
  const targetMonth = m + monthsToAdd;
  const probe = new Date(Date.UTC(y, targetMonth, d));
  if (probe.getUTCDate() !== d) {
    const last = new Date(Date.UTC(y, targetMonth + 1, 0));
    return `${String(last.getUTCFullYear()).padStart(4, '0')}-${String(last.getUTCMonth() + 1).padStart(2, '0')}-${String(last.getUTCDate()).padStart(2, '0')}`;
  }
  return `${String(probe.getUTCFullYear()).padStart(4, '0')}-${String(probe.getUTCMonth() + 1).padStart(2, '0')}-${String(probe.getUTCDate()).padStart(2, '0')}`;
}

export function calculateTotalDaysElapsed(
  birthIso: string,
  asOfIso: string
): number {
  return calculateTotalDays(birthIso, asOfIso, false);
}

export function calculateCompletedWeeks(totalDays: number): number {
  return Math.floor(totalDays / 7);
}

export function calculateWeeksAndDays(totalDays: number): {
  weeks: number;
  remainderDays: number;
} {
  return calculateTotalWeeks(totalDays);
}

export function calculateCalendarAge(birthIso: string, asOfIso: string) {
  return calculateExactAge(birthIso, asOfIso);
}

export function calculateTotalMonths(years: number, months: number): number {
  return years * 12 + months;
}

export function calculateDecimalMonths(totalDays: number): number {
  return totalDays / 30.4375;
}

export function calculateDecimalWeeks(totalDays: number): number {
  return totalDays / 7;
}

export function getMilestoneStatus(
  milestoneIso: string,
  asOfIso: string
): MilestoneStatus {
  const cmp = compareCalendarDates(milestoneIso, asOfIso);
  if (cmp < 0) return 'completed';
  if (cmp === 0) return 'today';
  return 'upcoming';
}

export function generateBabyMonthCalendar(
  birthIso: string,
  asOfIso: string,
  throughMonth = 24
): BabyMilestone[] {
  const rows: BabyMilestone[] = [];
  for (let month = 0; month <= throughMonth; month++) {
    const dateIso =
      month === 0 ? birthIso : addCalendarMonthsClamped(birthIso, month);
    const status = getMilestoneStatus(dateIso, asOfIso);
    rows.push({
      month,
      dateIso,
      dateLabel: formatLongDate(dateIso),
      status,
      daysUntil:
        status === 'upcoming'
          ? calculateTotalDays(asOfIso, dateIso, false)
          : status === 'today'
            ? 0
            : null,
    });
  }
  return rows;
}

export function calculateNextMonthMilestone(
  birthIso: string,
  asOfIso: string
): { monthNumber: number; iso: string; daysUntil: number } {
  const calendar = generateBabyMonthCalendar(birthIso, asOfIso, 36);
  const next = calendar.find((m) => m.status === 'upcoming' || m.status === 'today');
  if (!next) {
    // Past 36 months — next is +1 month from last completed
    const age = calculateExactAge(birthIso, asOfIso);
    const totalM = age.years * 12 + age.months + 1;
    const iso = addCalendarMonthsClamped(birthIso, totalM);
    return {
      monthNumber: totalM,
      iso,
      daysUntil: calculateTotalDays(asOfIso, iso, false),
    };
  }
  return {
    monthNumber: next.month,
    iso: next.dateIso,
    daysUntil: next.daysUntil ?? 0,
  };
}

export function formatBabyAge(years: number, months: number, days: number): string {
  return formatExactAge({ years, months, days });
}

export function calculateBabyAge(
  birthIso: string,
  asOfIso: string
): BabyAgeResult {
  if (!isValidDate(birthIso) || !isValidDate(asOfIso)) {
    throw new Error('Invalid date');
  }
  if (compareCalendarDates(birthIso, asOfIso) > 0) {
    throw new Error('Birthdate in future');
  }

  const age = calculateExactAge(birthIso, asOfIso);
  const totalDays = calculateTotalDaysElapsed(birthIso, asOfIso);
  const { weeks, remainderDays } = calculateWeeksAndDays(totalDays);
  const totalMonths = calculateTotalMonths(age.years, age.months);
  const nextMonth = calculateNextMonthMilestone(birthIso, asOfIso);
  const nextBday = calculateNextBirthday(birthIso, asOfIso);
  const isBornToday = compareCalendarDates(birthIso, asOfIso) === 0;
  const isTodayBirthday = nextBday.daysUntil === 0 && !isBornToday
    ? true
    : nextBday.daysUntil === 0 && age.years > 0;
  // Born today: next birthday is also today (0th) — treat as born today message
  const isMonthMilestoneToday =
    !isBornToday && nextMonth.daysUntil === 0 && nextMonth.monthNumber > 0;

  let statusMessage: string;
  if (isBornToday) {
    statusMessage = 'Congratulations! Your baby was born today.';
  } else if (isMonthMilestoneToday) {
    statusMessage = `Your baby is celebrating another month today — ${nextMonth.monthNumber} month${nextMonth.monthNumber === 1 ? '' : 's'} old!`;
  } else if (nextBday.daysUntil === 0 && age.years >= 1) {
    statusMessage = `Happy birthday! Your child turns ${age.years} today.`;
  } else {
    statusMessage = `Your baby is ${formatBabyAge(age.years, age.months, age.days)} old.`;
  }

  const dayTargets = [100, 500, 1000];
  const dayMilestones = dayTargets.map((days) => ({
    label: `${days.toLocaleString('en-US')} days old`,
    days,
    daysRemaining: Math.max(0, days - totalDays),
  }));

  return {
    birthDateLabel: formatLongDate(birthIso),
    referenceDateLabel: formatLongDate(asOfIso),
    years: age.years,
    months: age.months,
    days: age.days,
    totalMonths,
    totalWeeks: weeks,
    weekRemainderDays: remainderDays,
    totalDays,
    totalHours: calculateTotalHours(totalDays),
    totalMinutes: calculateTotalMinutes(totalDays),
    ageInMonthsDecimal: calculateDecimalMonths(totalDays),
    ageInWeeksDecimal: calculateDecimalWeeks(totalDays),
    nextMonthMilestoneDate: nextMonth.iso,
    nextMonthMilestoneLabel: formatLongDate(nextMonth.iso),
    nextMonthNumber: nextMonth.monthNumber,
    daysUntilNextMonth: nextMonth.daysUntil,
    nextBirthdayIso: nextBday.iso,
    nextBirthdayLabel: formatLongDate(nextBday.iso),
    daysUntilNextBirthday: nextBday.daysUntil,
    isTodayBirthday: nextBday.daysUntil === 0 && age.years >= 1,
    isBornToday,
    isMonthMilestoneToday,
    statusMessage,
    dayMilestones,
    monthCalendar: generateBabyMonthCalendar(birthIso, asOfIso, 24),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: BabyAgeResult,
  pageUrl: string
): string {
  return [
    'Baby Age Calculator — Omega Calculators',
    '',
    `Birthdate: ${result.birthDateLabel}`,
    `As of: ${result.referenceDateLabel}`,
    '',
    `Baby's age: ${formatBabyAge(result.years, result.months, result.days)}`,
    `Total months: ${result.totalMonths}`,
    `Total weeks: ${result.totalWeeks} (+${result.weekRemainderDays} days)`,
    `Total days: ${result.totalDays.toLocaleString('en-US')}`,
    `Total hours: ${result.totalHours.toLocaleString('en-US')}`,
    '',
    `Next monthly milestone (${result.nextMonthNumber} mo): ${result.nextMonthMilestoneLabel} (${result.daysUntilNextMonth} days)`,
    `Next birthday: ${result.nextBirthdayLabel} (${result.daysUntilNextBirthday} days)`,
    '',
    result.statusMessage,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
