import {
  calendarDayIndex,
  formatLongDate,
} from '../calendar-countdown/calculation';
import {
  DISCLAIMER,
  MODEL_NOTE,
  categoryById,
  type GoalDirection,
  type NewYearsResolutionsResult,
  type PlanningMode,
  type ResolutionCategoryId,
  type ScheduleRow,
} from './types';

/** Average Gregorian month length used for monthly pacing. */
export const AVG_DAYS_PER_MONTH = 365.25 / 12;

export function calculateGoalDifference(
  start: number,
  target: number,
  direction: GoalDirection
): number {
  return direction === 'decrease' ? start - target : target - start;
}

export function calculateRemainingDays(
  startIso: string,
  endIso: string
): number {
  return calendarDayIndex(endIso) - calendarDayIndex(startIso);
}

export function calculateDailyTarget(
  goalDifference: number,
  remainingDays: number
): number | null {
  if (remainingDays <= 0) return null;
  return goalDifference / remainingDays;
}

export function calculateWeeklyTarget(
  goalDifference: number,
  remainingDays: number
): number | null {
  if (remainingDays <= 0) return null;
  const weeks = remainingDays / 7;
  if (weeks <= 0) return null;
  return goalDifference / weeks;
}

export function calculateMonthlyTarget(
  goalDifference: number,
  remainingDays: number
): number | null {
  if (remainingDays <= 0) return null;
  const months = remainingDays / AVG_DAYS_PER_MONTH;
  if (months <= 0) return null;
  return goalDifference / months;
}

export function calculateGoalProgress(
  start: number,
  target: number,
  current: number,
  direction: GoalDirection
): {
  goalDifference: number;
  progressCompleted: number;
  remainingAmount: number;
  progressPercent: number;
} {
  const goalDifference = calculateGoalDifference(start, target, direction);
  if (goalDifference <= 0) {
    return {
      goalDifference,
      progressCompleted: 0,
      remainingAmount: 0,
      progressPercent: goalDifference === 0 ? 100 : 0,
    };
  }

  let progressCompleted =
    direction === 'decrease' ? start - current : current - start;
  if (progressCompleted < 0) progressCompleted = 0;
  if (progressCompleted > goalDifference) progressCompleted = goalDifference;

  const remainingAmount = goalDifference - progressCompleted;
  const progressPercent = Math.min(
    100,
    Math.max(0, (progressCompleted / goalDifference) * 100)
  );

  return {
    goalDifference,
    progressCompleted,
    remainingAmount,
    progressPercent,
  };
}

export function roundTarget(n: number): number {
  if (!Number.isFinite(n)) return 0;
  const abs = Math.abs(n);
  if (abs >= 100) return Math.round(n * 100) / 100;
  if (abs >= 1) return Math.round(n * 1000) / 1000;
  return Math.round(n * 1e6) / 1e6;
}

export function formatAmount(n: number, unit: string): string {
  const v = roundTarget(n);
  const text =
    Math.abs(v) >= 100
      ? v.toLocaleString('en-US', {
          maximumFractionDigits: 2,
          minimumFractionDigits: 0,
        })
      : String(v);
  return unit.trim() ? `${text} ${unit.trim()}` : text;
}

/**
 * Build a capped schedule for the chosen planning cadence.
 * Period targets are even splits of remaining amount (not already completed).
 */
export function generateGoalSchedule(
  remainingAmount: number,
  remainingDays: number,
  planningMode: PlanningMode,
  unit: string
): ScheduleRow[] {
  if (remainingDays <= 0 || remainingAmount <= 0) return [];

  let periods: number;
  let labelPrefix: string;
  if (planningMode === 'daily') {
    periods = Math.min(remainingDays, 30);
    labelPrefix = 'Day';
  } else if (planningMode === 'weekly') {
    periods = Math.min(Math.ceil(remainingDays / 7), 52);
    labelPrefix = 'Week';
  } else {
    // simple + monthly → monthly-style rows
    periods = Math.min(
      Math.max(1, Math.ceil(remainingDays / AVG_DAYS_PER_MONTH)),
      24
    );
    labelPrefix = 'Month';
  }

  const per = remainingAmount / periods;
  const rows: ScheduleRow[] = [];
  let cumulative = 0;
  for (let i = 1; i <= periods; i++) {
    cumulative = i === periods ? remainingAmount : per * i;
    rows.push({
      index: i,
      label: `${labelPrefix} ${i}`,
      periodTarget: roundTarget(per),
      cumulative: roundTarget(cumulative),
    });
  }
  // silence unused unit in schedule numbers — unit shown in UI
  void unit;
  return rows;
}

