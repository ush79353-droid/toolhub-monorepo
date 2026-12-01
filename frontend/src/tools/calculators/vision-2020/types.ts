/** 20/20 Vision Calculator for 2020 — CONSTANCES lifestyle risk (educational). */

export type Sex = 'female' | 'male';

export type WorkActivity = 'sedentary' | 'moderate' | 'high';

export type LeisureActivity = 'none' | 'under2h' | 'over2h';

export type ProduceBand = 'never' | '0-4' | '4-8' | '8-12' | '12-18' | 'gt18';

export type MeatBand = 'never' | '0-2' | '2-4' | '4-6' | '6-9' | 'gt9';

export type CerealFishBand =
  | 'never'
  | '0-1'
  | '1-2'
  | '2-3'
  | '3-4.5'
  | 'gt4.5';

export type DairyBand = CerealFishBand;

export type OliveBand =
  | 'never'
  | 'rare'
  | 'lt0.25'
  | '0.25-0.75'
  | '0.75-7'
  | 'daily';

export type AlcoholBand =
  | 'gt21'
  | '14-21'
  | '7-14'
  | '6-7'
  | '5-6'
  | '4-5'
  | '3-4'
  | 'lt3'
  | 'never';

export type SmokingStatus = 'never' | 'former' | 'current';

export interface Vision2020Input {
  sex: Sex;
  workActivity: WorkActivity;
  household: LeisureActivity;
  cycling: LeisureActivity;
  gym: LeisureActivity;
  produce: ProduceBand;
  meat: MeatBand;
  cereals: CerealFishBand;
  fish: CerealFishBand;
  dairy: DairyBand;
  oliveOil: OliveBand;
  alcohol: AlcoholBand;
  smoking: SmokingStatus;
  cigarettesPerDay: number | null;
  smokingYears: number | null;
}

export interface Vision2020Result {
  score: number;
  dietScore: number;
  activityScore: number;
  packYears: number;
  lowDiet: boolean;
  sedentary: boolean;
  heavySmoker: boolean;
  heavyAlcohol: boolean;
  interpretation: string;
  scoreLabel: string;
  disclaimer: string;
  sourceNote: string;
}

export type Vision2020FieldErrors = {
  form?: string;
  cigarettesPerDay?: string;
  smokingYears?: string;
};

export const WORK_OPTIONS: { value: WorkActivity; label: string }[] = [
  { value: 'sedentary', label: 'Not at all, sedentary' },
  { value: 'moderate', label: 'Moderately active' },
  { value: 'high', label: 'There is a lot of physical activity' },
];

export const LEISURE_OPTIONS: { value: LeisureActivity; label: string }[] = [
  { value: 'none', label: 'Not at all' },
  { value: 'under2h', label: 'Less than two hours/week' },
  { value: 'over2h', label: 'Two hours or more/week' },
];

export const PRODUCE_OPTIONS: { value: ProduceBand; label: string }[] = [
  { value: 'never', label: 'Never' },
  { value: '0-4', label: '0-4' },
  { value: '4-8', label: '4-8' },
  { value: '8-12', label: '8-12' },
  { value: '12-18', label: '12-18' },
  { value: 'gt18', label: '>18' },
];

export const MEAT_OPTIONS: { value: MeatBand; label: string }[] = [
  { value: 'never', label: 'Never' },
  { value: '0-2', label: '0-2' },
  { value: '2-4', label: '2-4' },
  { value: '4-6', label: '4-6' },
  { value: '6-9', label: '6-9' },
  { value: 'gt9', label: '>9' },
];

export const CEREAL_FISH_OPTIONS: {
  value: CerealFishBand;
  label: string;
}[] = [
  { value: 'never', label: 'Never' },
  { value: '0-1', label: '0-1' },
  { value: '1-2', label: '1-2' },
  { value: '2-3', label: '2-3' },
  { value: '3-4.5', label: '3-4.5' },
  { value: 'gt4.5', label: '>4.5' },
];

export const OLIVE_OPTIONS: { value: OliveBand; label: string }[] = [
  { value: 'never', label: 'Never' },
  { value: 'rare', label: 'Rare' },
  { value: 'lt0.25', label: '<0.25' },
  { value: '0.25-0.75', label: '0.25-0.75' },
  { value: '0.75-7', label: '0.75-7' },
  { value: 'daily', label: 'Daily' },
];

export const ALCOHOL_OPTIONS: { value: AlcoholBand; label: string }[] = [
  { value: 'gt21', label: '>21' },
  { value: '14-21', label: '14-21' },
  { value: '7-14', label: '7-14' },
  { value: '6-7', label: '6-7' },
  { value: '5-6', label: '5-6' },
  { value: '4-5', label: '4-5' },
  { value: '3-4', label: '3-4' },
  { value: 'lt3', label: 'Less than 3 (but more than 0)' },
  { value: 'never', label: 'Never' },
];

export const SMOKING_OPTIONS: { value: SmokingStatus; label: string }[] = [
  { value: 'never', label: 'No, I have never smoked' },
  { value: 'former', label: 'No, but I smoked in the past' },
  { value: 'current', label: 'Yes, I smoke' },
];

/** Omni/screenshot healthy starting profile (SCORE 0). */
export function createDefaultInput(): Vision2020Input {
  return {
    sex: 'male',
    workActivity: 'moderate',
    household: 'under2h',
    cycling: 'under2h',
    gym: 'under2h',
    produce: '8-12',
    meat: '2-4',
    cereals: 'gt4.5',
    fish: '2-3',
    dairy: '2-3',
    oliveOil: '0.75-7',
    alcohol: '3-4',
    smoking: 'never',
    cigarettesPerDay: null,
    smokingYears: null,
  };
}

export function createEmptyInput(): Vision2020Input {
  return createDefaultInput();
}

export function inputsEqual(a: Vision2020Input, b: Vision2020Input): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
