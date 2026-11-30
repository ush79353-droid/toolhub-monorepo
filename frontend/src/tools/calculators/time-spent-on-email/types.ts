/**
 * Time Spent on Email Calculator — activity → daily/weekly/annual/career projections.
 * Optional monetary value is denomination-only (No FX).
 */

import type { SupportedCurrency } from '@/tools/shared/currency';

export type TimeUnit = 'seconds' | 'minutes';
export type SavingsMode = 'percent' | 'minutesDaily' | 'hoursWeekly';

export const TIME_UNIT_LABELS: Record<TimeUnit, string> = {
  seconds: 'Seconds',
  minutes: 'Minutes',
};

export const SAVINGS_MODE_LABELS: Record<SavingsMode, string> = {
  percent: 'Percent reduction',
  minutesDaily: 'Minutes saved daily',
  hoursWeekly: 'Hours saved weekly',
};

export const MONEY_CURRENCIES: readonly SupportedCurrency[] = [
  'USD',
  'PKR',
  'EUR',
  'GBP',
  'INR',
];

export interface TimeSpentOnEmailInput {
  emailsReceived: string;
  /** Percent of received emails that are read (0–100). */
  percentRead: string;
  checksPerDay: string;
  readTime: string;
  readUnit: TimeUnit;
  repliesPerDay: string;
  replyTime: string;
  replyUnit: TimeUnit;
  newEmailsPerDay: string;
  newEmailTime: string;
  newEmailUnit: TimeUnit;
  checkOverhead: string;
  checkOverheadUnit: TimeUnit;
  workDaysPerWeek: string;
  workWeeksPerYear: string;
  workHoursPerDay: string;
  currentAge: string;
  retirementAge: string;
  emailStartAge: string;
  lifeExpectancy: string;
  showSavings: boolean;
  savingsMode: SavingsMode;
  savingsValue: string;
  showMoney: boolean;
  hourlyRate: string;
  currency: SupportedCurrency;
  showComparisons: boolean;
  pagesPerHour: string;
  bookPages: string;
  exerciseMinutes: string;
  courseHours: string;
  movieMinutes: string;
  showScenarios: boolean;
  scenarioFewerChecks: boolean;
  scenarioFasterRead: boolean;
  scenarioFewerEmails: boolean;
  fewerEmailsPercent: string;
  scenarioTemplates: boolean;
  templateWriteReducePercent: string;
  showAdvancedSchedule: boolean;
}

export interface EmailBreakdownMinutes {
  reading: number;
  replies: number;
  newEmails: number;
  checking: number;
  total: number;
}

export interface TimeSpentOnEmailResult {
  emailsRead: number;
  emailsReceived: number;
  percentRead: number;
  breakdown: EmailBreakdownMinutes;
  dailyMinutes: number;
  dailyHours: number;
  weeklyHours: number;
  annualHours: number;
  equivalentWorkdays: number;
  equivalentWorkweeks: number;
  workdayPercent: number;
  remainingWorkPercent: number;
  exceedsWorkday: boolean;
  careerYears: number | null;
  careerHours: number | null;
  careerWorkdays: number | null;
  lifetimeYears: number | null;
  lifetimeHours: number | null;
  savingsDailyMinutes: number;
  savingsWeeklyHours: number;
  savingsAnnualHours: number;
  savingsWorkdays: number;
  improvedDailyMinutes: number;
  annualEmailValue: number | null;
  annualSavingsValue: number | null;
  currency: SupportedCurrency;
  comparisons: {
    books: number | null;
    exerciseSessions: number | null;
    courses: number | null;
    familyHours: number;
    movies: number | null;
  };
  scenario: {
    projectedDailyMinutes: number;
    dailySavedMinutes: number;
    annualSavedHours: number;
    percentReduction: number;
  } | null;
  explanation: string;
  formulaSteps: string[];
  warnings: string[];
}

export type TimeSpentOnEmailFieldErrors = {
  form?: string;
  emailsReceived?: string;
  percentRead?: string;
  checksPerDay?: string;
  readTime?: string;
  repliesPerDay?: string;
  replyTime?: string;
  newEmailsPerDay?: string;
  newEmailTime?: string;
  checkOverhead?: string;
  workDaysPerWeek?: string;
  workWeeksPerYear?: string;
  workHoursPerDay?: string;
  currentAge?: string;
  retirementAge?: string;
  emailStartAge?: string;
  lifeExpectancy?: string;
  savingsValue?: string;
  hourlyRate?: string;
  pagesPerHour?: string;
  bookPages?: string;
  exerciseMinutes?: string;
  courseHours?: string;
  movieMinutes?: string;
  fewerEmailsPercent?: string;
  templateWriteReducePercent?: string;
};

export function createEmptyInput(): TimeSpentOnEmailInput {
  return {
    emailsReceived: '60',
    percentRead: '100',
    checksPerDay: '15',
    readTime: '45',
    readUnit: 'seconds',
    repliesPerDay: '20',
    replyTime: '3',
    replyUnit: 'minutes',
    newEmailsPerDay: '10',
    newEmailTime: '4',
    newEmailUnit: 'minutes',
    checkOverhead: '20',
    checkOverheadUnit: 'seconds',
    workDaysPerWeek: '5',
    workWeeksPerYear: '48',
    workHoursPerDay: '8',
    currentAge: '',
    retirementAge: '',
    emailStartAge: '',
    lifeExpectancy: '',
    showSavings: true,
    savingsMode: 'percent',
    savingsValue: '20',
    showMoney: false,
    hourlyRate: '25',
    currency: 'USD',
    showComparisons: false,
    pagesPerHour: '40',
    bookPages: '300',
    exerciseMinutes: '30',
    courseHours: '20',
    movieMinutes: '120',
    showScenarios: false,
    scenarioFewerChecks: false,
    scenarioFasterRead: false,
    scenarioFewerEmails: false,
    fewerEmailsPercent: '20',
    scenarioTemplates: false,
    templateWriteReducePercent: '25',
    showAdvancedSchedule: false,
  };
}

export function createBlankInput(): TimeSpentOnEmailInput {
  return {
    ...createEmptyInput(),
    emailsReceived: '',
    percentRead: '',
    checksPerDay: '',
    readTime: '',
    repliesPerDay: '',
    replyTime: '',
    newEmailsPerDay: '',
    newEmailTime: '',
    checkOverhead: '',
    workDaysPerWeek: '',
    workWeeksPerYear: '',
    workHoursPerDay: '',
    currentAge: '',
    retirementAge: '',
    savingsValue: '',
    hourlyRate: '',
  };
}
