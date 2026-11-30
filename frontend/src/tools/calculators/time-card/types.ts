/**
 * Time Card Calculator — minute-based weekly timesheet + optional payroll.
 * Overtime defaults are illustrative, not jurisdiction-specific legal advice.
 */

import type { SupportedCurrency } from '@/tools/shared/currency';

export type WorkDay =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

export type BreakMode = 'same' | 'varies';
export type ClockFormat = '12h' | '24h';
export type PayPeriod = 'weekly' | 'biweekly';
export type OvertimeMode = 'weekly' | 'daily' | 'combined';

export const WORK_DAYS: readonly WorkDay[] = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
] as const;

export const WEEKDAY_LABEL: Record<WorkDay, string> = {
  monday: 'Monday',
  tuesday: 'Tuesday',
  wednesday: 'Wednesday',
  thursday: 'Thursday',
  friday: 'Friday',
  saturday: 'Saturday',
  sunday: 'Sunday',
};

export interface WorkShiftInput {
  id: string;
  startTime: string; // HH:MM 24h
  endTime: string;
  endsNextDay: boolean;
  unpaidBreakMinutes: string;
}

export interface DayCardInput {
  day: WorkDay;
  enabled: boolean;
  shifts: WorkShiftInput[];
}

export interface TimeCardInput {
  workingWeekends: boolean;
  breakMode: BreakMode;
  sharedBreakMinutes: string;
  clockFormat: ClockFormat;
  showMultipleShifts: boolean;
  payOpen: boolean;
  payEnabled: boolean;
  hourlyRate: string;
  currency: SupportedCurrency;
  overtimeEnabled: boolean;
  overtimeMode: OvertimeMode;
  weeklyThresholdHours: string;
  dailyThresholdHours: string;
  overtimeMultiplier: string;
  doubleTimeEnabled: boolean;
  doubleTimeThresholdHours: string;
  doubleTimeMultiplier: string;
  payPeriod: PayPeriod;
  days: DayCardInput[];
  /** Optional converter utility fields */
  convertMinutes: string;
  convertDecimalHours: string;
}

export interface ShiftResult {
  id: string;
  grossMinutes: number;
  breakMinutes: number;
  paidMinutes: number;
  overnight: boolean;
  error?: string;
}

export interface DayResult {
  day: WorkDay;
  enabled: boolean;
  label: string;
  grossMinutes: number;
  breakMinutes: number;
  paidMinutes: number;
  decimalHours: number;
  dailyOvertimeMinutes: number;
  shifts: ShiftResult[];
  error?: string;
}

export interface TimeCardResult {
  days: DayResult[];
  totalGrossMinutes: number;
  totalBreakMinutes: number;
  totalPaidMinutes: number;
  decimalHours: number;
  regularMinutes: number;
  overtimeMinutes: number;
  doubleTimeMinutes: number;
  regularPay: number | null;
  overtimePay: number | null;
  doubleTimePay: number | null;
  totalGrossPay: number | null;
  currency: SupportedCurrency;
  payPeriod: PayPeriod;
  weekCount: number;
  /** Per-week paid minutes before period multiply (for biweekly identical weeks). */
  paidMinutesPerWeek: number;
  overtimeMode: OvertimeMode;
  overtimeEnabled: boolean;
  weeklyThresholdMinutes: number;
  dailyThresholdMinutes: number | null;
  overtimeMultiplier: number;
  doubleTimeMultiplier: number;
  explanation: string;
  modelNote: string;
}

export type TimeCardFieldErrors = {
  form?: string;
  sharedBreakMinutes?: string;
  hourlyRate?: string;
  weeklyThresholdHours?: string;
  dailyThresholdHours?: string;
  overtimeMultiplier?: string;
  doubleTimeThresholdHours?: string;
  doubleTimeMultiplier?: string;
  days?: Partial<Record<WorkDay, string>>;
};

