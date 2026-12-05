/**
 * Working Days Calculator — façade over business-days engine.
 * Three modes + up to 50 holidays; date-only UTC weekday arithmetic.
 */

export type {
  BusinessDayMode as WorkingDayMode,
  BusinessDaysFieldErrors as WorkingDaysFieldErrors,
  BusinessDaysInput as WorkingDaysInput,
  BusinessDaysResult as WorkingDaysResult,
} from '../business-days/types';

export {
  BUSINESS_DAY_MODE_OPTIONS as WORKING_DAY_MODE_OPTIONS,
  MAX_HOLIDAYS,
  localTodayIso,
} from '../business-days/types';

import type { BusinessDaysInput } from '../business-days/types';
import { localTodayIso } from '../business-days/types';

export const MODEL_NOTE =
  'Start date is always included. End date is excluded unless “Include the end date” is checked. Weekdays use UTC date-only (Sun=0…Sat=6). Holidays exclude a day only when it would otherwise count as a working day and falls inside the range; duplicates and out-of-range dates are ignored once.';

export const DISCLAIMER =
  'Educational working-day counter only. Public holiday calendars differ by country and employer—enter custom holidays yourself. Not legal or payroll advice.';

const FIVE_EMPTY = ['', '', '', '', ''] as const;

/** Default: today → empty end, include end, exclude weekends, 5 holiday slots open. */
export function createEmptyInput(
  today = localTodayIso()
): BusinessDaysInput {
  return {
    startDate: today,
    endDate: '',
    includeEndDate: true,
    mode: 'exclude-weekends',
    holidays: [...FIVE_EMPTY],
    holidaysOpen: true,
    detailsOpen: true,
  };
}

export function createBlankInput(): BusinessDaysInput {
  return {
    startDate: '',
    endDate: '',
    includeEndDate: true,
    mode: 'exclude-weekends',
    holidays: [...FIVE_EMPTY],
    holidaysOpen: true,
    detailsOpen: true,
  };
}
