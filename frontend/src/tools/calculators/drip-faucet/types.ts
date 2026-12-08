export type TimeUnit = 'sec' | 'min' | 'hrs' | 'days' | 'wk' | 'mos' | 'yrs';

export interface DripFaucetInput {
  faucetCount: string;
  dripsPerMinute: string;
  timeValue: string;
  timeUnit: TimeUnit;
}

export interface DripFaucetResult {
  dripCount: number;
  wastedWaterL: number;
  potentialBaths: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type DripFaucetFieldErrors = Partial<
  Record<keyof DripFaucetInput | 'form', string>
>;

export const TIME_UNITS: { id: TimeUnit; name: string }[] = [
  { id: 'sec', name: 'seconds' },
  { id: 'min', name: 'minutes' },
  { id: 'hrs', name: 'hours' },
  { id: 'days', name: 'days' },
  { id: 'wk', name: 'weeks' },
  { id: 'mos', name: 'months' },
  { id: 'yrs', name: 'years' },
];

/** Omni: 1 drip = 0.25 mL. */
export const ML_PER_DRIP = 0.25;

/** Omni bath ≈ 40 US gal = 151416.471 mL. */
export const ML_PER_BATH = 151416.471;

export function createDefaultInput(): DripFaucetInput {
  return {
    faucetCount: '1',
    dripsPerMinute: '1',
    timeValue: '1',
    timeUnit: 'mos',
  };
}

export function createEmptyInput(): DripFaucetInput {
  return createDefaultInput();
}
