import {
  calculateExactAge,
  calculateTotalDays,
  calculateTotalHours,
  calculateTotalMinutes,
  calculateTotalSeconds,
  calculateTotalWeeks,
  compareCalendarDates,
  formatExactAge,
  formatLongDate,
  getDaysInMonth,
  getWeekdayOfBirth,
  isLeapYear,
  isValidDate,
  parseDateOnly,
} from '../age/calculation';
import type { AgeUnit, BirthdayResult } from './types';
import { DISCLAIMER, MODEL_NOTE, localTodayIso } from './types';

export {
  isValidDate,
  isLeapYear,
  getDaysInMonth,
  parseDateOnly,
  calculateExactAge,
  calculateTotalDays,
  calculateTotalWeeks,
  calculateTotalHours,
  calculateTotalMinutes,
  calculateTotalSeconds,
  getWeekdayOfBirth,
  formatExactAge,
  formatLongDate,
} from '../age/calculation';

const TIME_HM = /^([01]\d|2[0-3]):([0-5]\d)(?::([0-5]\d))?$/;

export function validateBirthTime(raw: string): {
  ok: boolean;
  hours: number;
  minutes: number;
  seconds: number;
  error?: string;
} {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      ok: false,
      hours: 0,
      minutes: 0,
      seconds: 0,
      error: 'Please enter a valid birth time.',
    };
  }
  const m = TIME_HM.exec(trimmed);
  if (!m) {
    return {
      ok: false,
      hours: 0,
      minutes: 0,
      seconds: 0,
      error: 'Please enter a valid birth time.',
    };
  }
  return {
    ok: true,
    hours: Number(m[1]),
    minutes: Number(m[2]),
    seconds: m[3] != null ? Number(m[3]) : 0,
  };
}

/** Birthday policy: Feb 29 → Feb 28 in non-leap years. */
export function anniversaryInYearFeb28(
  birthMonth: number,
  birthDay: number,
  year: number
): { month: number; day: number } {
  if (birthMonth === 2 && birthDay === 29 && !isLeapYear(year)) {
    return { month: 2, day: 28 };
  }
  return { month: birthMonth, day: birthDay };
}

