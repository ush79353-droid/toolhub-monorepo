/** Janssens clinical gout score (acute monoarthritis rule). */

export type YesNo = 'yes' | 'no' | '';

export type PatientSex = 'male' | 'female' | '';

export type GoutLikelihoodBand = 'unlikely' | 'intermediate' | 'veryLikely';

export interface GoutDiagnosisInput {
  sex: PatientSex;
  previousArthritisAttack: YesNo;
  onsetWithinOneDay: YesNo;
  jointRedness: YesNo;
  firstMtpInvolved: YesNo;
  hypertensionOrCvd: YesNo;
  serumUricAcidAboveThreshold: YesNo;
}

export interface GoutCriterionPoints {
  sex: number;
  previousArthritisAttack: number;
  onsetWithinOneDay: number;
  jointRedness: number;
  firstMtpInvolved: number;
  hypertensionOrCvd: number;
  serumUricAcidAboveThreshold: number;
}

export interface GoutDiagnosisResult {
  score: number;
  formattedScore: string;
  points: GoutCriterionPoints;
  band: GoutLikelihoodBand;
  bandLabel: string;
  cohortPrevalencePercent: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type GoutDiagnosisFieldErrors = {
  form?: string;
};

export const GOUT_BINARY_FIELDS = [
  'previousArthritisAttack',
  'onsetWithinOneDay',
  'jointRedness',
  'firstMtpInvolved',
  'hypertensionOrCvd',
  'serumUricAcidAboveThreshold',
] as const;

export type GoutBinaryField = (typeof GOUT_BINARY_FIELDS)[number];

export function createDefaultInput(): GoutDiagnosisInput {
  return {
    sex: '',
    previousArthritisAttack: '',
    onsetWithinOneDay: '',
    jointRedness: '',
    firstMtpInvolved: '',
    hypertensionOrCvd: '',
    serumUricAcidAboveThreshold: '',
  };
}

export function createEmptyInput(): GoutDiagnosisInput {
  return createDefaultInput();
}

export function inputsEqual(a: GoutDiagnosisInput, b: GoutDiagnosisInput): boolean {
  return (
    a.sex === b.sex &&
    a.previousArthritisAttack === b.previousArthritisAttack &&
    a.onsetWithinOneDay === b.onsetWithinOneDay &&
    a.jointRedness === b.jointRedness &&
    a.firstMtpInvolved === b.firstMtpInvolved &&
    a.hypertensionOrCvd === b.hypertensionOrCvd &&
    a.serumUricAcidAboveThreshold === b.serumUricAcidAboveThreshold
  );
}