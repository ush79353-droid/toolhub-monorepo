/**
 * Thin Working Days façade — reuses business-days date-only engine.
 */

import type { BusinessDaysResult } from '../business-days/types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export {
  addDaysIso,
  calculateBusinessDays as calculateWorkingDays,
  calculateCalendarDays,
  calculateEffectiveBusinessDays as calculateEffectiveWorkingDays,
  calculateExcludedHolidays,
  calculateSaturdays,
  calculateSundays,
  calculateWeekendDays,
  compareCalendarDates,
  formatBusinessDaysResult as formatWorkingDaysResult,
  formatLongDate,
  getDateRange,
  getWeekday,
  isBusinessDay as isWorkingDayByMode,
  isHoliday,
  isSaturday,
  isSunday,
  isValidDate,
  isWeekend,
  normalizeDate,
  parseDateOnly,
} from '../business-days/calculation';

import { calculateBusinessDays } from '../business-days/calculation';
import type { BusinessDayMode } from '../business-days/types';

export function formatResultSummary(
  result: BusinessDaysResult,
  pageUrl: string
): string {
  return [
    'Working Days Calculator — Omega Calculators',
    '',
    `Start date: ${result.startDateLabel}`,
    `End date: ${result.endDateLabel}`,
    `Include end date: ${result.includeEndDate ? 'Yes' : 'No'}`,
    `Working days mode: ${result.modeLabel}`,
    '',
    `Total calendar days: ${result.totalCalendarDays.toLocaleString('en-US')}`,
    `Total working days: ${result.businessDays.toLocaleString('en-US')}`,
    `Saturdays: ${result.saturdayCount}`,
    `Sundays: ${result.sundayCount}`,
    `Weekend days: ${result.weekendDays}`,
    `Excluded holidays (unique, in-range, otherwise working): ${result.holidayCount}`,
    `Total excluded days: ${result.excludedDays}`,
    '',
    MODEL_NOTE,
    DISCLAIMER,
    '',
    pageUrl,
  ].join('\n');
}

/** Alias matching brief naming. */
export function calculateWorkingDaysBetween(
  startIso: string,
  endIso: string,
  includeEndDate: boolean,
  mode: BusinessDayMode,
  holidayInputs: readonly string[]
): BusinessDaysResult {
  return calculateBusinessDays(
    startIso,
    endIso,
    includeEndDate,
    mode,
    holidayInputs
  );
}
