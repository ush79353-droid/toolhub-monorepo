/**
 * Cycle Time Calculator — average time per completed unit from aggregate data.
 * Pace ratio is a custom indicator — not OEE.
 */

export type CalcMode = 'simple' | 'weekly';
export type SolveTarget = 'cycle' | 'time' | 'quantity';
export type TimeUnit = 'seconds' | 'minutes' | 'hours' | 'days' | 'weeks';

export const CALC_MODE_LABELS: Record<CalcMode, string> = {
  simple: 'Simple',
  weekly: 'Weekly',
};

export const SOLVE_TARGET_LABELS: Record<SolveTarget, string> = {
  cycle: 'Cycle time',
  time: 'Production time',
  quantity: 'Units produced',
};

export const TIME_UNIT_LABELS: Record<TimeUnit, string> = {
  seconds: 'Seconds',
  minutes: 'Minutes',
  hours: 'Hours',
  days: 'Days (24 h)',
  weeks: 'Weeks (7×24 h)',
};

export interface PeriodRow {
  id: string;
  name: string;
  time: string;
  timeUnit: TimeUnit;
  units: string;
}

export interface CycleTimeInput {
  calcMode: CalcMode;
  solveTarget: SolveTarget;
  productionTime: string;
  timeUnit: TimeUnit;
  unitsProduced: string;
  cycleTime: string;
  cycleUnit: TimeUnit;
  // Weekly
  workingDays: string;
  hoursPerDay: string;
  breakMinutes: string;
  downtimeMinutes: string;
  weeklyUnits: string;
  // Takt / capacity
  showTakt: boolean;
  taktAvailableTime: string;
  taktTimeUnit: TimeUnit;
  customerDemand: string;
  showCapacity: boolean;
  // Improvement
  showImprove: boolean;
  oldCycle: string;
  newCycle: string;
  improveUnit: TimeUnit;
  // Periods
  showPeriods: boolean;
  periods: PeriodRow[];
}

export interface CycleTimeBreakdown {
  netTimeMinutes: number;
  units: number;
  cycleMinutes: number;
  cycleSeconds: number;
  cycleDisplay: number;
  cycleDisplayUnit: TimeUnit;
  outputPerHour: number;
  capacityTheoretical: number | null;
  capacityComplete: number | null;
  capacityRemainderMinutes: number | null;
  taktMinutes: number | null;
  taktCompare: 'below' | 'above' | 'equal' | null;
  taktDiffMinutes: number | null;
  paceRatioPercent: number | null;
  requiredOutputPerHour: number | null;
  weekly: null | {
    scheduledMinutes: number;
    breakMinutes: number;
    downtimeMinutes: number;
    netMinutes: number;
  };
  improve: null | {
    reductionPercent: number;
    rateIncreasePercent: number;
  };
  periods: { name: string; cycleMinutes: number; units: number; timeMinutes: number }[];
  combinedCycleMinutes: number | null;
  chart: { label: string; value: number }[];
}

export interface CycleTimeResult {
  calcMode: CalcMode;
  solveTarget: SolveTarget;
  breakdown: CycleTimeBreakdown;
  explanation: string;
  formulaSteps: string[];
  warnings: string[];
}

export type CycleTimeFieldErrors = {
  form?: string;
  productionTime?: string;
  unitsProduced?: string;
  cycleTime?: string;
  workingDays?: string;
  hoursPerDay?: string;
  breakMinutes?: string;
  downtimeMinutes?: string;
  weeklyUnits?: string;
  taktAvailableTime?: string;
  customerDemand?: string;
  oldCycle?: string;
  newCycle?: string;
  periods?: string;
};

export function createEmptyInput(): CycleTimeInput {
  return {
    calcMode: 'simple',
    solveTarget: 'cycle',
    productionTime: '8',
    timeUnit: 'hours',
    unitsProduced: '120',
    cycleTime: '',
    cycleUnit: 'minutes',
    workingDays: '5',
    hoursPerDay: '8',
    breakMinutes: '30',
    downtimeMinutes: '15',
    weeklyUnits: '450',
    showTakt: false,
    taktAvailableTime: '420',
    taktTimeUnit: 'minutes',
    customerDemand: '140',
    showCapacity: false,
    showImprove: false,
    oldCycle: '5',
    newCycle: '4',
    improveUnit: 'minutes',
    showPeriods: false,
    periods: [
      {
        id: 'p1',
        name: 'Morning shift',
        time: '240',
        timeUnit: 'minutes',
        units: '60',
      },
      {
        id: 'p2',
        name: 'Evening shift',
        time: '240',
        timeUnit: 'minutes',
        units: '80',
      },
    ],
  };
}

export function createBlankInput(): CycleTimeInput {
  return {
    ...createEmptyInput(),
    productionTime: '',
    unitsProduced: '',
    cycleTime: '',
    workingDays: '',
    hoursPerDay: '',
    breakMinutes: '',
    downtimeMinutes: '',
    weeklyUnits: '',
    taktAvailableTime: '',
    customerDemand: '',
    oldCycle: '',
    newCycle: '',
    periods: createEmptyInput().periods.map((p) => ({
      ...p,
      time: '',
      units: '',
    })),
  };
}
