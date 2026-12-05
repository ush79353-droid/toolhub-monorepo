/** Sleep Debt Calculator — weekly deficit vs desired sleep (educational). */

export type DurationUnit = 'hours' | 'minutes';

export const WEEKDAYS = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
] as const;

export type Weekday = (typeof WEEKDAYS)[number];

export const WEEKDAY_LABELS: Record<Weekday, string> = {
  monday: 'Monday',
  tuesday: 'Tuesday',
  wednesday: 'Wednesday',
  thursday: 'Thursday',
  friday: 'Friday',
  saturday: 'Saturday',
  sunday: 'Sunday',
};

export interface SleepDebtInput {
  days: Record<Weekday, string>;
  dayUnit: DurationUnit;
  desiredSleep: string;
  desiredUnit: DurationUnit;
  bedtime: string;
  wakeTime: string;
}

export interface SleepDebtResult {
  hasWeeklyData: boolean;
  averageHoursPerDay: number;
  weeklyActualHours: number;
  weeklyRequiredHours: number;
  sleepDebtHours: number;
  isSurplus: boolean;
  helperHours: number | null;
  disclaimer: string;
}

export type SleepDebtFieldErrors = {
  form?: string;
  desiredSleep?: string;
  bedtime?: string;
  wakeTime?: string;
} & Partial<Record<Weekday, string>>;

export function createDefaultInput(): SleepDebtInput {
  return {
    days: {
      monday: '',
      tuesday: '',
      wednesday: '',
      thursday: '',
      friday: '',
      saturday: '',
      sunday: '',
    },
    dayUnit: 'hours',
    desiredSleep: '7.5',
    desiredUnit: 'hours',
    bedtime: '',
    wakeTime: '',
  };
}

export function createEmptyInput(): SleepDebtInput {
  return createDefaultInput();
}

export function inputsEqual(a: SleepDebtInput, b: SleepDebtInput): boolean {
  if (
    a.dayUnit !== b.dayUnit ||
    a.desiredSleep !== b.desiredSleep ||
    a.desiredUnit !== b.desiredUnit ||
    a.bedtime !== b.bedtime ||
    a.wakeTime !== b.wakeTime
  ) {
    return false;
  }
  return WEEKDAYS.every((d) => a.days[d] === b.days[d]);
}

/** Convert duration field between hours and minutes without changing quantity. */
export function convertDurationDisplay(
  raw: string,
  from: DurationUnit,
  to: DurationUnit,
): string {
  if (from === to) return raw;
  const trimmed = raw.trim();
  if (!trimmed) return '';
  const n = Number(trimmed);
  if (!Number.isFinite(n)) return raw;
  if (from === 'hours' && to === 'minutes') {
    return String(Math.round(n * 60 * 1000) / 1000);
  }
  return String(Math.round((n / 60) * 1000) / 1000);
}
