import type {
  ChartCurve,
  GrowthStandard,
  HeadCircumferencePercentileMathResult,
} from './calculation';

export type Sex = 'boy' | 'girl';
export type AgeUnit = 'mos' | 'yrs';
export type HeadCircUnit = 'cm' | 'in';

export interface HeadCircumferencePercentileInput {
  age: string;
  ageUnit: AgeUnit;
  sex: Sex;
  headCirc: string;
  headCircUnit: HeadCircUnit;
}

export type HeadCircumferencePercentileResult =
  HeadCircumferencePercentileMathResult;

export type HeadCircumferencePercentileFieldErrors = {
  form?: string;
  age?: string;
  headCirc?: string;
};

/** Screenshot: blank age (mos), Girl, blank head cm. */
export function createDefaultInput(): HeadCircumferencePercentileInput {
  return {
    age: '',
    ageUnit: 'mos',
    sex: 'girl',
    headCirc: '',
    headCircUnit: 'cm',
  };
}

export function createEmptyInput(): HeadCircumferencePercentileInput {
  return createDefaultInput();
}

/** Girl at 12 months with WHO median head circumference → ~50th percentile. */
export function createExampleInput(): HeadCircumferencePercentileInput {
  return {
    age: '12',
    ageUnit: 'mos',
    sex: 'girl',
    headCirc: '44.8965',
    headCircUnit: 'cm',
  };
}

export function inputsEqual(
  a: HeadCircumferencePercentileInput,
  b: HeadCircumferencePercentileInput,
): boolean {
  return (
    a.age === b.age &&
    a.ageUnit === b.ageUnit &&
    a.sex === b.sex &&
    a.headCirc === b.headCirc &&
    a.headCircUnit === b.headCircUnit
  );
}

export type { ChartCurve, GrowthStandard };