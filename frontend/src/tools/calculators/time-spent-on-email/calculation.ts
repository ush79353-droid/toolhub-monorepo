/**
 * Time Spent on Email — pure engine (ADR-018).
 * All durations computed in minutes internally.
 * Monetary valuation is denomination-only (No FX).
 */

import { formatCurrencyValue, type SupportedCurrency } from '@/tools/shared/currency';
import type {
  EmailBreakdownMinutes,
  SavingsMode,
  TimeSpentOnEmailResult,
  TimeUnit,
} from './types';

export const MAX_EMAILS_PER_DAY = 10_000;
export const MAX_CHECKS_PER_DAY = 500;

export function toMinutes(value: number, unit: TimeUnit): number {
  if (unit === 'seconds') return value / 60;
  return value;
}

export function fromMinutes(minutes: number, unit: TimeUnit): number {
  if (unit === 'seconds') return minutes * 60;
  return minutes;
}

export function roundN(n: number, digits = 4): number {
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function formatDuration(totalMinutes: number): string {
  if (!Number.isFinite(totalMinutes) || totalMinutes < 0) return '—';
  const mins = Math.round(totalMinutes);
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h === 0) return `${m} minute${m === 1 ? '' : 's'}`;
  if (m === 0) return `${h} hour${h === 1 ? '' : 's'}`;
  return `${h} hour${h === 1 ? '' : 's'} ${m} minute${m === 1 ? '' : 's'}`;
}

export function emailsReadFromReceived(
  received: number,
  percentRead: number
): number {
  return (received * percentRead) / 100;
}

export function computeBreakdown(input: {
  emailsRead: number;
  readMinutes: number;
  replies: number;
  replyMinutes: number;
  newEmails: number;
  newEmailMinutes: number;
  checks: number;
  checkOverheadMinutes: number;
}): EmailBreakdownMinutes {
  const reading = input.emailsRead * input.readMinutes;
  const replies = input.replies * input.replyMinutes;
  const newEmails = input.newEmails * input.newEmailMinutes;
  const checking = input.checks * input.checkOverheadMinutes;
  return {
    reading,
    replies,
    newEmails,
    checking,
    total: reading + replies + newEmails + checking,
  };
}

export function scaleBreakdown(
  b: EmailBreakdownMinutes,
  factor: number
): EmailBreakdownMinutes {
  return {
    reading: b.reading * factor,
    replies: b.replies * factor,
    newEmails: b.newEmails * factor,
    checking: b.checking * factor,
    total: b.total * factor,
  };
}

/** Apply independent scenario levers without double-counting overlapping cuts. */
export function applyScenarios(
  base: {
    emailsRead: number;
    readMinutes: number;
    replies: number;
    replyMinutes: number;
    newEmails: number;
    newEmailMinutes: number;
    checks: number;
    checkOverheadMinutes: number;
  },
  opts: {
    fewerChecks: boolean;
    fasterRead: boolean;
    fewerEmails: boolean;
    fewerEmailsPercent: number;
    templates: boolean;
    templateWriteReducePercent: number;
  }
): ReturnType<typeof computeBreakdown> {
  let emailsRead = base.emailsRead;
  let readMinutes = base.readMinutes;
  let replies = base.replies;
  let replyMinutes = base.replyMinutes;
  let newEmails = base.newEmails;
  let newEmailMinutes = base.newEmailMinutes;
  let checks = base.checks;

  if (opts.fewerChecks) checks = Math.min(checks, 5);
  if (opts.fasterRead) readMinutes *= 0.8;
  if (opts.fewerEmails) {
    const keep = 1 - opts.fewerEmailsPercent / 100;
    emailsRead *= keep;
    replies *= keep;
    newEmails *= keep;
  }
  if (opts.templates) {
    const keep = 1 - opts.templateWriteReducePercent / 100;
    replyMinutes *= keep;
    newEmailMinutes *= keep;
  }

  return computeBreakdown({
    emailsRead,
    readMinutes,
    replies,
    replyMinutes,
    newEmails,
    newEmailMinutes,
    checks,
    checkOverheadMinutes: base.checkOverheadMinutes,
  });
}

