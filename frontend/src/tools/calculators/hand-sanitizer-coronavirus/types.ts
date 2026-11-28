/** Hand sanitizer inventory planning (historical COVID-era educational). */

export type GoalMode = 'need' | 'duration';
export type Outdoor = 'home' | 'fewTimes' | 'daily';
export type UsageLevel = 'small' | 'moderate' | 'extreme';
export type BottleSize =
  | '1oz'
  | '2oz'
  | '4oz'
  | '8oz'
  | '12oz'
  | '20oz'
  | '68oz';
export type VolumeUnit = 'mL' | 'fl_oz';

export interface HandSanitizerInput {
  mode: GoalMode;
  peopleRaw: string;
  daysRaw: string;
  outdoor: Outdoor;
  usage: UsageLevel;
  bottleSize: BottleSize;
  /** Duration mode: available sanitizer volume. */
  availableVolumeRaw: string;
  availableVolumeUnit: VolumeUnit;
  resultVolumeUnit: VolumeUnit;
}

export interface HandSanitizerResult {
  usesPerPersonPerDay: number;
  needMl: number | null;
  bottlesNeeded: number | null;
  durationDays: number | null;
  zeroDemand: boolean;
  disclaimer: string;
  sourceNote: string;
}

export type HandSanitizerFieldErrors = {
  peopleRaw?: string;
  daysRaw?: string;
  availableVolumeRaw?: string;
};

export function createDefaultInput(): HandSanitizerInput {
  return {
    mode: 'need',
    peopleRaw: '1',
    daysRaw: '',
    outdoor: 'home',
    usage: 'moderate',
    bottleSize: '2oz',
    availableVolumeRaw: '',
    availableVolumeUnit: 'mL',
    resultVolumeUnit: 'mL',
  };
}

export function createEmptyInput(): HandSanitizerInput {
  return {
    ...createDefaultInput(),
    peopleRaw: '',
    daysRaw: '',
  };
}

export function inputsEqual(
  a: HandSanitizerInput,
  b: HandSanitizerInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
