/**
 * Lead Time Calculator — manufacturing, order, and supply-chain modes.
 * Elapsed-time conversions use 24h days / 7d weeks. Business days use a work calendar.
 */

export type CalcMode = 'manufacturing' | 'order' | 'supply';
export type TimeUnit = 'seconds' | 'minutes' | 'hours' | 'days' | 'weeks';
export type DayMode = 'calendar' | 'business';
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6; // Sun–Sat

export const CALC_MODE_LABELS: Record<CalcMode, string> = {
  manufacturing: 'Manufacturing Lead Time',
  order: 'Order Lead Time',
  supply: 'Supply Chain Lead Time',
};

export const TIME_UNIT_LABELS: Record<TimeUnit, string> = {
  seconds: 'Seconds',
  minutes: 'Minutes',
  hours: 'Hours',
  days: 'Days',
  weeks: 'Weeks',
};

export const DAY_MODE_LABELS: Record<DayMode, string> = {
  calendar: 'Calendar days',
  business: 'Business days',
};

export const DEFAULT_WEEKEND: readonly Weekday[] = [0, 6]; // Sun, Sat

export interface StageInput {
  value: string;
  unit: TimeUnit;
  enabled: boolean;
}

export interface LeadTimeInput {
  mode: CalcMode;
  /** Manufacturing */
  preProduction: StageInput;
  production: StageInput;
  postProduction: StageInput;
  resultUnit: TimeUnit;
  /** Order */
  orderDate: string;
  receiptDate: string;
  orderDayMode: DayMode;
  /** Supply chain */
  supplier: StageInput;
  procurement: StageInput;
  manufacturing: StageInput;
  shipping: StageInput;
  customs: StageInput;
  receiving: StageInput;
  includeCustoms: boolean;
  includeReceiving: boolean;
  /** Shared calendar tools */
  showCompletion: boolean;
  startDate: string;
  completionLeadValue: string;
  completionLeadUnit: TimeUnit;
  completionDayMode: DayMode;
  showReverse: boolean;
  targetDate: string;
  reverseLeadValue: string;
  reverseLeadUnit: TimeUnit;
  reverseDayMode: DayMode;
  showCompare: boolean;
  originalLead: string;
  originalUnit: TimeUnit;
  newLead: string;
  newUnit: TimeUnit;
  weekendDays: Weekday[];
  holidaysCsv: string;
}

export interface StageBreakdown {
  key: string;
  label: string;
  seconds: number;
  displayValue: number;
  displayUnit: TimeUnit;
  percent: number;
}

export interface LeadTimeResult {
  mode: CalcMode;
  totalSeconds: number;
  totalInResultUnit: number;
  resultUnit: TimeUnit;
  equivalents: {
    seconds: number;
    minutes: number;
    hours: number;
    days: number;
    weeks: number;
  };
  stages: StageBreakdown[];
  largestStage: string | null;
  explanation: string;
  orderCalendarDays: number | null;
  orderBusinessDays: number | null;
  completionDate: string | null;
  reverseStartDate: string | null;
  compare: {
    originalSeconds: number;
    newSeconds: number;
    savedSeconds: number;
    reductionPercent: number | null;
  } | null;
}

export type LeadTimeFieldErrors = Partial<
  Record<string, string> & { form?: string }
>;

function stage(value: string, unit: TimeUnit = 'days'): StageInput {
  return { value, unit, enabled: true };
}

export function todayIsoLocal(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyInput(now = new Date()): LeadTimeInput {
  const today = todayIsoLocal(now);
  return {
    mode: 'manufacturing',
    preProduction: stage('3', 'days'),
    production: stage('8', 'days'),
    postProduction: stage('2', 'days'),
    resultUnit: 'days',
    orderDate: '2026-12-01',
    receiptDate: '2026-12-11',
    orderDayMode: 'calendar',
    supplier: stage('2', 'days'),
    procurement: stage('3', 'days'),
    manufacturing: stage('7', 'days'),
    shipping: stage('4', 'days'),
    customs: stage('2', 'days'),
    receiving: stage('1', 'days'),
    includeCustoms: true,
    includeReceiving: true,
    showCompletion: false,
    startDate: today,
    completionLeadValue: '10',
    completionLeadUnit: 'days',
    completionDayMode: 'calendar',
    showReverse: false,
    targetDate: '2026-12-20',
    reverseLeadValue: '10',
    reverseLeadUnit: 'days',
    reverseDayMode: 'calendar',
    showCompare: false,
    originalLead: '20',
    originalUnit: 'days',
    newLead: '15',
    newUnit: 'days',
    weekendDays: [...DEFAULT_WEEKEND],
    holidaysCsv: '',
  };
}

export function createBlankInput(now = new Date()): LeadTimeInput {
  const base = createEmptyInput(now);
  return {
    ...base,
    preProduction: stage('', 'days'),
    production: stage('', 'days'),
    postProduction: stage('', 'days'),
    supplier: stage('', 'days'),
    procurement: stage('', 'days'),
    manufacturing: stage('', 'days'),
    shipping: stage('', 'days'),
    customs: stage('', 'days'),
    receiving: stage('', 'days'),
    showCompletion: false,
    showReverse: false,
    showCompare: false,
  };
}
