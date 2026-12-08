export type SleepMode = 'wake' | 'bedtime';
export type Meridiem = 'AM' | 'PM';
export type HourCycle = 'h12' | 'h23';

export interface ClockParts {
  hour: string;
  minute: string;
  meridiem: Meridiem;
}

export interface CycleSettings {
  cycleLengthMinutes: number;
  latencyMinutes: number;
  /** Inclusive range of cycle counts to show (e.g. 3–6). */
  minCycles: number;
  maxCycles: number;
}

export interface CycleInput {
  mode: SleepMode;
  clock: ClockParts;
  hourCycle: HourCycle;
}

export interface LengthInput {
  mode: SleepMode;
  clock: ClockParts;
  durationHours: string;
  durationMinutes: string;
  hourCycle: HourCycle;
}

export interface CycleSuggestion {
  cycles: number;
  timeLabel12: string;
  timeLabel24: string;
  sleepMinutes: number;
  sleepLabel: string;
  dayDelta: number;
  dayLabel: string;
}

export interface CycleResult {
  mode: SleepMode;
  title: string;
  suggestions: CycleSuggestion[];
  settingsNote: string;
  summaryText: string;
}

export interface LengthResult {
  mode: SleepMode;
  primaryLabel: string;
  primaryValue12: string;
  primaryValue24: string;
  durationLabel: string;
  dayDelta: number;
  dayLabel: string;
  summaryText: string;
}

export interface CycleFieldErrors {
  form?: string;
  hour?: string;
  minute?: string;
  settings?: string;
}

export interface LengthFieldErrors {
  form?: string;
  hour?: string;
  minute?: string;
  durationHours?: string;
  durationMinutes?: string;
}

export const DEFAULT_CYCLE_SETTINGS: CycleSettings = {
  cycleLengthMinutes: 90,
  latencyMinutes: 15,
  minCycles: 3,
  maxCycles: 6,
};

export const MODEL_NOTE =
  'Sleep-cycle length and latency are averages you can customize. Results are educational estimates—not sleep-stage monitoring or medical advice.';

export const DISCLAIMER =
  'Educational sleep timing helper. Individual sleep architecture varies; consult a clinician for sleep disorders.';

export const GUIDANCE_NOTE =
  'Use this calculator to determine when to go to bed or get up to wake up refreshed between sleep cycles. Click Settings to change sleep cycle length or the time you take to fall asleep.';

export function createDefaultCycleInput(): CycleInput {
  return {
    mode: 'wake',
    clock: { hour: '6', minute: '00', meridiem: 'AM' },
    hourCycle: 'h12',
  };
}

export function createBlankCycleInput(): CycleInput {
  return {
    mode: 'wake',
    clock: { hour: '', minute: '', meridiem: 'AM' },
    hourCycle: 'h12',
  };
}

export function createDefaultLengthInput(): LengthInput {
  return {
    mode: 'wake',
    clock: { hour: '6', minute: '00', meridiem: 'AM' },
    durationHours: '7',
    durationMinutes: '30',
    hourCycle: 'h12',
  };
}

export function createBlankLengthInput(): LengthInput {
  return {
    mode: 'wake',
    clock: { hour: '', minute: '', meridiem: 'AM' },
    durationHours: '',
    durationMinutes: '',
    hourCycle: 'h12',
  };
}

export function createDefaultSettings(): CycleSettings {
  return { ...DEFAULT_CYCLE_SETTINGS };
}
