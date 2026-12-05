/** Sleep Time Calculator — bedtime suggestions from target wake + cycles. */

export interface SleepTimeInput {
  latencyMinutes: string;
  customCycles: boolean;
  cycleLengths: [string, string, string, string, string, string];
  wakeTime: string;
}

export interface SleepTimeSuggestion {
  cycles: number;
  sleepMinutes: number;
  totalMinutes: number;
  timeLabel: string;
}

export interface SleepTimeResult {
  suggestions: SleepTimeSuggestion[];
  disclaimer: string;
}

export type SleepTimeFieldErrors = {
  form?: string;
  latencyMinutes?: string;
  cycleLengths?: string;
  wakeTime?: string;
};

export function createDefaultInput(): SleepTimeInput {
  return {
    latencyMinutes: '15',
    customCycles: false,
    cycleLengths: ['90', '90', '90', '90', '90', '90'],
    wakeTime: '',
  };
}

export function createEmptyInput(): SleepTimeInput {
  return {
    latencyMinutes: '',
    customCycles: false,
    cycleLengths: ['', '', '', '', '', ''],
    wakeTime: '',
  };
}

export function inputsEqual(a: SleepTimeInput, b: SleepTimeInput): boolean {
  return (
    a.latencyMinutes === b.latencyMinutes &&
    a.customCycles === b.customCycles &&
    a.wakeTime === b.wakeTime &&
    a.cycleLengths.every((v, i) => v === b.cycleLengths[i])
  );
}
