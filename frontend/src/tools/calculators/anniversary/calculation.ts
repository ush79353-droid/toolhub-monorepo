import {
  anniversaryInYear,
  calculateExactAge,
  calculateNextBirthday,
  calculateTotalDays,
  compareCalendarDates,
  formatLongDate,
  getWeekdayOfBirth,
  isValidDate,
  parseDateOnly,
} from '../age/calculation';
import {
  getModernAnniversaryGift,
  getTraditionalAnniversaryGift,
} from './gifts';
import type {
  AnniversaryMilestone,
  AnniversaryResult,
  AnniversaryType,
} from './types';
import { DISCLAIMER, MILESTONE_YEARS, MODEL_NOTE } from './types';

export {
  isValidDate,
  isLeapYear,
  getDaysInMonth,
  parseDateOnly,
} from '../age/calculation';

function toIso(year: number, month: number, day: number): string {
  return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function getAnniversaryDateForYear(
  anniversaryIso: string,
  year: number
): string {
  const p = parseDateOnly(anniversaryIso);
  if (!p) throw new Error('Invalid anniversary date');
  const ann = anniversaryInYear(p.month, p.day, year);
  return toIso(year, ann.month, ann.day);
}

export function calculateCalendarDuration(
  startIso: string,
  asOfIso: string
): { years: number; months: number; days: number } {
  return calculateExactAge(startIso, asOfIso);
}

export function calculateYearsCompleted(
  startIso: string,
  asOfIso: string
): number {
  return calculateCalendarDuration(startIso, asOfIso).years;
}

export function calculateNextAnniversary(
  anniversaryIso: string,
  asOfIso: string
): { iso: string; daysUntil: number; anniversaryNumber: number } {
  const next = calculateNextBirthday(anniversaryIso, asOfIso);
  return {
    iso: next.iso,
    daysUntil: next.daysUntil,
    anniversaryNumber: next.ageTurning,
  };
}

export function calculateDaysUntilNextAnniversary(
  anniversaryIso: string,
  asOfIso: string
): number {
  return calculateNextAnniversary(anniversaryIso, asOfIso).daysUntil;
}

export function calculateAnniversaryNumber(
  anniversaryIso: string,
  asOfIso: string
): number {
  // Completed annual observances = exact years when not today; on the day itself = years.
  const exact = calculateExactAge(anniversaryIso, asOfIso);
  return exact.years;
}

export function calculateUpcomingMilestones(
  anniversaryIso: string,
  asOfIso: string
): AnniversaryMilestone[] {
  const start = parseDateOnly(anniversaryIso)!;
  return MILESTONE_YEARS.map((yearNumber) => {
    const iso = getAnniversaryDateForYear(
      anniversaryIso,
      start.year + yearNumber
    );
    const cmp = compareCalendarDates(iso, asOfIso);
    return {
      yearNumber,
      isoDate: iso,
      label: formatLongDate(iso),
      daysUntil: cmp < 0 ? null : calculateTotalDays(asOfIso, iso, false),
      completed: cmp <= 0,
      traditionalGift: getTraditionalAnniversaryGift(yearNumber),
      modernGift: getModernAnniversaryGift(yearNumber),
    };
  });
}

function ordinal(n: number): string {
  const v = n % 100;
  if (v >= 11 && v <= 13) return `${n}th`;
  switch (n % 10) {
    case 1:
      return `${n}st`;
    case 2:
      return `${n}nd`;
    case 3:
      return `${n}rd`;
    default:
      return `${n}th`;
  }
}

function typeNoun(type: AnniversaryType, wedding: boolean): string {
  if (wedding || type === 'wedding') return 'wedding anniversary';
  switch (type) {
    case 'relationship':
      return 'relationship anniversary';
    case 'work':
      return 'work anniversary';
    case 'business':
      return 'business anniversary';
    default:
      return 'anniversary';
  }
}

export function formatAnniversaryResult(result: AnniversaryResult): string {
  return `${result.yearsCompleted} year${result.yearsCompleted === 1 ? '' : 's'}, ${result.monthsCompleted} month${result.monthsCompleted === 1 ? '' : 's'}, ${result.daysCompleted} day${result.daysCompleted === 1 ? '' : 's'}`;
}

export function calculateAnniversary(
  anniversaryIso: string,
  asOfIso: string,
  anniversaryType: AnniversaryType,
  isWeddingDate: boolean
): AnniversaryResult {
  if (!isValidDate(anniversaryIso) || !isValidDate(asOfIso)) {
    throw new Error('Invalid date');
  }

  const isFutureStart = compareCalendarDates(anniversaryIso, asOfIso) > 0;
  const isWeddingContext = isWeddingDate || anniversaryType === 'wedding';
  const noun = typeNoun(anniversaryType, isWeddingContext);

  if (isFutureStart) {
    const daysUntil = calculateTotalDays(asOfIso, anniversaryIso, false);
    const first = getAnniversaryDateForYear(
      anniversaryIso,
      parseDateOnly(anniversaryIso)!.year
    );
    return {
      anniversaryDateLabel: formatLongDate(anniversaryIso),
      asOfDateLabel: formatLongDate(asOfIso),
      yearsCompleted: 0,
      monthsCompleted: 0,
      daysCompleted: 0,
      totalDaysElapsed: null,
      currentAnniversaryNumber: 0,
      lastAnniversaryIso: null,
      lastAnniversaryLabel: null,
      daysSinceLastAnniversary: null,
      nextAnniversaryIso: first,
      nextAnniversaryLabel: formatLongDate(first),
      nextAnniversaryNumber: 0,
      daysUntilNextAnniversary: daysUntil,
      nextAnniversaryWeekday: getWeekdayOfBirth(first),
      isTodayAnniversary: false,
      isFutureStart: true,
      statusMessage: `Your ${noun} date has not occurred yet — ${daysUntil} day${daysUntil === 1 ? '' : 's'} until the first date.`,
      traditionalGiftNext: getTraditionalAnniversaryGift(1),
      modernGiftNext: getModernAnniversaryGift(1),
      milestones: calculateUpcomingMilestones(anniversaryIso, asOfIso),
      anniversaryType,
      isWeddingContext,
      modelNote: MODEL_NOTE,
      disclaimer: DISCLAIMER,
    };
  }

  const duration = calculateExactAge(anniversaryIso, asOfIso);
  const totalDaysElapsed = calculateTotalDays(anniversaryIso, asOfIso, false);
  const next = calculateNextAnniversary(anniversaryIso, asOfIso);
  const isToday = next.daysUntil === 0;
  const currentAnniversaryNumber = duration.years;

  let lastAnniversaryIso: string | null = null;
  let daysSinceLast: number | null = null;
  if (isToday) {
    lastAnniversaryIso = next.iso;
    daysSinceLast = 0;
  } else if (duration.years >= 1 || compareCalendarDates(anniversaryIso, asOfIso) < 0) {
    // Most recent observance: this year's date if already passed, else last year
    const start = parseDateOnly(anniversaryIso)!;
    const asOf = parseDateOnly(asOfIso)!;
    let y = asOf.year;
    let cand = getAnniversaryDateForYear(anniversaryIso, y);
    if (compareCalendarDates(cand, asOfIso) > 0) {
      y -= 1;
      cand = getAnniversaryDateForYear(anniversaryIso, y);
    }
    if (compareCalendarDates(cand, anniversaryIso) >= 0) {
      lastAnniversaryIso = cand;
      daysSinceLast = calculateTotalDays(cand, asOfIso, false);
    } else {
      lastAnniversaryIso = anniversaryIso;
      daysSinceLast = totalDaysElapsed;
    }
    void start;
  }

  let statusMessage: string;
  if (isToday) {
    statusMessage = `Happy Anniversary! Today marks your ${ordinal(currentAnniversaryNumber)} ${noun}.`;
  } else if (next.daysUntil <= 30) {
    statusMessage = `Your next ${noun} is coming soon — the ${ordinal(next.anniversaryNumber)} on ${formatLongDate(next.iso)}.`;
  } else {
    statusMessage = `Your ${ordinal(next.anniversaryNumber)} ${noun} is on ${formatLongDate(next.iso)}.`;
  }

  return {
    anniversaryDateLabel: formatLongDate(anniversaryIso),
    asOfDateLabel: formatLongDate(asOfIso),
    yearsCompleted: duration.years,
    monthsCompleted: duration.months,
    daysCompleted: duration.days,
    totalDaysElapsed,
    currentAnniversaryNumber,
    lastAnniversaryIso,
    lastAnniversaryLabel: lastAnniversaryIso
      ? formatLongDate(lastAnniversaryIso)
      : null,
    daysSinceLastAnniversary: daysSinceLast,
    nextAnniversaryIso: next.iso,
    nextAnniversaryLabel: formatLongDate(next.iso),
    nextAnniversaryNumber: next.anniversaryNumber,
    daysUntilNextAnniversary: next.daysUntil,
    nextAnniversaryWeekday: getWeekdayOfBirth(next.iso),
    isTodayAnniversary: isToday,
    isFutureStart: false,
    statusMessage,
    traditionalGiftNext: getTraditionalAnniversaryGift(next.anniversaryNumber),
    modernGiftNext: getModernAnniversaryGift(next.anniversaryNumber),
    milestones: calculateUpcomingMilestones(anniversaryIso, asOfIso),
    anniversaryType,
    isWeddingContext,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: AnniversaryResult,
  pageUrl: string
): string {
  const lines = [
    'Anniversary Calculator — Omega Calculators',
    '',
    `Type: ${result.anniversaryType}${result.isWeddingContext ? ' (wedding context)' : ''}`,
    `Original date: ${result.anniversaryDateLabel}`,
    `As of: ${result.asOfDateLabel}`,
    '',
    result.isFutureStart
      ? `First date in: ${result.daysUntilNextAnniversary} days`
      : `Celebrating for: ${formatAnniversaryResult(result)}`,
    `Next anniversary: ${result.nextAnniversaryLabel} (${result.nextAnniversaryWeekday})`,
    `Upcoming number: ${result.nextAnniversaryNumber}`,
    `Days until next: ${result.daysUntilNextAnniversary}`,
  ];
  if (result.traditionalGiftNext) {
    lines.push(
      `Gift guide (${result.nextAnniversaryNumber}): traditional ${result.traditionalGiftNext}; modern ${result.modernGiftNext}`
    );
  }
  lines.push('', result.statusMessage, '', result.modelNote, result.disclaimer, '', pageUrl);
  return lines.join('\n');
}

export { getTraditionalAnniversaryGift, getModernAnniversaryGift };
