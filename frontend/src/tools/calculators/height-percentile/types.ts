import type {
  ChartCurve,
  HeightPercentileMathResult,
  MeasurementMode,
} from './calculation';

export type Sex = 'boy' | 'girl';
export type AgeUnit = 'mos' | 'yrs';
export type HeightUnit = 'cm' | 'in';

export interface HeightPercentileInput {
  age: string;
  ageUnit: AgeUnit;
  sex: Sex;
  height: string;
  heightUnit: HeightUnit;
}

export type HeightPercentileResult = HeightPercentileMathResult;

export type HeightPercentileFieldErrors = {
  form?: string;
  age?: string;
  height?: string;
};

/** Screenshot: blank age (mos), Girl, blank height cm. */
export function createDefaultInput(): HeightPercentileInput {
  return {
    age: '',
    ageUnit: 'mos',
    sex: 'girl',
    height: '',
    heightUnit: 'cm',
  };
}

export function createEmptyInput(): HeightPercentileInput {
  return createDefaultInput();
}

/** Girl at 12 months with WHO median length → ~50th percentile. */
export function createExampleInput(): HeightPercentileInput {
  return {
    age: '12',
    ageUnit: 'mos',
    sex: 'girl',
    height: '74.015',
    heightUnit: 'cm',
  };
}

export function inputsEqual(
  a: HeightPercentileInput,
  b: HeightPercentileInput,
): boolean {
  return (
    a.age === b.age &&
    a.ageUnit === b.ageUnit &&
    a.sex === b.sex &&
    a.height === b.height &&
    a.heightUnit === b.heightUnit
  );
}

export type { ChartCurve, MeasurementMode };