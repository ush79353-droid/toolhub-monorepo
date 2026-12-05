/**
 * Hair Growth — pure engine (no React / I/O).
 * Internal length: cm. Internal time: days (avg month/year conventions).
 */

import { addDaysToIsoDate, isValidIsoDate } from '@/tools/calculators/edd/calculation';

import {
  CM_PER_INCH,
  CM_PER_M,
  DAYS_PER_AVG_MONTH,
  DAYS_PER_AVG_YEAR,
  DAYS_PER_WEEK,
  DEFAULT_RATE_CM_PER_MONTH,
  DISCLAIMER,
  INCH_PER_FOOT,
  MM_PER_CM,
  MODEL_NOTE,
  TIMELINE_MONTHS,
  type HairGrowthResult,
  type LengthUnit,
  type RateUnit,
  type TimeUnit,
  type TimelinePoint,
} from './types';

export function convertLength(
  amount: number,
  from: LengthUnit,
  to: LengthUnit
): number {
  if (from === to) return amount;
  const cm = toCm(amount, from);
  return fromCm(cm, to);
}

export function toCm(amount: number, unit: LengthUnit): number {
  switch (unit) {
    case 'mm':
      return amount / MM_PER_CM;
    case 'cm':
      return amount;
    case 'm':
      return amount * CM_PER_M;
    case 'in':
      return amount * CM_PER_INCH;
    case 'ft':
      return amount * INCH_PER_FOOT * CM_PER_INCH;
  }
}

export function fromCm(cm: number, unit: LengthUnit): number {
  switch (unit) {
    case 'mm':
      return cm * MM_PER_CM;
    case 'cm':
      return cm;
    case 'm':
      return cm / CM_PER_M;
    case 'in':
      return cm / CM_PER_INCH;
    case 'ft':
      return cm / (INCH_PER_FOOT * CM_PER_INCH);
  }
}

export function timeToDays(amount: number, unit: TimeUnit): number {
  switch (unit) {
    case 'day':
      return amount;
    case 'week':
      return amount * DAYS_PER_WEEK;
    case 'month':
      return amount * DAYS_PER_AVG_MONTH;
    case 'year':
      return amount * DAYS_PER_AVG_YEAR;
  }
}

export function daysToTime(days: number, unit: TimeUnit): number {
  switch (unit) {
    case 'day':
      return days;
    case 'week':
      return days / DAYS_PER_WEEK;
    case 'month':
      return days / DAYS_PER_AVG_MONTH;
    case 'year':
      return days / DAYS_PER_AVG_YEAR;
  }
}

/** Normalize any rate unit → cm per day. */
export function normalizeGrowthRateCmPerDay(
  rate: number,
  unit: RateUnit
): number {
  switch (unit) {
    case 'mm/day':
      return rate / MM_PER_CM;
    case 'mm/week':
      return rate / MM_PER_CM / DAYS_PER_WEEK;
    case 'mm/month':
      return rate / MM_PER_CM / DAYS_PER_AVG_MONTH;
    case 'cm/month':
      return rate / DAYS_PER_AVG_MONTH;
    case 'cm/year':
      return rate / DAYS_PER_AVG_YEAR;
    case 'in/month':
      return (rate * CM_PER_INCH) / DAYS_PER_AVG_MONTH;
    case 'in/year':
      return (rate * CM_PER_INCH) / DAYS_PER_AVG_YEAR;
  }
}

export function rateCmPerDayToDisplay(
  cmPerDay: number,
  unit: RateUnit
): number {
  switch (unit) {
    case 'mm/day':
      return cmPerDay * MM_PER_CM;
    case 'mm/week':
      return cmPerDay * MM_PER_CM * DAYS_PER_WEEK;
    case 'mm/month':
      return cmPerDay * MM_PER_CM * DAYS_PER_AVG_MONTH;
    case 'cm/month':
      return cmPerDay * DAYS_PER_AVG_MONTH;
    case 'cm/year':
      return cmPerDay * DAYS_PER_AVG_YEAR;
    case 'in/month':
      return (cmPerDay * DAYS_PER_AVG_MONTH) / CM_PER_INCH;
    case 'in/year':
      return (cmPerDay * DAYS_PER_AVG_YEAR) / CM_PER_INCH;
  }
}

export function calculateHairGrowth(
  rateCmPerDay: number,
  durationDays: number
): number {
  return rateCmPerDay * durationDays;
}