export function generateResolutionsResult(args: {
  categoryId: ResolutionCategoryId;
  name: string;
  description: string;
  startValue: number;
  targetValue: number;
  currentValue: number;
  unit: string;
  startDateIso: string;
  endDateIso: string;
  planningMode: PlanningMode;
}): NewYearsResolutionsResult {
  const cat = categoryById(args.categoryId);
  const direction = cat.direction;
  const progress = calculateGoalProgress(
    args.startValue,
    args.targetValue,
    args.currentValue,
    direction
  );
  const remainingDays = calculateRemainingDays(
    args.startDateIso,
    args.endDateIso
  );
  if (remainingDays <= 0) {
    throw new Error('Completion date must be after start date.');
  }
  if (progress.goalDifference <= 0) {
    throw new Error(
      direction === 'decrease'
        ? 'For this category, starting value must be greater than target.'
        : 'Target must be greater than starting value.'
    );
  }

  const daily = calculateDailyTarget(progress.remainingAmount, remainingDays)!;
  const weekly = calculateWeeklyTarget(
    progress.remainingAmount,
    remainingDays
  )!;
  const monthly = calculateMonthlyTarget(
    progress.remainingAmount,
    remainingDays
  )!;
  const remainingWeeks = remainingDays / 7;
  const remainingMonths = remainingDays / AVG_DAYS_PER_MONTH;

  const schedule = generateGoalSchedule(
    progress.remainingAmount,
    remainingDays,
    args.planningMode,
    args.unit
  );

  const summaryText = [
    `“${args.name}” (${cat.label}): move ${formatAmount(progress.goalDifference, args.unit)} from ${formatAmount(args.startValue, args.unit)} to ${formatAmount(args.targetValue, args.unit)}.`,
    `${roundTarget(progress.progressPercent)}% complete; ${formatAmount(progress.remainingAmount, args.unit)} remaining over ${remainingDays} day(s).`,
    `Pace ≈ ${formatAmount(daily, args.unit)}/day · ${formatAmount(weekly, args.unit)}/week · ${formatAmount(monthly, args.unit)}/month.`,
  ].join(' ');

  return {
    categoryId: args.categoryId,
    categoryLabel: cat.label,
    name: args.name,
    description: args.description,
    unit: args.unit,
    direction,
    startValue: args.startValue,
    targetValue: args.targetValue,
    currentValue: args.currentValue,
    goalDifference: roundTarget(progress.goalDifference),
    remainingAmount: roundTarget(progress.remainingAmount),
    progressCompleted: roundTarget(progress.progressCompleted),
    progressPercent: roundTarget(progress.progressPercent),
    startDateIso: args.startDateIso,
    endDateIso: args.endDateIso,
    startDateLabel: formatLongDate(args.startDateIso),
    endDateLabel: formatLongDate(args.endDateIso),
    remainingDays,
    remainingWeeks: roundTarget(remainingWeeks),
    remainingMonths: roundTarget(remainingMonths),
    dailyTarget: roundTarget(daily),
    weeklyTarget: roundTarget(weekly),
    monthlyTarget: roundTarget(monthly),
    planningMode: args.planningMode,
    schedule,
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: NewYearsResolutionsResult,
  pageUrl: string
): string {
  return [
    "New Year's Resolutions Calculator — Omega Calculators",
    result.summaryText,
    `Dates: ${result.startDateLabel} → ${result.endDateLabel}`,
    `Daily ${result.dailyTarget} / Weekly ${result.weeklyTarget} / Monthly ${result.monthlyTarget} ${result.unit}`,
    MODEL_NOTE,
    DISCLAIMER,
    pageUrl,
  ].join('\n');
}
