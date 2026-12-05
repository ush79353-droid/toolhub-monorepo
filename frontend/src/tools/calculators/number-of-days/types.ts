/**
 * Number of Days Calculator — calendar days + business/custom exclusions.
 * Reuses Day Counter range model: exclusive [From, To), inclusive [From, To].
 * Business Days = configurable weekdays + manual holidays.
 * Custom Time = extra excluded calendar dates (Omega convention; not HMS).
 */

export type {
  DayOfWeek,
  DayCounterUnit as NumberOfDaysUnit,
  DayCounterUnit,
} from '../day-counter/types';

export {
  ALL_DAYS,
  DEFAULT_WORKING_DAYS,
  MAX_EXCLUSIONS,
  UNIT_OPTIONS,
  localTodayIso,
  createBlankInput as createDayCounterBlank,
  createEmptyInput as createDayCounterEmpty,
} from '../day-counter/types';

import type {
  DayCounterInput,
  DayCounterResult,
  DayCounterFieldErrors,
} from '../day-counter/types';
import {
  createBlankInput as createDayCounterBlank,
  createEmptyInput as createDayCounterEmpty,
  localTodayIso,
} from '../day-counter/types';

export const MODEL_NOTE =
  'Calendar days use date-only UTC ranges: exclusive = [From, To), inclusive = [From, To]. Years/months use exact calendar duration (shared Age engine), not days÷365. Business days follow selected weekdays; Exclude weekends forces Saturday/Sunday off. Holidays and Custom Time exclusions remove a day once when it would otherwise count as business. Custom Time excludes dates—it does not add clock hours.';

export const DISCLAIMER =
  'Educational day counter only—not payroll, SLA, or legal dating advice. Enter holidays yourself; no regional holiday dataset is applied automatically.';

export type NumberOfDaysInput = DayCounterInput;
export type NumberOfDaysFieldErrors = DayCounterFieldErrors;

export interface NumberOfDaysResult extends DayCounterResult {
  /** Mon–Fri calendar days in range (ignores working-day config). */
  weekdayCalendarDays: number;
  /** Sat+Sun calendar days in range. */
  weekendCalendarDays: number;
  /** Alias of workingDaysCount after holiday/custom exclusions. */
  businessDays: number;
}

export function createEmptyInput(
  today = localTodayIso()
): NumberOfDaysInput {
  return createDayCounterEmpty(today);
}

export function createBlankInput(): NumberOfDaysInput {
  return createDayCounterBlank();
}