export function calculateFinalHairLength(
  currentCm: number,
  growthCm: number
): number {
  return currentCm + growthCm;
}

export function calculateRemainingGrowth(
  currentCm: number,
  targetCm: number
): number {
  return targetCm - currentCm;
}

export function calculateTimeToTargetDays(
  remainingCm: number,
  rateCmPerDay: number
): number | null {
  if (!(rateCmPerDay > 0)) return null;
  if (remainingCm <= 0) return 0;
  return remainingCm / rateCmPerDay;
}

export function calculateEstimatedTargetDate(
  startIso: string,
  daysToTarget: number
): string | null {
  if (!isValidIsoDate(startIso) || !(daysToTarget >= 0)) return null;
  const whole = Math.floor(daysToTarget);
  return addDaysToIsoDate(startIso, whole);
}

export function calculateDailyHairGrowth(rateCmPerDay: number): number {
  return rateCmPerDay;
}

export function calculateWeeklyHairGrowth(rateCmPerDay: number): number {
  return rateCmPerDay * DAYS_PER_WEEK;
}

export function calculateMonthlyHairGrowth(rateCmPerDay: number): number {
  return rateCmPerDay * DAYS_PER_AVG_MONTH;
}

export function calculateAnnualHairGrowth(rateCmPerDay: number): number {
  return rateCmPerDay * DAYS_PER_AVG_YEAR;
}

export function calculateGrowthTimeline(
  currentCm: number,
  rateCmPerDay: number
): TimelinePoint[] {
  return TIMELINE_MONTHS.map((months) => {
    const days = months * DAYS_PER_AVG_MONTH;
    return {
      elapsedMonths: months,
      elapsedDays: days,
      estimatedLengthCm: currentCm + rateCmPerDay * days,
    };
  });
}

export function calculateHaircutCount(
  durationDays: number,
  intervalDays: number
): number {
  if (!(intervalDays > 0) || !(durationDays > 0)) return 0;
  return Math.floor(durationDays / intervalDays);
}

export function calculateNetHairGrowth(
  grossGrowthCm: number,
  haircutCount: number,
  removedPerCutCm: number
): number {
  return grossGrowthCm - haircutCount * removedPerCutCm;
}

export function generateHairGrowthComparison(selectedMonthlyCm: number): {
  slowerMonthlyCm: number;
  selectedMonthlyCm: number;
  fasterMonthlyCm: number;
} {
  return {
    slowerMonthlyCm: selectedMonthlyCm * 0.7,
    selectedMonthlyCm,
    fasterMonthlyCm: selectedMonthlyCm * 1.3,
  };
}

export interface HairGrowthCalcParams {
  rateCmPerDay: number;
  durationDays: number;
  currentCm: number;
  targetCm: number | null;
  startDate: string;
  haircutEnabled: boolean;
  haircutIntervalDays: number;
  removedPerCutCm: number;
  displayUnit: LengthUnit;
}