export function savingsFromMode(
  dailyMinutes: number,
  workDays: number,
  mode: SavingsMode,
  value: number
): number {
  if (dailyMinutes <= 0) return 0;
  if (mode === 'percent') return dailyMinutes * (value / 100);
  if (mode === 'minutesDaily') return Math.min(dailyMinutes, value);
  // hours weekly → daily minutes
  const weeklyHours = (dailyMinutes / 60) * workDays;
  const savedWeeklyHours = Math.min(weeklyHours, value);
  return workDays > 0 ? (savedWeeklyHours * 60) / workDays : 0;
}

export function computeTimeSpentOnEmail(params: {
  emailsReceived: number;
  percentRead: number;
  checks: number;
  readValue: number;
  readUnit: TimeUnit;
  replies: number;
  replyValue: number;
  replyUnit: TimeUnit;
  newEmails: number;
  newEmailValue: number;
  newEmailUnit: TimeUnit;
  checkOverheadValue: number;
  checkOverheadUnit: TimeUnit;
  workDays: number;
  workWeeks: number;
  workHoursPerDay: number;
  currentAge: number | null;
  retirementAge: number | null;
  emailStartAge: number | null;
  lifeExpectancy: number | null;
  savingsMode: SavingsMode;
  savingsValue: number;
  includeSavings: boolean;
  hourlyRate: number | null;
  currency: SupportedCurrency;
  pagesPerHour: number | null;
  bookPages: number | null;
  exerciseMinutes: number | null;
  courseHours: number | null;
  movieMinutes: number | null;
  scenario?: {
    fewerChecks: boolean;
    fasterRead: boolean;
    fewerEmails: boolean;
    fewerEmailsPercent: number;
    templates: boolean;
    templateWriteReducePercent: number;
  } | null;
}): TimeSpentOnEmailResult {
  const emailsRead = emailsReadFromReceived(
    params.emailsReceived,
    params.percentRead
  );
  const readMinutes = toMinutes(params.readValue, params.readUnit);
  const replyMinutes = toMinutes(params.replyValue, params.replyUnit);
  const newEmailMinutes = toMinutes(params.newEmailValue, params.newEmailUnit);
  const checkOverheadMinutes = toMinutes(
    params.checkOverheadValue,
    params.checkOverheadUnit
  );

  const breakdown = computeBreakdown({
    emailsRead,
    readMinutes,
    replies: params.replies,
    replyMinutes,
    newEmails: params.newEmails,
    newEmailMinutes,
    checks: params.checks,
    checkOverheadMinutes,
  });

  const dailyMinutes = breakdown.total;
  const dailyHours = dailyMinutes / 60;
  const weeklyHours = dailyHours * params.workDays;
  const annualHours = weeklyHours * params.workWeeks;
  const workdayLen = params.workHoursPerDay;
  const equivalentWorkdays = workdayLen > 0 ? annualHours / workdayLen : 0;
  const equivalentWorkweeks =
    workdayLen > 0 && params.workDays > 0
      ? annualHours / (workdayLen * params.workDays)
      : 0;
  const workdayPercent =
    workdayLen > 0 ? (dailyHours / workdayLen) * 100 : 0;
  const exceedsWorkday = dailyHours > workdayLen && workdayLen > 0;

  let careerYears: number | null = null;
  let careerHours: number | null = null;
  let careerWorkdays: number | null = null;
  if (params.currentAge != null && params.retirementAge != null) {
    careerYears = Math.max(0, params.retirementAge - params.currentAge);
    careerHours = annualHours * careerYears;
    careerWorkdays = workdayLen > 0 ? careerHours / workdayLen : null;
  }

  let lifetimeYears: number | null = null;
  let lifetimeHours: number | null = null;
  if (
    params.emailStartAge != null &&
    params.lifeExpectancy != null &&
    params.lifeExpectancy > params.emailStartAge
  ) {
    // Optional: working-year email only for years until retirement if set, else start→life
    lifetimeYears = params.lifeExpectancy - params.emailStartAge;
    lifetimeHours = annualHours * lifetimeYears;
  }

  const savingsDailyMinutes = params.includeSavings
    ? savingsFromMode(
        dailyMinutes,
        params.workDays,
        params.savingsMode,
        params.savingsValue
      )
    : 0;
  const improvedDailyMinutes = Math.max(0, dailyMinutes - savingsDailyMinutes);
  const savingsWeeklyHours =
    (savingsDailyMinutes / 60) * params.workDays;
  const savingsAnnualHours = savingsWeeklyHours * params.workWeeks;
  const savingsWorkdays =
    workdayLen > 0 ? savingsAnnualHours / workdayLen : 0;

  const annualEmailValue =
    params.hourlyRate != null ? annualHours * params.hourlyRate : null;
  const annualSavingsValue =
    params.hourlyRate != null
      ? savingsAnnualHours * params.hourlyRate
      : null;

  const familyHours = savingsAnnualHours;
  const books =
    params.pagesPerHour != null &&
    params.bookPages != null &&
    params.pagesPerHour > 0 &&
    params.bookPages > 0
      ? (savingsAnnualHours * params.pagesPerHour) / params.bookPages
      : null;
  const exerciseSessions =
    params.exerciseMinutes != null && params.exerciseMinutes > 0
      ? (savingsAnnualHours * 60) / params.exerciseMinutes
      : null;
  const courses =
    params.courseHours != null && params.courseHours > 0
      ? savingsAnnualHours / params.courseHours
      : null;
  const movies =
    params.movieMinutes != null && params.movieMinutes > 0
      ? (savingsAnnualHours * 60) / params.movieMinutes
      : null;

  let scenario: TimeSpentOnEmailResult['scenario'] = null;
  if (params.scenario) {
    const any =
      params.scenario.fewerChecks ||
      params.scenario.fasterRead ||
      params.scenario.fewerEmails ||
      params.scenario.templates;
    if (any) {
      const projected = applyScenarios(
        {
          emailsRead,
          readMinutes,
          replies: params.replies,
          replyMinutes,
          newEmails: params.newEmails,
          newEmailMinutes,
          checks: params.checks,
          checkOverheadMinutes,
        },
        params.scenario
      );
      const dailySaved = Math.max(0, dailyMinutes - projected.total);
      const annualSaved =
        (dailySaved / 60) * params.workDays * params.workWeeks;
      scenario = {
        projectedDailyMinutes: projected.total,
        dailySavedMinutes: dailySaved,
        annualSavedHours: annualSaved,
        percentReduction:
          dailyMinutes > 0 ? (dailySaved / dailyMinutes) * 100 : 0,
      };
    }
  }

  const formulaSteps = [
    `Emails read = ${params.emailsReceived} × ${params.percentRead}% = ${roundN(emailsRead, 2)}`,
    `Reading = ${roundN(emailsRead, 2)} × ${roundN(readMinutes, 4)} min = ${roundN(breakdown.reading, 2)} min`,
    `Replies = ${params.replies} × ${roundN(replyMinutes, 4)} min = ${roundN(breakdown.replies, 2)} min`,
    `New emails = ${params.newEmails} × ${roundN(newEmailMinutes, 4)} min = ${roundN(breakdown.newEmails, 2)} min`,
    `Checking overhead = ${params.checks} × ${roundN(checkOverheadMinutes, 4)} min = ${roundN(breakdown.checking, 2)} min`,
    `Daily total = ${roundN(dailyMinutes, 2)} min (${formatDuration(dailyMinutes)})`,
  ];

  const warnings: string[] = [];
  if (exceedsWorkday) {
    warnings.push(
      'Estimated email time exceeds the stated workday length — assumptions may reflect an unusually heavy load (not capped).'
    );
  }
  if (careerHours != null) {
    warnings.push(
      'Career totals are projections assuming current habits and schedule continue.'
    );
  }

  return {
    emailsRead: roundN(emailsRead, 4),
    emailsReceived: params.emailsReceived,
    percentRead: params.percentRead,
    breakdown: {
      reading: roundN(breakdown.reading, 4),
      replies: roundN(breakdown.replies, 4),
      newEmails: roundN(breakdown.newEmails, 4),
      checking: roundN(breakdown.checking, 4),
      total: roundN(breakdown.total, 4),
    },
    dailyMinutes: roundN(dailyMinutes, 4),
    dailyHours: roundN(dailyHours, 6),
    weeklyHours: roundN(weeklyHours, 6),
    annualHours: roundN(annualHours, 6),
    equivalentWorkdays: roundN(equivalentWorkdays, 4),
    equivalentWorkweeks: roundN(equivalentWorkweeks, 4),
    workdayPercent: roundN(workdayPercent, 4),
    remainingWorkPercent: roundN(Math.max(0, 100 - workdayPercent), 4),
    exceedsWorkday,
    careerYears,
    careerHours: careerHours != null ? roundN(careerHours, 2) : null,
    careerWorkdays:
      careerWorkdays != null ? roundN(careerWorkdays, 2) : null,
    lifetimeYears,
    lifetimeHours: lifetimeHours != null ? roundN(lifetimeHours, 2) : null,
    savingsDailyMinutes: roundN(savingsDailyMinutes, 4),
    savingsWeeklyHours: roundN(savingsWeeklyHours, 6),
    savingsAnnualHours: roundN(savingsAnnualHours, 6),
    savingsWorkdays: roundN(savingsWorkdays, 4),
    improvedDailyMinutes: roundN(improvedDailyMinutes, 4),
    annualEmailValue:
      annualEmailValue != null ? roundN(annualEmailValue, 2) : null,
    annualSavingsValue:
      annualSavingsValue != null ? roundN(annualSavingsValue, 2) : null,
    currency: params.currency,
    comparisons: {
      books: books != null ? roundN(books, 2) : null,
      exerciseSessions:
        exerciseSessions != null ? roundN(exerciseSessions, 1) : null,
      courses: courses != null ? roundN(courses, 2) : null,
      familyHours: roundN(familyHours, 2),
      movies: movies != null ? roundN(movies, 1) : null,
    },
    scenario,
    explanation: `About ${formatDuration(dailyMinutes)} on email per working day (${roundN(workdayPercent, 2)}% of a ${workdayLen}-hour day).`,
    formulaSteps,
    warnings,
  };
}

export function formatMoney(
  amount: number,
  currency: SupportedCurrency
): string {
  return formatCurrencyValue(amount, currency);
}

export function formatResultSummary(
  result: TimeSpentOnEmailResult,
  pageUrl: string
): string {
  const lines = [
    'Omega Calculators',
    'Time Spent on Email Calculator',
    '',
    `Daily Email Time: ${formatDuration(result.dailyMinutes)}`,
    `Weekly Email Time: ${roundN(result.weeklyHours, 2)}h`,
    `Annual Email Time: ${roundN(result.annualHours, 2)}h`,
    `Equivalent Workdays: ${roundN(result.equivalentWorkdays, 2)}`,
    `Workday Percentage: ${roundN(result.workdayPercent, 2)}%`,
  ];
  if (result.savingsAnnualHours > 0) {
    lines.push(
      `Potential Savings: ${roundN(result.savingsAnnualHours, 2)}h/year`
    );
  }
  if (result.annualEmailValue != null) {
    lines.push(
      `Est. annual time value: ${formatMoney(result.annualEmailValue, result.currency)} (denomination only; No FX)`
    );
  }
  lines.push('', pageUrl);
  return lines.join('\n');
}
