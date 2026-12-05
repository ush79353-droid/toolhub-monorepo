/**
 * Sleep debt arithmetic.
 *
 * weeklyActual = sum(daily hours)
 * average = weeklyActual / 7
 * weeklyRequired = desiredHoursPerNight × 7
 * sleepDebt = weeklyRequired − weeklyActual  (negative ⇒ surplus)
 *
 * Bedtime/wake helper: elapsed minutes; if wake ≤ bed, treat wake as next day.
 */

import type { DurationUnit, Weekday } from './types';
import { WEEKDAYS } from './types';

export function parseClockToMinutes(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const m = /^(\d{1,2}):(\d{2})$/.exec(trimmed);
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (!Number.isInteger(h) || !Number.isInteger(min)) return null;
  if (h < 0 || h > 23 || min < 0 || min > 59) return null;
  return h * 60 + min;
}

export function durationToHours(value: number, unit: DurationUnit): number {
  return unit === 'hours' ? value : value / 60;
}

/** Elapsed sleep hours between bedtime and wake (overnight if needed). */
export function sleptHoursBetween(
  bedtimeMinutes: number,
  wakeMinutes: number,
): number {
  let elapsed = wakeMinutes - bedtimeMinutes;
  if (elapsed <= 0) elapsed += 24 * 60;
  return elapsed / 60;
}

export interface SleepDebtCalcInput {
  dayHours: Record<Weekday, number | null>;
  desiredHoursPerNight: number;
  helperHours: number | null;
}

export interface SleepDebtCalcOutput {
  averageHoursPerDay: number;
  weeklyActualHours: number;
  weeklyRequiredHours: number;
  sleepDebtHours: number;
  isSurplus: boolean;
  helperHours: number | null;
  hasAnyDay: boolean;
}

export function calculateSleepDebt(
  input: SleepDebtCalcInput,
): SleepDebtCalcOutput {
  let weeklyActualHours = 0;
  let hasAnyDay = false;
  for (const day of WEEKDAYS) {
    const v = input.dayHours[day];
    if (v != null) {
      hasAnyDay = true;
      weeklyActualHours += v;
    }
  }
  const averageHoursPerDay = weeklyActualHours / 7;
  const weeklyRequiredHours = input.desiredHoursPerNight * 7;
  const sleepDebtHours = weeklyRequiredHours - weeklyActualHours;
  return {
    averageHoursPerDay,
    weeklyActualHours,
    weeklyRequiredHours,
    sleepDebtHours,
    isSurplus: sleepDebtHours < 0,
    helperHours: input.helperHours,
    hasAnyDay,
  };
}

export function roundHours(value: number, digits = 2): number {
  const f = 10 ** digits;
  return Math.round(value * f) / f;
}