export function calculateHairGrowthResult(
  params: HairGrowthCalcParams
): HairGrowthResult {
  const growthCm = calculateHairGrowth(
    params.rateCmPerDay,
    params.durationDays
  );
  const finalCm = calculateFinalHairLength(params.currentCm, growthCm);

  let remainingGrowthCm: number | null = null;
  let targetAlreadyReached = false;
  let estimatedTimeToTargetDays: number | null = null;
  let estimatedTimeToTargetMonths: number | null = null;
  let estimatedTargetDate: string | null = null;

  if (params.targetCm != null) {
    remainingGrowthCm = calculateRemainingGrowth(
      params.currentCm,
      params.targetCm
    );
    if (remainingGrowthCm <= 0) {
      targetAlreadyReached = true;
      remainingGrowthCm = 0;
      estimatedTimeToTargetDays = 0;
      estimatedTimeToTargetMonths = 0;
      if (isValidIsoDate(params.startDate)) {
        estimatedTargetDate = params.startDate;
      }
    } else {
      estimatedTimeToTargetDays = calculateTimeToTargetDays(
        remainingGrowthCm,
        params.rateCmPerDay
      );
      if (estimatedTimeToTargetDays != null) {
        estimatedTimeToTargetMonths = daysToTime(
          estimatedTimeToTargetDays,
          'month'
        );
        estimatedTargetDate = calculateEstimatedTargetDate(
          params.startDate,
          estimatedTimeToTargetDays
        );
      }
    }
  }

  let haircutCount: number | null = null;
  let netGrowthAfterHaircutsCm: number | null = null;
  let estimatedFinalAfterHaircutsCm: number | null = null;
  if (params.haircutEnabled && params.haircutIntervalDays > 0) {
    haircutCount = calculateHaircutCount(
      params.durationDays,
      params.haircutIntervalDays
    );
    netGrowthAfterHaircutsCm = calculateNetHairGrowth(
      growthCm,
      haircutCount,
      params.removedPerCutCm
    );
    estimatedFinalAfterHaircutsCm =
      params.currentCm + netGrowthAfterHaircutsCm;
  }

  const monthlyCm = calculateMonthlyHairGrowth(params.rateCmPerDay);
  const timeline = calculateGrowthTimeline(
    params.currentCm,
    params.rateCmPerDay
  );
  const comparison = generateHairGrowthComparison(monthlyCm);

  const recommendations: string[] = [];
  if (params.rateCmPerDay <= 0) {
    recommendations.push(
      'Growth rate must be positive to project forward length or time to target.'
    );
  }
  if (Math.abs(monthlyCm - DEFAULT_RATE_CM_PER_MONTH) < 1e-9) {
    recommendations.push(
      'Using ~1 cm/month is an illustrative average—measure your own rate when you can.'
    );
  }
  if (targetAlreadyReached) {
    recommendations.push(
      'Target length is already at or below current length — no forward growth time needed.'
    );
  }
  if (
    haircutCount != null &&
    haircutCount > 0 &&
    netGrowthAfterHaircutsCm != null
  ) {
    recommendations.push(
      `${haircutCount} planned haircut(s) remove length in this model; net change ≈ ${netGrowthAfterHaircutsCm.toFixed(2)} cm.`
    );
  }
  if (recommendations.length === 0) {
    recommendations.push(
      'Breakage and retention affect visible length—growth rate alone does not guarantee length goals.'
    );
  }

  return {
    estimatedGrowthCm: growthCm,
    estimatedFinalLengthCm: finalCm,
    remainingGrowthCm,
    targetAlreadyReached,
    estimatedTimeToTargetDays,
    estimatedTimeToTargetMonths,
    estimatedTargetDate,
    netGrowthAfterHaircutsCm,
    estimatedFinalAfterHaircutsCm,
    haircutCount,
    dailyGrowthCm: calculateDailyHairGrowth(params.rateCmPerDay),
    weeklyGrowthCm: calculateWeeklyHairGrowth(params.rateCmPerDay),
    monthlyGrowthCm: monthlyCm,
    annualGrowthCm: calculateAnnualHairGrowth(params.rateCmPerDay),
    timeline,
    comparison,
    recommendations: recommendations.slice(0, 5),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
    displayUnit: params.displayUnit,
  };
}

export function formatLength(cm: number, unit: LengthUnit): string {
  const v = fromCm(cm, unit);
  const abs = Math.abs(v);
  const n =
    abs >= 100 ? v.toFixed(1) : abs >= 10 ? v.toFixed(2) : v.toFixed(3);
  const cleaned = n.replace(/\.?0+$/, '') || '0';
  return `${cleaned} ${unit}`;
}

export function formatResultSummary(
  result: HairGrowthResult,
  pageUrl: string
): string {
  const u = result.displayUnit;
  const lines = [
    'Hair Growth Calculator — Omega Calculators',
    `Growth over period: ${formatLength(result.estimatedGrowthCm, u)}`,
    `Estimated final length: ${formatLength(result.estimatedFinalLengthCm, u)}`,
  ];
  if (result.remainingGrowthCm != null) {
    lines.push(
      result.targetAlreadyReached
        ? 'Target already reached'
        : `Remaining to target: ${formatLength(result.remainingGrowthCm, u)}` +
            (result.estimatedTimeToTargetMonths != null
              ? ` · ≈ ${result.estimatedTimeToTargetMonths.toFixed(1)} avg months`
              : '')
    );
  }
  if (result.estimatedTargetDate) {
    lines.push(`Estimated target date: ${result.estimatedTargetDate}`);
  }
  lines.push(result.modelNote, result.disclaimer, pageUrl);
  return lines.join('\n');
}
