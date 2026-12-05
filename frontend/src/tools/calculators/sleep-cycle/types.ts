export type SleepCycleMode = 'wake' | 'bedtime';

export interface SleepCycleInput {
  mode: SleepCycleMode;
  clockTime: string;
  latencyMinutes: string;
  customLengths: boolean;
  cycleLengthMinutes: string;
}

export interface SleepCycleSuggestion {
  cycles: number;
  timeLabel: string;
  sleepMinutes: number;
}

export interface SleepCycleResult {
  mode: SleepCycleMode;
  suggestions: SleepCycleSuggestion[];
  disclaimer: string;
}

export type SleepCycleFieldErrors = {
  form?: string;
  clockTime?: string;
  latencyMinutes?: string;
  cycleLengthMinutes?: string;
};

export function createDefaultInput(): SleepCycleInput {
  return {
    mode: 'wake',
    clockTime: '',
    latencyMinutes: '15',
    customLengths: false,
    cycleLengthMinutes: '90',
  };
}

export function createEmptyInput(): SleepCycleInput {
  return createDefaultInput();
}

export function inputsEqual(a: SleepCycleInput, b: SleepCycleInput): boolean {
  return (
    a.mode === b.mode &&
    a.clockTime === b.clockTime &&
    a.latencyMinutes === b.latencyMinutes &&
    a.customLengths === b.customLengths &&
    a.cycleLengthMinutes === b.cycleLengthMinutes
  );
}
