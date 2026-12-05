/** Wake Up Calculator — bidirectional cycle bedtime/wake suggestions. */

export interface WakeUpInput {
  latencyMinutes: string;
  customCycles: boolean;
  cycleLengths: [string, string, string, string, string, string];
  bedtime: string;
  wakeTime: string;
  averageSleepHours: string;
  dangerOpen: boolean;
}

export interface CycleSuggestion {
  cycles: number;
  sleepMinutes: number;
  timeLabel: string;
  totalMinutes: number;
}

export interface MortalityRiskResult {
  hours: number;
  relativeRisk: number;
  percentIncrease: number;
  sourceNote: string;
}

export interface WakeUpResult {
  latencyMinutes: number;
  cycleMinutesUsed: number[];
  wakeSuggestions: CycleSuggestion[];
  bedtimeSuggestions: CycleSuggestion[];
  mortality: MortalityRiskResult | null;
  disclaimer: string;
}

export type WakeUpFieldErrors = {
  form?: string;
  latencyMinutes?: string;
  cycleLengths?: string;
  bedtime?: string;
  wakeTime?: string;
  averageSleepHours?: string;
};

export function createDefaultInput(): WakeUpInput {
  return {
    latencyMinutes: '15',
    customCycles: false,
    cycleLengths: ['90', '90', '90', '90', '90', '90'],
    bedtime: '',
    wakeTime: '',
    averageSleepHours: '',
    dangerOpen: false,
  };
}

export function createEmptyInput(): WakeUpInput {
  return {
    latencyMinutes: '',
    customCycles: false,
    cycleLengths: ['', '', '', '', '', ''],
    bedtime: '',
    wakeTime: '',
    averageSleepHours: '',
    dangerOpen: false,
  };
}

export function inputsEqual(a: WakeUpInput, b: WakeUpInput): boolean {
  return (
    a.latencyMinutes === b.latencyMinutes &&
    a.customCycles === b.customCycles &&
    a.bedtime === b.bedtime &&
    a.wakeTime === b.wakeTime &&
    a.averageSleepHours === b.averageSleepHours &&
    a.dangerOpen === b.dangerOpen &&
    a.cycleLengths.every((v, i) => v === b.cycleLengths[i])
  );
}
