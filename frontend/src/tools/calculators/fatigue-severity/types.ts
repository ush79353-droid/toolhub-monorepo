export type FssItem =
  | 'motivation'
  | 'exercise'
  | 'easilyFatigued'
  | 'physicalFunctioning'
  | 'frequentProblems'
  | 'sustainedPhysical'
  | 'duties'
  | 'disabling'
  | 'workFamilySocial';

/** '' unanswered; '1'..'7' Likert */
export type FssAnswer = '' | '1' | '2' | '3' | '4' | '5' | '6' | '7';

export type FssInput = Record<FssItem, FssAnswer>;

export interface FssResult {
  mean: number;
  total: number;
  aboveThreshold: boolean;
  bandLabel: string;
  disclaimer: string;
}

export type FssFieldErrors = { form?: string };

export function createDefaultInput(): FssInput {
  return {
    motivation: '',
    exercise: '',
    easilyFatigued: '',
    physicalFunctioning: '',
    frequentProblems: '',
    sustainedPhysical: '',
    duties: '',
    disabling: '',
    workFamilySocial: '',
  };
}

export function createEmptyInput(): FssInput {
  return createDefaultInput();
}

export function inputsEqual(a: FssInput, b: FssInput): boolean {
  return (Object.keys(a) as FssItem[]).every((k) => a[k] === b[k]);
}
