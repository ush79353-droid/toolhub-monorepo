export interface RemSleepInput {
  bedtime: string;
  latencyMinutes: string;
  cycleCount: string;
  customLengths: boolean;
  cycleLengthMinutes: string;
}

export interface RemSleepResult {
  sleepOnsetLabel: string;
  wakeLabel: string;
  remEndLabels: string[];
  totalSleepMinutes: number;
  disclaimer: string;
}

export type RemSleepFieldErrors = {
  form?: string;
  bedtime?: string;
  latencyMinutes?: string;
  cycleCount?: string;
  cycleLengthMinutes?: string;
};

export function createDefaultInput(): RemSleepInput {
  return {
    bedtime: '23:00',
    latencyMinutes: '15',
    cycleCount: '5',
    customLengths: false,
    cycleLengthMinutes: '90',
  };
}

export function createEmptyInput(): RemSleepInput {
  return {
    bedtime: '',
    latencyMinutes: '',
    cycleCount: '',
    customLengths: false,
    cycleLengthMinutes: '90',
  };
}

export function inputsEqual(a: RemSleepInput, b: RemSleepInput): boolean {
  return (
    a.bedtime === b.bedtime &&
    a.latencyMinutes === b.latencyMinutes &&
    a.cycleCount === b.cycleCount &&
    a.customLengths === b.customLengths &&
    a.cycleLengthMinutes === b.cycleLengthMinutes
  );
}
