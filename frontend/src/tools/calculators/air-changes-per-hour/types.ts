/** Air changes per hour (ACH). */

export type AreaUnit = 'sqm' | 'sqft';
export type LengthUnit = 'm' | 'ft';
export type VolumeUnit = 'm3' | 'ft3';
export type TimeUnit = 'min' | 'h' | 's';

export interface AchInput {
  area: string;
  areaUnit: AreaUnit;
  height: string;
  heightUnit: LengthUnit;
  airflow: string;
  volumeUnit: VolumeUnit;
  timeUnit: TimeUnit;
}

export interface AchResult {
  volumeCubicMeters: number;
  airflowM3PerHour: number;
  ach: number;
  formattedAch: string;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type AchFieldErrors = {
  form?: string;
  area?: string;
  height?: string;
  airflow?: string;
};

export function createDefaultInput(): AchInput {
  return {
    area: '',
    areaUnit: 'sqm',
    height: '',
    heightUnit: 'm',
    airflow: '',
    volumeUnit: 'm3',
    timeUnit: 'min',
  };
}

export function createEmptyInput(): AchInput {
  return createDefaultInput();
}

export function inputsEqual(a: AchInput, b: AchInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
