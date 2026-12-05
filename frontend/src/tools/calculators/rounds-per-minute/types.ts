export type TimeUnit = 'seconds' | 'minutes' | 'hours';

export const TIME_UNIT_OPTIONS: ReadonlyArray<{
  value: TimeUnit;
  label: string;
}> = [
  { value: 'seconds', label: 'Seconds' },
  { value: 'minutes', label: 'Minutes' },
  { value: 'hours', label: 'Hours' },
];

export const DEFAULT_TIME_UNIT: TimeUnit = 'minutes';

export const MODEL_NOTE =
  'RPM = rounds ÷ elapsed time, normalized to one minute. Convert any duration to seconds first: RPM = (N ÷ T_seconds) × 60. Educational rate math—not a weapon or firing guide.';

export const DISCLAIMER =
  'This tool computes a simple average rate from a count and a duration. It does not select weapons, recommend tactics, or model real-world equipment performance.';

export const GUIDANCE_NOTE =
  'Enter how many rounds were counted and how long the count took. Choose seconds, minutes, or hours—the result is always rounds per minute.';

export interface RpmInput {
  rounds: string;
  time: string;
  timeUnit: TimeUnit;
}

export interface RpmResult {
  rounds: number;
  time: number;
  timeUnit: TimeUnit;
  timeSeconds: number;
  rpm: number;
  rpmDisplay: string;
  timeUnitLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type RpmFieldErrors = {
  form?: string;
  rounds?: string;
  time?: string;
  timeUnit?: string;
};

export function createEmptyInput(): RpmInput {
  return {
    rounds: '90',
    time: '1',
    timeUnit: DEFAULT_TIME_UNIT,
  };
}

export function createBlankInput(): RpmInput {
  return {
    rounds: '',
    time: '',
    timeUnit: DEFAULT_TIME_UNIT,
  };
}
