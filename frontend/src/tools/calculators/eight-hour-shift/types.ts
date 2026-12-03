/**
 * 8-Hour Shift Calculator — end time from start, duration, and breaks.
 * Distinguishes paid working hours from elapsed clock time; unpaid breaks extend end in paid-hours mode.
 */

export type ShiftCalculationMode =
  | 'paid-working-hours'
  | 'total-elapsed-duration';

export type BreakType = 'paid' | 'unpaid';
export type TimeFormat = '12-hour' | '24-hour';
export type DurationUnit = 'hours' | 'minutes';

export const MINUTES_PER_DAY = 1440;
export const WEEKDAY_KEYS = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
] as const;

export type WeekdayKey = (typeof WEEKDAY_KEYS)[number];

export const MODEL_NOTE =
  'Paid-working-hours mode: end = start + paid work + unpaid breaks (paid breaks stay inside paid work and do not extend the clock). Total-elapsed mode: elapsed = entered duration; paid work = elapsed − unpaid breaks. Times use integer minutes; clock display uses mod 1440 with a day offset. Not a labor-law compliance tool—break rules vary by jurisdiction.';

export const DISCLAIMER =
  'Scheduling estimator only. Overtime, mandatory breaks, and wage rules depend on your locality—check the applicable labor authority. This calculator does not account for DST wall-clock quirks unless you interpret dates carefully.';

export interface ShiftBreakRow {
  id: string;
  duration: string;
  unit: DurationUnit;
  type: BreakType;
}

export interface WeekdayScheduleRow {
  enabled: boolean;
  startHour: string;
  startMinute: string;
  startPeriod: 'AM' | 'PM';
  durationHours: string;
  durationMinutes: string;
  unpaidBreakMinutes: string;
}

export interface EightHourShiftInput {
  detailsOpen: boolean;
  modeOpen: boolean;
  breaksOpen: boolean;
  weeklyOpen: boolean;
  advancedOpen: boolean;

  startHour: string;
  startMinute: string;
  startPeriod: 'AM' | 'PM';
  startDate: string;

  durationAmount: string;
  durationUnit: DurationUnit;
  /** Extra minutes when duration is entered mainly in hours (simple UI). */
  durationExtraMinutes: string;

  simpleBreakAmount: string;
  simpleBreakUnit: DurationUnit;
  useMultipleBreaks: boolean;
  breaks: ShiftBreakRow[];

  calculationMode: ShiftCalculationMode;
  timeFormat: TimeFormat;

  includeWeekly: boolean;
  workdaysPerWeek: string;
  weekdays: Record<WeekdayKey, WeekdayScheduleRow>;
}

export interface EightHourShiftResult {
  startTimeLabel: string;
  endTimeLabel: string;
  startDate: string | null;
  endDate: string | null;
  dayOffset: number;
  paidWorkingMinutes: number;
  unpaidBreakMinutes: number;
  paidBreakMinutes: number;
  totalBreakMinutes: number;
  totalElapsedMinutes: number;
  calculationMode: ShiftCalculationMode;
  weeklyPaidMinutes: number | null;
  weeklyUnpaidBreakMinutes: number | null;
  weeklyElapsedMinutes: number | null;
  averageDailyPaidMinutes: number | null;
  monthlyPaidMinutes: number | null;
  recommendations: string[];
  modelNote: string;
  disclaimer: string;
}

export type EightHourShiftFieldErrors = Partial<
  Record<keyof EightHourShiftInput | 'form' | 'breaks' | 'weekdays', string>
>;

function defaultWeekday(
  enabled: boolean,
  hour = '9',
  period: 'AM' | 'PM' = 'AM'
): WeekdayScheduleRow {
  return {
    enabled,
    startHour: hour,
    startMinute: '00',
    startPeriod: period,
    durationHours: '8',
    durationMinutes: '0',
    unpaidBreakMinutes: '30',
  };
}

export function createEmptyInput(): EightHourShiftInput {
  return {
    detailsOpen: true,
    modeOpen: true,
    breaksOpen: false,
    weeklyOpen: false,
    advancedOpen: false,

    startHour: '9',
    startMinute: '00',
    startPeriod: 'AM',
    startDate: '',

    durationAmount: '8',
    durationUnit: 'hours',
    durationExtraMinutes: '0',

    simpleBreakAmount: '0',
    simpleBreakUnit: 'minutes',
    useMultipleBreaks: false,
    breaks: [
      {
        id: 'break-1',
        duration: '30',
        unit: 'minutes',
        type: 'unpaid',
      },
    ],

    calculationMode: 'paid-working-hours',
    timeFormat: '12-hour',

    includeWeekly: false,
    workdaysPerWeek: '5',
    weekdays: {
      monday: defaultWeekday(true),
      tuesday: defaultWeekday(true),
      wednesday: defaultWeekday(true),
      thursday: defaultWeekday(true),
      friday: defaultWeekday(true),
      saturday: defaultWeekday(false),
      sunday: defaultWeekday(false),
    },
  };
}

export function createBlankInput(): EightHourShiftInput {
  const e = createEmptyInput();
  return {
    ...e,
    startHour: '',
    startMinute: '',
    durationAmount: '',
    durationExtraMinutes: '',
    simpleBreakAmount: '',
    workdaysPerWeek: '',
    breaks: e.breaks.map((b) => ({ ...b, duration: '' })),
  };
}
