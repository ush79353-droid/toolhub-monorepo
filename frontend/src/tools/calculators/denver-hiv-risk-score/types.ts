/** Denver HIV Risk Score (Haukoos) — educational screening prioritization. */

export type Sex = 'female' | 'male';
export type AgeBand =
  | 'lt22'
  | 'a22to25'
  | 'a26to32'
  | 'a33to46'
  | 'a47to54'
  | 'a55to60'
  | 'gt60';
export type SexualPractice =
  | 'sexWithMale'
  | 'receptiveAnal'
  | 'vaginal'
  | 'none';
export type OtherRisk = 'idu' | 'pastTest' | 'neither';
export type RaceOpt = '' | 'white' | 'black' | 'hispanic' | 'other';

export interface DenverHivRiskScoreInput {
  ageBand: AgeBand;
  sex: Sex;
  sexualPractice: SexualPractice;
  otherRisk: OtherRisk;
  race: RaceOpt;
}

export interface DenverHivRiskScoreResult {
  score: number;
  riskLevel: string;
  prevalencePercent: number;
  recommendation: string;
  disclaimer: string;
  sourceNote: string;
}

export type DenverHivRiskScoreFieldErrors = {
  form?: string;
};

export function createDefaultInput(): DenverHivRiskScoreInput {
  return {
    ageBand: 'a33to46',
    sex: 'male',
    sexualPractice: 'receptiveAnal',
    otherRisk: 'pastTest',
    race: 'white',
  };
}

export function createEmptyInput(): DenverHivRiskScoreInput {
  return {
    ageBand: 'lt22',
    sex: 'female',
    sexualPractice: 'none',
    otherRisk: 'neither',
    race: '',
  };
}

export function inputsEqual(
  a: DenverHivRiskScoreInput,
  b: DenverHivRiskScoreInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
