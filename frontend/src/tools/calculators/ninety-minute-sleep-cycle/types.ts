export interface NinetyMinuteSleepCycleInput {
  /** Minutes to fall asleep; default 15. */
  latencyMinutes: string;
  /** When true, use custom cycle length fields. */
  customCycles: boolean;
  /** Minutes per sleep cycle when customCycles is false (default 90). */
  defaultCycleMinutes: string;
  /** Up to 6 custom cycle lengths in minutes (used when customCycles). */
  cycleLengths: [string, string, string, string, string, string];
  /** Bedtime HH:MM 24h; blank until chosen. */
  bedtime: string;
  /** Wake target HH:MM 24h; blank until chosen. */
  wakeTime: string;
  /** Average nightly sleep hours for mortality disclosure (blank until chosen). */
  averageSleepHours: string;
  dangerOpen: boolean;
}

export interface CycleSuggestion {
  cycles: number;
  sleepMinutes: number;
  /** Clock time HH:MM */
  timeLabel: string;
  /** Total minutes from anchor including latency */
  totalMinutes: number;
}

export interface MortalityRiskResult {
  hours: number;
  relativeRisk: number;
  percentIncrease: number;
  sourceNote: string;
}

export interface NinetyMinuteSleepCycleResult {
  latencyMinutes: number;
  cycleMinutesUsed: number[];
  wakeSuggestions: CycleSuggestion[];
  bedtimeSuggestions: CycleSuggestion[];
  mortality: MortalityRiskResult | null;
  disclaimer: string;
}

export type NinetyMinuteSleepCycleFieldErrors = {
  form?: string;
  latencyMinutes?: string;
  cycleLengths?: string;
  bedtime?: string;
  wakeTime?: string;
  averageSleepHours?: string;
};

export function createDefaultInput(): NinetyMinuteSleepCycleInput {
  return {
    latencyMinutes: '15',
    customCycles: false,
    defaultCycleMinutes: '90',
    cycleLengths: ['90', '90', '90', '90', '90', '90'],
    bedtime: '',
    wakeTime: '',
    averageSleepHours: '',
    dangerOpen: false,
  };
}

export function createEmptyInput(): NinetyMinuteSleepCycleInput {
  return {
    latencyMinutes: '',
    customCycles: false,
    defaultCycleMinutes: '90',
    cycleLengths: ['', '', '', '', '', ''],
    bedtime: '',
    wakeTime: '',
    averageSleepHours: '',
    dangerOpen: false,
  };
}

export function inputsEqual(
  a: NinetyMinuteSleepCycleInput,
  b: NinetyMinuteSleepCycleInput
): boolean {
  return (
    a.latencyMinutes === b.latencyMinutes &&
    a.customCycles === b.customCycles &&
    a.defaultCycleMinutes === b.defaultCycleMinutes &&
    a.bedtime === b.bedtime &&
    a.wakeTime === b.wakeTime &&
    a.averageSleepHours === b.averageSleepHours &&
    a.dangerOpen === b.dangerOpen &&
    a.cycleLengths.every((v, i) => v === b.cycleLengths[i])
  );
}
