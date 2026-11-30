/**
 * Meeting Cost Calculator — labor + prep + expenses (denomination currency, No FX).
 */

import type { SupportedCurrency } from '@/tools/shared/currency';

export type MeetingType = 'oneTime' | 'recurring';
export type SalaryMode = 'average' | 'individual';
export type SalaryPeriod = 'hourly' | 'daily' | 'weekly' | 'monthly' | 'annual';
export type DurationUnit = 'minutes' | 'hours';
export type PrepMode = 'organizer' | 'allAttendees' | 'custom';
export type ExpenseMode = 'total' | 'detailed';
export type RecurrenceMode = 'weekly' | 'monthly' | 'yearly' | 'custom';

export const MONEY_CURRENCIES: readonly SupportedCurrency[] = [
  'USD',
  'PKR',
  'EUR',
  'GBP',
  'INR',
];

export const MEETING_TYPE_LABELS: Record<MeetingType, string> = {
  oneTime: 'One-time meeting',
  recurring: 'Recurring meeting',
};

export const SALARY_MODE_LABELS: Record<SalaryMode, string> = {
  average: 'Average',
  individual: 'Individual setting',
};

export const SALARY_PERIOD_LABELS: Record<SalaryPeriod, string> = {
  hourly: 'Hour',
  daily: 'Day',
  weekly: 'Week',
  monthly: 'Month',
  annual: 'Year',
};

export const DURATION_UNIT_LABELS: Record<DurationUnit, string> = {
  minutes: 'Minutes',
  hours: 'Hours',
};

export const PREP_MODE_LABELS: Record<PrepMode, string> = {
  organizer: 'Organizer preparation',
  allAttendees: 'All-attendee preparation',
  custom: 'Custom preparation count',
};

export const EXPENSE_MODE_LABELS: Record<ExpenseMode, string> = {
  total: 'One total amount',
  detailed: 'Detailed breakdown',
};

export const RECURRENCE_LABELS: Record<RecurrenceMode, string> = {
  weekly: 'Weekly',
  monthly: 'Monthly (annualized ÷12)',
  yearly: 'Yearly',
  custom: 'Custom meeting count',
};

export interface AttendeeRow {
  id: string;
  label: string;
  salary: string;
  period: SalaryPeriod;
}

export interface ExpenseRow {
  id: string;
  label: string;
  amount: string;
}

export interface MeetingCostInput {
  meetingType: MeetingType;
  salaryMode: SalaryMode;
  currency: SupportedCurrency;
  averageSalary: string;
  averagePeriod: SalaryPeriod;
  attendeeCount: string;
  attendees: AttendeeRow[];
  durationValue: string;
  durationUnit: DurationUnit;
  hoursPerDay: string;
  daysPerWeek: string;
  weeksPerYear: string;
  prepMode: PrepMode;
  prepValue: string;
  prepUnit: DurationUnit;
  organizerSalary: string;
  organizerPeriod: SalaryPeriod;
  customPrepCount: string;
  expenseMode: ExpenseMode;
  supplementaryTotal: string;
  expenses: ExpenseRow[];
  recurrenceMode: RecurrenceMode;
  meetingsPerWeek: string;
  meetingsPerYear: string;
  customMeetingCount: string;
  showCompare: boolean;
  compareOriginal: string;
  compareNew: string;
  showEfficiency: boolean;
  plannedDurationMin: string;
  actualDurationMin: string;
  plannedAttendees: string;
  actualAttendees: string;
  efficiencyHourly: string;
}

export interface MeetingCostResult {
  meetingType: MeetingType;
  salaryMode: SalaryMode;
  currency: SupportedCurrency;
  attendeeCount: number;
  meetingHours: number;
  meetingMinutes: number;
  combinedHourlyRate: number;
  averageHourlyRate: number;
  laborCost: number;
  preparationCost: number;
  additionalCost: number;
  totalCost: number;
  costPerAttendee: number | null;
  costPerMinute: number | null;
  attendeeHours: number;
  perAttendeeCosts: { id: string; label: string; hourly: number; cost: number }[];
  weeklyCost: number | null;
  monthlyCost: number | null;
  annualCost: number | null;
  periodCost: number | null;
  meetingsInPeriod: number | null;
  compare: { savings: number; percent: number | null } | null;
  efficiency: {
    plannedLabor: number;
    actualLabor: number;
    extraCost: number;
    plannedHours: number;
    actualHours: number;
  } | null;
  annualWorkingHours: number;
}

export type MeetingCostFieldErrors = Partial<
  Record<string, string> & { form?: string }
>;

let attendeeSeq = 1;
let expenseSeq = 1;

export function createAttendeeRow(
  partial?: Partial<AttendeeRow>
): AttendeeRow {
  const id = `a${attendeeSeq++}`;
  return {
    id,
    label: partial?.label ?? `Attendee ${id.slice(1)}`,
    salary: partial?.salary ?? '20',
    period: partial?.period ?? 'hourly',
  };
}

export function createExpenseRow(
  label = 'Other',
  amount = '0'
): ExpenseRow {
  return { id: `e${expenseSeq++}`, label, amount };
}

export function createEmptyInput(): MeetingCostInput {
  return {
    meetingType: 'oneTime',
    salaryMode: 'average',
    currency: 'USD',
    averageSalary: '24',
    averagePeriod: 'hourly',
    attendeeCount: '10',
    attendees: [
      createAttendeeRow({ label: 'Attendee 1', salary: '20' }),
      createAttendeeRow({ label: 'Attendee 2', salary: '30' }),
      createAttendeeRow({ label: 'Attendee 3', salary: '40' }),
      createAttendeeRow({ label: 'Attendee 4', salary: '50' }),
    ],
    durationValue: '30',
    durationUnit: 'minutes',
    hoursPerDay: '8',
    daysPerWeek: '5',
    weeksPerYear: '52',
    prepMode: 'organizer',
    prepValue: '0',
    prepUnit: 'minutes',
    organizerSalary: '30',
    organizerPeriod: 'hourly',
    customPrepCount: '1',
    expenseMode: 'total',
    supplementaryTotal: '0',
    expenses: [
      createExpenseRow('Meeting room rental', '0'),
      createExpenseRow('Catering', '0'),
      createExpenseRow('Software / video', '0'),
    ],
    recurrenceMode: 'weekly',
    meetingsPerWeek: '3',
    meetingsPerYear: '52',
    customMeetingCount: '12',
    showCompare: false,
    compareOriginal: '500',
    compareNew: '300',
    showEfficiency: false,
    plannedDurationMin: '30',
    actualDurationMin: '45',
    plannedAttendees: '8',
    actualAttendees: '8',
    efficiencyHourly: '25',
  };
}

export function createBlankInput(): MeetingCostInput {
  const base = createEmptyInput();
  return {
    ...base,
    averageSalary: '',
    attendeeCount: '',
    durationValue: '',
    prepValue: '0',
    supplementaryTotal: '0',
    showCompare: false,
    showEfficiency: false,
  };
}
