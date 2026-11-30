/**
 * Deadline Calculator — modes, counting conventions, weekends/holidays.
 * Custom holidays only (no invented jurisdiction calendars).
 */

export type CalcMode = 'deadline' | 'daysBetween' | 'findStart';
export type DurationUnit = 'days' | 'weeks' | 'months' | 'years';
export type DayType = 'calendar' | 'business';
export type Direction = 'before' | 'after';
export type Adjustment = 'none' | 'next' | 'previous';

/** JS getUTCDay(): 0=Sun … 6=Sat */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export const CALC_MODE_LABELS: Record<CalcMode, string> = {
  deadline: 'Calculate deadline',
  daysBetween: 'Days between dates',
  findStart: 'Find start date',
};

export const DURATION_UNIT_LABELS: Record<DurationUnit, string> = {
  days: 'Days',
  weeks: 'Weeks',
  months: 'Months',
  years: 'Years',
};

export const DAY_TYPE_LABELS: Record<DayType, string> = {
  calendar: 'Calendar days',
  business: 'Business days',
};

export const DIRECTION_LABELS: Record<Direction, string> = {
  after: 'After',
  before: 'Before',
};

export const ADJUSTMENT_LABELS: Record<Adjustment, string> = {
  none: 'No adjustment',
  next: 'Next business day',
  previous: 'Previous business day',
};

export const WEEKDAY_LABELS: Record<Weekday, string> = {
  0: 'Sun',
  1: 'Mon',
  2: 'Tue',
  3: 'Wed',
  4: 'Thu',
  5: 'Fri',
  6: 'Sat',
};

export const DEFAULT_WEEKEND: readonly Weekday[] = [0, 6];

export interface DeadlineInput {
  calcMode: CalcMode;
  startDate: string;
  endDate: string;
  duration: string;
  unit: DurationUnit;
  dayType: DayType;
  direction: Direction;
  includeStart: boolean;
  weekendDays: Weekday[];
  customHolidays: string[];
  holidayDraft: string;
  adjustment: Adjustment;
  showAdvanced: boolean;
  showBreakdown: boolean;
  showCalendar: boolean;
  /** YYYY-MM for calendar panel navigation */
  calendarMonth: string;
}

export interface BreakdownDay {
  iso: string;
  label: string;
  kind: 'counted' | 'weekend' | 'holiday' | 'start' | 'skipped';
  countIndex: number | null;
}

export type DeadlineStatus = 'upcoming' | 'today' | 'passed';

export interface DeadlineResult {
  calcMode: CalcMode;
  dayType: DayType;
  direction: Direction;
  includeStart: boolean;
  unit: DurationUnit;
  durationValue: number;
  startDateIso: string;
  endDateIso: string | null;
  /** Primary answer date (deadline or found start) */
  resultDateIso: string;
  resultDateDisplay: string;
  unadjustedDateIso: string;
  unadjustedDateDisplay: string;
  adjusted: boolean;
  adjustment: Adjustment;
  calendarDays: number | null;
  businessDays: number | null;
  weeksWhole: number | null;
  weeksRemainderDays: number | null;
  countdownDays: number | null;
  countdownWeeks: number | null;
  status: DeadlineStatus | null;
  warnWithin30: boolean;
  warnWithin7: boolean;
  warnWithin1: boolean;
  breakdown: BreakdownDay[];
  conventionNote: string;
  explanation: string;
  formulaSteps: string[];
  warnings: string[];
  legalNotice: string;
}

export type DeadlineFieldErrors = {
  form?: string;
  startDate?: string;
  endDate?: string;
  duration?: string;
  weekendDays?: string;
  customHolidays?: string;
};

export function todayIsoLocal(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function monthKeyFromIso(iso: string): string {
  return iso.slice(0, 7);
}

export function createEmptyInput(now = new Date()): DeadlineInput {
  const today = todayIsoLocal(now);
  return {
    calcMode: 'deadline',
    startDate: today,
    endDate: '',
    duration: '30',
    unit: 'days',
    dayType: 'calendar',
    direction: 'after',
    includeStart: false,
    weekendDays: [...DEFAULT_WEEKEND],
    customHolidays: [],
    holidayDraft: '',
    adjustment: 'none',
    showAdvanced: false,
    showBreakdown: false,
    showCalendar: true,
    calendarMonth: monthKeyFromIso(today),
  };
}

export function createBlankInput(now = new Date()): DeadlineInput {
  return {
    ...createEmptyInput(now),
    startDate: '',
    endDate: '',
    duration: '',
    customHolidays: [],
    holidayDraft: '',
  };
}