export const MODEL_NOTE =
  'Timesheet totals use integer minutes (clock-out − clock-in − unpaid break). Overnight shifts add 24h when end is before start or Ends next day is checked. Overtime thresholds and multipliers are user-configurable estimates—not legal entitlements for any jurisdiction.';

function newShiftId(): string {
  return `s-${Math.random().toString(36).slice(2, 9)}`;
}

export function createDefaultShift(
  breakMinutes = '60'
): WorkShiftInput {
  return {
    id: newShiftId(),
    startTime: '09:00',
    endTime: '17:00',
    endsNextDay: false,
    unpaidBreakMinutes: breakMinutes,
  };
}

export function createEmptyDay(day: WorkDay, enabled: boolean): DayCardInput {
  return {
    day,
    enabled,
    shifts: [createDefaultShift('60')],
  };
}

export function createEmptyInput(): TimeCardInput {
  return {
    workingWeekends: false,
    breakMode: 'same',
    sharedBreakMinutes: '60',
    clockFormat: '12h',
    showMultipleShifts: false,
    payOpen: false,
    payEnabled: false,
    hourlyRate: '20',
    currency: 'USD',
    overtimeEnabled: true,
    overtimeMode: 'weekly',
    weeklyThresholdHours: '40',
    dailyThresholdHours: '8',
    overtimeMultiplier: '1.5',
    doubleTimeEnabled: false,
    doubleTimeThresholdHours: '12',
    doubleTimeMultiplier: '2',
    payPeriod: 'weekly',
    days: WORK_DAYS.map((day) =>
      createEmptyDay(
        day,
        day !== 'saturday' && day !== 'sunday'
      )
    ),
    convertMinutes: '',
    convertDecimalHours: '',
  };
}

export function createBlankInput(): TimeCardInput {
  const blank = createEmptyInput();
  return {
    ...blank,
    sharedBreakMinutes: '',
    hourlyRate: '',
    weeklyThresholdHours: '',
    dailyThresholdHours: '',
    overtimeMultiplier: '',
    doubleTimeThresholdHours: '',
    doubleTimeMultiplier: '',
    payEnabled: false,
    days: WORK_DAYS.map((day) => ({
      day,
      enabled: day !== 'saturday' && day !== 'sunday',
      shifts: [
        {
          id: newShiftId(),
          startTime: '',
          endTime: '',
          endsNextDay: false,
          unpaidBreakMinutes: '',
        },
      ],
    })),
    convertMinutes: '',
    convertDecimalHours: '',
  };
}

export type ExamplePreset = {
  id: string;
  label: string;
  patch: Partial<TimeCardInput>;
};

export const EXAMPLE_PRESETS: readonly ExamplePreset[] = [
  {
    id: 'ex1',
    label: 'Standard 9–5 + 1h lunch',
    patch: {},
  },
  {
    id: 'ex2',
    label: 'Overnight shift',
    patch: {
      workingWeekends: false,
      days: WORK_DAYS.map((day) => ({
        day,
        enabled: day === 'monday',
        shifts: [
          {
            id: 'overnight',
            startTime: '22:00',
            endTime: '06:00',
            endsNextDay: true,
            unpaidBreakMinutes: '30',
          },
        ],
      })),
    },
  },
  {
    id: 'ex3',
    label: '46h week @ $20 OT',
    patch: {
      payOpen: true,
      payEnabled: true,
      hourlyRate: '20',
      overtimeEnabled: true,
      overtimeMode: 'weekly',
      weeklyThresholdHours: '40',
      overtimeMultiplier: '1.5',
      sharedBreakMinutes: '0',
      breakMode: 'same',
      days: WORK_DAYS.map((day) => {
        const weekday = day !== 'saturday' && day !== 'sunday';
        // 09:00–18:12 ≈ 9.2h × 5 = 46h with 0 break
        return {
          day,
          enabled: weekday,
          shifts: [
            {
              id: `long-${day}`,
              startTime: '08:00',
              endTime: '17:12',
              endsNextDay: false,
              unpaidBreakMinutes: '0',
            },
          ],
        };
      }),
    },
  },
];
