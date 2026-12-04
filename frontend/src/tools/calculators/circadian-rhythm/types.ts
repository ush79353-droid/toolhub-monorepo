export interface CircadianInput {
  latencyMinutes: string;
  wakeTime: string;
  customCycles: boolean;
  defaultCycleMinutes: string;
  cycleLengths: [string, string, string, string, string, string];
}

export interface CircadianSuggestion {
  cycles: number;
  sleepMinutes: number;
  totalMinutes: number;
  bedtimeLabel: string;
}

export interface CircadianResult {
  latencyMinutes: number;
  cycleMinutesUsed: number[];
  bedtimeSuggestions: CircadianSuggestion[];
  disclaimer: string;
}

export type CircadianFieldErrors = {
  form?: string;
  latencyMinutes?: string;
  wakeTime?: string;
  cycleLengths?: string;
};

export function createDefaultInput(): CircadianInput {
  return {
    latencyMinutes: '15',
    wakeTime: '',
    customCycles: false,
    defaultCycleMinutes: '90',
    cycleLengths: ['90', '90', '90', '90', '90', '90'],
  };
}

export function createEmptyInput(): CircadianInput {
  return {
    latencyMinutes: '',
    wakeTime: '',
    customCycles: false,
    defaultCycleMinutes: '90',
    cycleLengths: ['', '', '', '', '', ''],
  };
}

export function inputsEqual(a: CircadianInput, b: CircadianInput): boolean {
  return (
    a.latencyMinutes === b.latencyMinutes &&
    a.wakeTime === b.wakeTime &&
    a.customCycles === b.customCycles &&
    a.defaultCycleMinutes === b.defaultCycleMinutes &&
    a.cycleLengths.every((v, i) => v === b.cycleLengths[i])
  );
}
