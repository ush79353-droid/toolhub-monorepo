import { formatCurrencyValue } from '@/tools/shared/currency';
import type { SupportedCurrency } from '@/tools/shared/currency';
import {
  REFERENCE_YEAR_DAYS,
  TIME_DISCLAIMER,
  VALUE_DISCLAIMER,
  type PeriodKind,
  type PlatformShare,
  type SocialMediaBanImpactResult,
} from './types';

export function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function toDailyHours(value: number, unit: 'hours' | 'minutes'): number {
  return unit === 'minutes' ? value / 60 : value;
}

/** Weekly usage = daily × days/week */
export function weeklyHours(dailyHours: number, daysPerWeek: number): number {
  return dailyHours * daysPerWeek;
}

/**
 * Annual usage for a recurring weekly pattern over a 365-day reference year:
 * daily × daysPerWeek × (365 / 7)
 */
export function annualHoursFromWeeklyPattern(
  dailyHours: number,
  daysPerWeek: number
): number {
  return dailyHours * daysPerWeek * (REFERENCE_YEAR_DAYS / 7);
}

export function periodHoursFromPattern(
  dailyHours: number,
  daysPerWeek: number,
  periodKind: PeriodKind,
  customDays: number
): { hours: number; label: string } {
  const annual = annualHoursFromWeeklyPattern(dailyHours, daysPerWeek);
  if (periodKind === 'week') {
    return {
      hours: weeklyHours(dailyHours, daysPerWeek),
      label: 'one week',
    };
  }
  if (periodKind === 'month') {
    return { hours: annual / 12, label: 'one month (annual ÷ 12)' };
  }
  if (periodKind === 'custom') {
    return {
      hours: dailyHours * daysPerWeek * (customDays / 7),
      label: `${customDays}-day custom period`,
    };
  }
  return { hours: annual, label: '365-day reference year' };
}

export function recoverableHours(
  totalHours: number,
  reductionPercent: number
): number {
  return totalHours * (reductionPercent / 100);
}

export function equivalentDays(hours: number): number {
  return hours / 24;
}

export function equivalentWorkdays(
  hours: number,
  workingHoursPerDay: number
): number {
  if (workingHoursPerDay <= 0) {
    throw new Error('Working hours per day must be positive');
  }
  return hours / workingHoursPerDay;
}

export function valuedHours(
  recoverable: number,
  reallocationPercent: number
): number {
  return recoverable * (reallocationPercent / 100);
}

export function hypotheticalTimeValue(
  hours: number,
  hourlyValue: number
): number {
  return hours * hourlyValue;
}

export function buildPlatformShares(
  rows: { name: string; dailyHours: number }[]
): PlatformShare[] {
  const total = rows.reduce((s, r) => s + r.dailyHours, 0);
  if (total <= 0) {
    return rows.map((r) => ({
      name: r.name,
      dailyHours: r.dailyHours,
      percent: 0,
    }));
  }
  return rows.map((r) => ({
    name: r.name,
    dailyHours: r.dailyHours,
    percent: round2((r.dailyHours / total) * 100),
  }));
}

export function computeImpact(args: {
  mode: 'personal' | 'group';
  dailyHours: number;
  daysPerWeek: number;
  reductionPercent: number;
  periodKind: PeriodKind;
  customDays: number;
  workingHoursPerDay: number;
  platforms: { name: string; dailyHours: number }[];
  showValuation: boolean;
  hourlyValue: number | null;
  reallocationPercent: number;
  currency: SupportedCurrency;
  groupSize: number;
}): SocialMediaBanImpactResult {
  const weekly = weeklyHours(args.dailyHours, args.daysPerWeek);
  const annual = annualHoursFromWeeklyPattern(
    args.dailyHours,
    args.daysPerWeek
  );
  const period = periodHoursFromPattern(
    args.dailyHours,
    args.daysPerWeek,
    args.periodKind,
    args.customDays
  );
  const recoverablePeriod = recoverableHours(
    period.hours,
    args.reductionPercent
  );
  const recoverableAnnual = recoverableHours(annual, args.reductionPercent);
  const remainingAnnual = annual - recoverableAnnual;
  const reducedDaily =
    args.dailyHours * (1 - args.reductionPercent / 100);

  let valued: number | null = null;
  let money: number | null = null;
  if (
    args.showValuation &&
    args.hourlyValue != null &&
    Number.isFinite(args.hourlyValue)
  ) {
    valued = valuedHours(recoverableAnnual, args.reallocationPercent);
    money = hypotheticalTimeValue(valued, args.hourlyValue);
  }

  const groupRecoverable =
    args.mode === 'group'
      ? recoverableAnnual * args.groupSize
      : null;

  const interpretation = `Reducing social media usage by ${args.reductionPercent}% could free approximately ${round2(recoverablePeriod)} hours over ${period.label}, assuming your current usage pattern stays constant.`;

  return {
    mode: args.mode,
    totalDailyHours: args.dailyHours,
    weeklyHours: weekly,
    periodHours: period.hours,
    periodLabel: period.label,
    annualHours: annual,
    monthlyHours: annual / 12,
    recoverablePeriodHours: recoverablePeriod,
    recoverableAnnualHours: recoverableAnnual,
    remainingAnnualHours: remainingAnnual,
    reducedDailyHours: reducedDaily,
    equivalentDays: equivalentDays(recoverableAnnual),
    equivalentWorkdays: equivalentWorkdays(
      recoverableAnnual,
      args.workingHoursPerDay
    ),
    reductionPercent: args.reductionPercent,
    daysUsedPerWeek: args.daysPerWeek,
    workingHoursPerDay: args.workingHoursPerDay,
    platforms: buildPlatformShares(args.platforms),
    valuedHours: valued,
    hypotheticalTimeValue: money,
    currency: args.currency,
    groupSize: args.groupSize,
    groupRecoverableAnnualHours: groupRecoverable,
    interpretation,
    disclaimer: TIME_DISCLAIMER,
  };
}

export function formatResultSummary(
  result: SocialMediaBanImpactResult,
  pageUrl: string
): string {
  const lines = [
    'Social Media Ban Impact Calculator — Omega Calculators',
    `Daily Usage: ${round2(result.totalDailyHours)} hours`,
    `Days Used Weekly: ${result.daysUsedPerWeek}`,
    `Reduction: ${result.reductionPercent}%`,
    `Annual Usage: ${round2(result.annualHours)} hours`,
    `Recoverable Time: ${round2(result.recoverableAnnualHours)} hours`,
    `Equivalent Days: ${round2(result.equivalentDays)}`,
    `Equivalent Workdays: ${round2(result.equivalentWorkdays)}`,
  ];
  if (result.groupRecoverableAnnualHours != null) {
    lines.push(
      `Group recoverable (×${result.groupSize}): ${round2(result.groupRecoverableAnnualHours)} hours`
    );
  }
  if (result.hypotheticalTimeValue != null && result.valuedHours != null) {
    lines.push(
      `Hypothetical time value: ${formatCurrencyValue(result.hypotheticalTimeValue, result.currency)} (${round2(result.valuedHours)} valued hours; denomination only, No FX)`
    );
    lines.push(VALUE_DISCLAIMER);
  }
  lines.push('Results are illustrative estimates.');
  lines.push(result.disclaimer);
  lines.push(pageUrl);
  return lines.join('\n');
}
