/** Karvonen target heart rate worksheet inputs. */

export type IntensityZone =
  | 'moderate'
  | 'fatBurning'
  | 'aerobic'
  | 'anaerobic'
  | 'redline';

export interface TargetHeartRateInput {
  ageYears: string;
  restingBpm: string;
  zone: IntensityZone;
  /** Intensity percent 0–100 as string (e.g. "55"). */
  intensityPercent: string;
}

export interface TargetHeartRateResult {
  ageYears: number;
  restingBpm: number;
  maxHr: number;
  reserve: number;
  intensityFraction: number;
  targetBpm: number;
  targetBpmRounded: number;
  zoneLabel: string;
  zoneRangeLabel: string;
  interpretation: string;
  disclaimer: string;
}

export type TargetHeartRateFieldErrors = {
  ageYears?: string;
  restingBpm?: string;
  intensityPercent?: string;
  form?: string;
};

export function createDefaultInput(): TargetHeartRateInput {
  return {
    ageYears: '',
    restingBpm: '70',
    zone: 'moderate',
    intensityPercent: '55',
  };
}

export function createEmptyInput(): TargetHeartRateInput {
  return {
    ageYears: '',
    restingBpm: '',
    zone: 'moderate',
    intensityPercent: '',
  };
}

export function inputsEqual(
  a: TargetHeartRateInput,
  b: TargetHeartRateInput,
): boolean {
  return (
    a.ageYears === b.ageYears &&
    a.restingBpm === b.restingBpm &&
    a.zone === b.zone &&
    a.intensityPercent === b.intensityPercent
  );
}