function toIso(year: number, month: number, day: number): string {
  return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function calculateNextBirthday(
  birthIso: string,
  asOfIso: string
): { iso: string; daysUntil: number; ageTurning: number } {
  const birth = parseDateOnly(birthIso)!;
  const asOf = parseDateOnly(asOfIso)!;
  const exact = calculateExactAge(birthIso, asOfIso);

  let year = asOf.year;
  let ann = anniversaryInYearFeb28(birth.month, birth.day, year);
  let iso = toIso(year, ann.month, ann.day);
  if (compareCalendarDates(iso, asOfIso) < 0) {
    year += 1;
    ann = anniversaryInYearFeb28(birth.month, birth.day, year);
    iso = toIso(year, ann.month, ann.day);
  }
  const daysUntil = calculateTotalDays(asOfIso, iso, false);
  const ageTurning =
    compareCalendarDates(iso, asOfIso) === 0 ? exact.years : exact.years + 1;
  return { iso, daysUntil, ageTurning };
}

export function calculateDaysUntilNextBirthday(
  birthIso: string,
  asOfIso: string
): number {
  return calculateNextBirthday(birthIso, asOfIso).daysUntil;
}

/** Nth birthday date (n ≥ 1), Feb 29 → Feb 28 in non-leap target years. */
export function calculateBirthdayMilestone(
  birthIso: string,
  nth: number
): string {
  if (nth < 1) throw new Error('nth must be ≥ 1');
  const birth = parseDateOnly(birthIso)!;
  const year = birth.year + nth;
  const ann = anniversaryInYearFeb28(birth.month, birth.day, year);
  return toIso(year, ann.month, ann.day);
}

export function calculateDayOfWeek(iso: string): string {
  return getWeekdayOfBirth(iso);
}

/** Local wall-clock ms for date + HH:MM[:SS]. */
export function localDateTimeMs(
  isoDate: string,
  hours: number,
  minutes: number,
  seconds = 0
): number {
  const p = parseDateOnly(isoDate)!;
  return new Date(
    p.year,
    p.month - 1,
    p.day,
    hours,
    minutes,
    seconds,
    0
  ).getTime();
}

/**
 * Elapsed ms with time precision.
 * As-of uses current local clock when asOfIso is today; otherwise local noon.
 */
export function calculateElapsedMsWithTime(
  birthIso: string,
  birthH: number,
  birthM: number,
  birthS: number,
  asOfIso: string,
  nowMs = Date.now()
): number {
  const birthMs = localDateTimeMs(birthIso, birthH, birthM, birthS);
  let asOfMs: number;
  if (asOfIso === localTodayIso()) {
    asOfMs = nowMs;
  } else {
    asOfMs = localDateTimeMs(asOfIso, 12, 0, 0);
  }
  if (asOfMs < birthMs) throw new Error('As-of before birth instant');
  return asOfMs - birthMs;
}

export function formatAgeResult(
  years: number,
  months: number,
  days: number,
  totalMonths: number,
  totalWeeks: number,
  weekRemainderDays: number,
  totalDays: number,
  totalHours: number,
  totalMinutes: number,
  totalSeconds: number,
  unit: AgeUnit
): string {
  switch (unit) {
    case 'years':
      return `${years.toLocaleString('en-US')} year${years === 1 ? '' : 's'}`;
    case 'months':
      return `${totalMonths.toLocaleString('en-US')} month${totalMonths === 1 ? '' : 's'}`;
    case 'weeks':
      return (
        `${totalWeeks.toLocaleString('en-US')} week${totalWeeks === 1 ? '' : 's'}` +
        (weekRemainderDays
          ? `, ${weekRemainderDays} day${weekRemainderDays === 1 ? '' : 's'}`
          : '')
      );
    case 'days':
      return `${totalDays.toLocaleString('en-US')} day${totalDays === 1 ? '' : 's'}`;
    case 'hours':
      return `${totalHours.toLocaleString('en-US')} hour${totalHours === 1 ? '' : 's'}`;
    case 'minutes':
      return `${totalMinutes.toLocaleString('en-US')} minute${totalMinutes === 1 ? '' : 's'}`;
    case 'seconds':
      return `${totalSeconds.toLocaleString('en-US')} second${totalSeconds === 1 ? '' : 's'}`;
    case 'years-months-days':
    default:
      return formatExactAge({ years, months, days });
  }
}

export function getAgeBreakdown(
  years: number,
  months: number,
  days: number,
  totalMonths: number,
  totalWeeks: number,
  totalDays: number
): string {
  return [
    `Years: ${years}`,
    `Months (completed): ${totalMonths}`,
    `Weeks (completed): ${totalWeeks}`,
    `Days (elapsed): ${totalDays.toLocaleString('en-US')}`,
    `Remainder in age: ${months} months, ${days} days after ${years} years`,
  ].join('\n');
}

export function calculateBirthday(
  birthIso: string,
  asOfIso: string,
  outputUnit: AgeUnit,
  includeTime: boolean,
  birthTime?: { hours: number; minutes: number; seconds: number },
  nowMs = Date.now()
): BirthdayResult {
  if (!isValidDate(birthIso) || !isValidDate(asOfIso)) {
    throw new Error('Invalid date');
  }
  if (compareCalendarDates(asOfIso, birthIso) < 0) {
    throw new Error('Reference before birth');
  }

  const exact = calculateExactAge(birthIso, asOfIso);
  const totalDays = calculateTotalDays(birthIso, asOfIso, false);
  const { weeks, remainderDays } = calculateTotalWeeks(totalDays);
  const totalMonths = exact.years * 12 + exact.months;
  const next = calculateNextBirthday(birthIso, asOfIso);
  const isBirthdayToday = next.daysUntil === 0;

  let totalHours: number;
  let totalMinutes: number;
  let totalSeconds: number;
  let timePrecisionNote: string;

  if (includeTime && birthTime) {
    const ms = calculateElapsedMsWithTime(
      birthIso,
      birthTime.hours,
      birthTime.minutes,
      birthTime.seconds,
      asOfIso,
      nowMs
    );
    totalSeconds = Math.floor(ms / 1000);
    totalMinutes = Math.floor(ms / 60000);
    totalHours = Math.floor(ms / 3600000);
    timePrecisionNote =
      asOfIso === localTodayIso()
        ? 'Elapsed hours/minutes/seconds use local birth time vs the current local clock (as-of is today).'
        : 'Elapsed hours/minutes/seconds use local birth time vs local noon on the as-of date.';
  } else {
    totalHours = calculateTotalHours(totalDays);
    totalMinutes = calculateTotalMinutes(totalDays);
    totalSeconds = calculateTotalSeconds(totalDays);
    timePrecisionNote =
      'Elapsed hours/minutes/seconds = total calendar days × 24 / 1,440 / 86,400 (no DST).';
  }

  let monthsUntil = 0;
  let daysPartUntil = 0;
  let countdownLabel: string;
  if (isBirthdayToday) {
    countdownLabel = 'Happy Birthday! Today is your birthday.';
  } else {
    const until = calculateExactAge(asOfIso, next.iso);
    monthsUntil = until.years * 12 + until.months;
    daysPartUntil = until.days;
    const monthBit =
      monthsUntil > 0
        ? `${monthsUntil} month${monthsUntil === 1 ? '' : 's'}`
        : '';
    const dayBit =
      daysPartUntil > 0 || monthsUntil === 0
        ? `${daysPartUntil} day${daysPartUntil === 1 ? '' : 's'}`
        : '';
    countdownLabel = [monthBit, dayBit].filter(Boolean).join(', ');
  }

  const primaryLabel = formatAgeResult(
    exact.years,
    exact.months,
    exact.days,
    totalMonths,
    weeks,
    remainderDays,
    totalDays,
    totalHours,
    totalMinutes,
    totalSeconds,
    outputUnit
  );

  return {
    years: exact.years,
    months: exact.months,
    days: exact.days,
    totalMonths,
    totalWeeks: weeks,
    weekRemainderDays: remainderDays,
    totalDays,
    totalHours,
    totalMinutes,
    totalSeconds,
    primaryLabel,
    birthDateLabel: formatLongDate(birthIso),
    referenceDateLabel: formatLongDate(asOfIso),
    weekdayOfBirth: getWeekdayOfBirth(birthIso),
    nextBirthdayIso: next.iso,
    nextBirthdayLabel: formatLongDate(next.iso),
    nextBirthdayWeekday: getWeekdayOfBirth(next.iso),
    daysUntilNextBirthday: next.daysUntil,
    monthsUntilNextBirthday: monthsUntil,
    daysPartUntilNextBirthday: daysPartUntil,
    countdownLabel,
    ageTurning: next.ageTurning,
    isBirthdayToday,
    includeTime,
    outputUnit,
    timePrecisionNote,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: BirthdayResult,
  pageUrl: string
): string {
  return [
    'Birthday Calculator — Omega Calculators',
    '',
    `Date of birth: ${result.birthDateLabel} (${result.weekdayOfBirth})`,
    `As of: ${result.referenceDateLabel}`,
    `Time precision: ${result.includeTime ? 'on' : 'off'}`,
    '',
    `Age: ${result.primaryLabel}`,
    `Exact: ${formatExactAge({ years: result.years, months: result.months, days: result.days })}`,
    `Total months: ${result.totalMonths}`,
    `Total weeks: ${result.totalWeeks}`,
    `Total days: ${result.totalDays.toLocaleString('en-US')}`,
    `Total hours: ${result.totalHours.toLocaleString('en-US')}`,
    `Total minutes: ${result.totalMinutes.toLocaleString('en-US')}`,
    '',
    `Next birthday: ${result.nextBirthdayLabel} (${result.nextBirthdayWeekday})`,
    `Days until next birthday: ${result.daysUntilNextBirthday}`,
    `Countdown: ${result.countdownLabel}`,
    '',
    result.timePrecisionNote,
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
