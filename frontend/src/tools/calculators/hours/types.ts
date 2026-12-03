/**
 * Hours Calculator — five modes: add, convert, between, weekly, timer.
 * Primary unit: integer minutes from midnight / elapsed minutes.
 */

export type HoursMode =
  | 'add'
  | 'convert'
  | 'between'
  | 'weekly'
  | 'timer';

export type ConvertUnit =
  | 'hours'
  | 'minutes'
  | 'seconds'
  | 'days'
  | 'hours-minutes';

export const MODE_OPTIONS: readonly {
  value: HoursMode;
  label: string;
}[] = [
  { value: 'add', label: 'Add hours' },
  { value: 'convert', label: 'Convert hours' },
  { value: 'between', label: 'Find the hours between two times' },
  { value: 'weekly', label: 'Find weekly working hours' },
  { value: 'timer', label: 'Find my time using a timer' },
];

export const CONVERT_UNITS: readonly {
  value: ConvertUnit;
  label: string;
}[] = [
  { value: 'hours', label: 'Hours (decimal)' },
  { value: 'minutes', label: 'Minutes' },
  { value: 'seconds', label: 'Seconds' },
  { value: 'days', label: 'Days' },
  { value: 'hours-minutes', label: 'Hours + minutes' },
];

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

export const WEEKDAY_LABELS: Record<WeekdayKey, string> = {
  monday: 'Monday',
  tuesday: 'Tuesday',
  wednesday: 'Wednesday',
  thursday: 'Thursday',
  friday: 'Friday',
  saturday: 'Saturday',
  sunday: 'Sunday',
};

export interface DaySchedule {
  enabled: boolean;
  startTime: string;
  endTime: string;
  breakMinutes: string;
}

export interface HoursInput {
  mode: HoursMode;
  // add
  addStart: string;
  addHours: string;
  addMinutes: string;
  // convert
  convertAmount: string;
  convertHoursPart: string;
  convertMinutesPart: string;
  convertFrom: ConvertUnit;
  convertTo: ConvertUnit;
  // between
  betweenStart: string;
  betweenEnd: string;
  betweenOvernight: boolean;
  // weekly
  week: Record<WeekdayKey, DaySchedule>;
  // timer (UI-managed; kept for clear/reload)
  timerNote: string;
}

export interface DurationParts {
  totalMinutes: number;
  hours: number;
  minutes: number;
  decimalHours: number;
  label: string;
}

export interface HoursResult {
  mode: HoursMode;
  primaryLabel: string;
  secondaryLines: string[];
  duration?: DurationParts;
  addResultClock?: string;
  addDaysAhead?: number;
  convertValue?: string;
  weeklyDays?: { day: WeekdayKey; label: string; minutes: number }[];
  modelNote: string;
  disclaimer: string;
}

export type HoursFieldErrors = {
  form?: string;
  addStart?: string;
  addHours?: string;
  addMinutes?: string;
  convertAmount?: string;
  convertHoursPart?: string;
  convertMinutesPart?: string;
  betweenStart?: string;
  betweenEnd?: string;
  week?: string;
};

export const MODEL_NOTE =
  'Times use 24-hour HH:MM inputs. Durations are integer minutes. Overnight intervals treat end before start as next-day. Weekly totals subtract break minutes per enabled day.';

export const DISCLAIMER =
  'Educational time math only—not payroll, overtime law, or timesheet compliance advice. Rules vary by employer and jurisdiction.';

export function defaultDay(enabled: boolean): DaySchedule {
  return {
    enabled,
    startTime: '09:00',
    endTime: '17:00',
    breakMinutes: '60',
  };
}

export function createEmptyInput(): HoursInput {
  return {
    mode: 'between',
    addStart: '09:00',
    addHours: '1',
    addMinutes: '0',
    convertAmount: '1',
    convertHoursPart: '2',
    convertMinutesPart: '30',
    convertFrom: 'hours',
    convertTo: 'minutes',
    betweenStart: '09:00',
    betweenEnd: '17:30',
    betweenOvernight: true,
    week: {
      monday: defaultDay(true),
      tuesday: defaultDay(true),
      wednesday: defaultDay(true),
      thursday: defaultDay(true),
      friday: defaultDay(true),
      saturday: defaultDay(false),
      sunday: defaultDay(false),
    },
    timerNote: '',
  };
}

export function createBlankInput(): HoursInput {
  const blankDay = (): DaySchedule => ({
    enabled: false,
    startTime: '',
    endTime: '',
    breakMinutes: '0',
  });
  return {
    mode: 'between',
    addStart: '',
    addHours: '',
    addMinutes: '',
    convertAmount: '',
    convertHoursPart: '',
    convertMinutesPart: '',
    convertFrom: 'hours',
    convertTo: 'minutes',
    betweenStart: '',
    betweenEnd: '',
    betweenOvernight: true,
    week: {
      monday: blankDay(),
      tuesday: blankDay(),
      wednesday: blankDay(),
      thursday: blankDay(),
      friday: blankDay(),
      saturday: blankDay(),
      sunday: blankDay(),
    },
    timerNote: '',
  };
}
