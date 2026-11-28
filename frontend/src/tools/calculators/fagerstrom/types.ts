/** Fagerström Test for Nicotine Dependence (FTND / Heatherton). */

export type YesNo = 'yes' | 'no';
export type TimeToFirst = 'within5' | '6to30' | '31to60' | 'after60';
export type CigarettesPerDay = 'le10' | '11to20' | '21to30' | 'ge31';
export type HateMost = 'firstMorning' | 'allOthers';

export interface FagerstromInput {
  smoker: YesNo;
  timeToFirst: TimeToFirst;
  difficultForbidden: YesNo;
  hateMost: HateMost;
  cigarettesPerDay: CigarettesPerDay;
  moreInMorning: YesNo;
  smokeWhenIll: YesNo;
}

export type DependenceLevel =
  | 'very_low'
  | 'low'
  | 'medium'
  | 'high'
  | 'very_high'
  | 'not_applicable';

export interface FagerstromResult {
  totalScore: number | null;
  level: DependenceLevel;
  interpretation: string;
  itemScores: number[] | null;
  disclaimer: string;
  sourceNote: string;
}

export type FagerstromFieldErrors = Record<string, never>;

export function createDefaultInput(): FagerstromInput {
  return {
    smoker: 'yes',
    timeToFirst: 'after60',
    difficultForbidden: 'no',
    hateMost: 'allOthers',
    cigarettesPerDay: 'le10',
    moreInMorning: 'no',
    smokeWhenIll: 'no',
  };
}

export function createEmptyInput(): FagerstromInput {
  return createDefaultInput();
}

export function inputsEqual(a: FagerstromInput, b: FagerstromInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
