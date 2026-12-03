/**
 * Business Days Calculator — working days between dates with weekend modes + custom holidays.
 * Date-only UTC weekday arithmetic (shared Age date helpers). Max 50 unique holidays.
 */

export type BusinessDayMode =
  | 'all-days'
  | 'exclude-weekends'
  | 'exclude-sundays';

export const MAX_HOLIDAYS = 50;

export const BUSINESS_DAY_MODE_OPTIONS: readonly {
  value: BusinessDayMode;
  label: string;
}[] = [
  { value: 'all-days', label: 'Include all days of the week' },
  { value: 'exclude-weekends', label: 'Exclude weekends' },
  { value: 'exclude-sundays', label: 'Exclude only Sundays' },
];

export const MODEL_NOTE =
  'Start date is always included. End date is excluded unless “Include end date” is checked. Weekdays use UTC date-only (Sun=0…Sat=6). Holidays exclude a day only when it would otherwise count as a business day and falls inside the range; duplicates and out-of-range dates are ignored once.';

export const DISCLAIMER =
  'Educational working-day counter only. Public holiday calendars differ by country and employer—enter custom holidays yourself. Not legal or payroll advice.';

export interface BusinessDaysInput {
  startDate: string;
  endDate: string;
  includeEndDate: boolean;
  mode: BusinessDayMode;
  /** Up to 50 holiday ISO date strings (empty slots allowed in UI). */
  holidays: string[];
  holidaysOpen: boolean;
  detailsOpen: boolean;
}

export interface BusinessDaysResult {
  totalCalendarDays: number;
  businessDays: number;
  saturdayCount: number;
  sundayCount: number;
  weekendDays: number;
  holidayCount: number;
  excludedDays: number;
  startDateLabel: string;
  endDateLabel: string;
  includeEndDate: boolean;
  mode: BusinessDayMode;
  modeLabel: string;
  rangeLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type BusinessDaysFieldErrors = {
  startDate?: string;
  endDate?: string;
  holidays?: string;
  form?: string;
};

export function localTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyInput(
  today = localTodayIso()
): BusinessDaysInput {
  return {
    startDate: today,
    endDate: today,
    includeEndDate: true,
    mode: 'exclude-weekends',
    holidays: [''],
    holidaysOpen: false,
    detailsOpen: true,
  };
}

export function createBlankInput(
  today = localTodayIso()
): BusinessDaysInput {
  return {
    startDate: '',
    endDate: '',
    includeEndDate: false,
    mode: 'exclude-weekends',
    holidays: [''],
    holidaysOpen: false,
    detailsOpen: true,
  };
}
