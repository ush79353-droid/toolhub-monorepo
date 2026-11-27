/**
 * 20/20 Vision Calculator for 2020 — lifestyle vision-impairment risk.
 *
 * Implements Omni Calculator’s CONSTANCES-based worksheet (Merle et al.,
 * Sci Rep 2018): MedDiet-style diet sum, activity = work + get_sport(leisure),
 * heavy smoking ≥20 pack-years, plus sex-specific heavy-alcohol flag.
 * Educational only — does not measure visual acuity.
 */

import type {
  AlcoholBand,
  CerealFishBand,
  DairyBand,
  LeisureActivity,
  MeatBand,
  OliveBand,
  ProduceBand,
  Sex,
  SmokingStatus,
  Vision2020Input,
  Vision2020Result,
  WorkActivity,
} from './types';

export const SOURCE_NOTE =
  'Merle BMJ et al. Unhealthy behaviours and risk of visual impairment: The CONSTANCES population-based cohort. Sci Rep. 2018. Omni 20/20 Vision Calculator for 2020 scoring (diet sum, get_sport, get_risk, heavy alcohol).';

export const DISCLAIMER =
  'Educational lifestyle risk worksheet only — not an eye exam, acuity test, diagnosis, or treatment plan. Discuss eye health with a clinician.';

const PRODUCE_POINTS: Record<ProduceBand, number> = {
  never: 0,
  '0-4': 4,
  '4-8': 8,
  '8-12': 12,
  '12-18': 16,
  gt18: 20,
};

const MEAT_POINTS: Record<MeatBand, number> = {
  never: 10,
  '0-2': 8,
  '2-4': 6,
  '4-6': 4,
  '6-9': 2,
  gt9: 0,
};

const CEREAL_FISH_POINTS: Record<CerealFishBand, number> = {
  never: 0,
  '0-1': 1,
  '1-2': 2,
  '2-3': 3,
  '3-4.5': 4,
  'gt4.5': 5,
};

const DAIRY_POINTS: Record<DairyBand, number> = {
  never: 5,
  '0-1': 4,
  '1-2': 3,
  '2-3': 2,
  '3-4.5': 1,
  'gt4.5': 0,
};

const OLIVE_POINTS: Record<OliveBand, number> = {
  never: 0,
  rare: 1,
  'lt0.25': 2,
  '0.25-0.75': 3,
  '0.75-7': 4,
  daily: 5,
};

/** Omni stores heavy bands as fractional tokens so diet sum ≈ 0 while still flagging alcohol. */
const ALCOHOL_DIET_POINTS: Record<AlcoholBand, number> = {
  gt21: 0.04,
  '14-21': 0.03,
  '7-14': 0.02,
  '6-7': 1,
  '5-6': 2,
  '4-5': 3,
  '3-4': 4,
  lt3: 5,
  never: 0.05,
};

const WORK_POINTS: Record<WorkActivity, number> = {
  sedentary: 1,
  moderate: 2,
  high: 3,
};

const LEISURE_POINTS: Record<LeisureActivity, number> = {
  none: 0,
  under2h: 1,
  over2h: 2,
};

const DIET_HEALTHY_CUT = 31.5;
const HEAVY_PACK_YEARS = 20;

export function producePoints(band: ProduceBand): number {
  return PRODUCE_POINTS[band];
}

export function meatPoints(band: MeatBand): number {
  return MEAT_POINTS[band];
}

export function cerealFishPoints(band: CerealFishBand): number {
  return CEREAL_FISH_POINTS[band];
}

export function dairyPoints(band: DairyBand): number {
  return DAIRY_POINTS[band];
}

export function olivePoints(band: OliveBand): number {
  return OLIVE_POINTS[band];
}

export function alcoholDietPoints(band: AlcoholBand): number {
  return ALCOHOL_DIET_POINTS[band];
}

export function dietScore(input: Vision2020Input): number {
  return (
    producePoints(input.produce) +
    meatPoints(input.meat) +
    cerealFishPoints(input.cereals) +
    cerealFishPoints(input.fish) +
    dairyPoints(input.dairy) +
    olivePoints(input.oliveOil) +
    alcoholDietPoints(input.alcohol)
  );
}

/** Omni get_sport(trip, leisure, sport). */
export function outsideWorkScore(
  trip: LeisureActivity,
  leisure: LeisureActivity,
  sport: LeisureActivity,
): number {
  const x =
    LEISURE_POINTS[trip] + LEISURE_POINTS[leisure] + LEISURE_POINTS[sport];
  if (x < 2) return 1;
  if (x < 4) return 2;
  return 3;
}

export function activityScore(input: Vision2020Input): number {
  return (
    WORK_POINTS[input.workActivity] +
    outsideWorkScore(input.cycling, input.household, input.gym)
  );
}

export function packYears(
  smoking: SmokingStatus,
  cigarettesPerDay: number | null,
  smokingYears: number | null,
): number {
  if (smoking === 'never') return 0;
  if (cigarettesPerDay == null || smokingYears == null) return 0;
  if (!(cigarettesPerDay >= 0) || !(smokingYears >= 0)) return 0;
  return (cigarettesPerDay / 20) * smokingYears;
}

/** Omni get_risk(diet, activity, pack_years). */
export function baseRisk(
  diet: number,
  activity: number,
  packYearsValue: number,
): {
  risk: number;
  lowDiet: boolean;
  sedentary: boolean;
  heavySmoker: boolean;
} {
  const lowDiet = diet < DIET_HEALTHY_CUT;
  const sedentary = activity < 3;
  const heavySmoker = packYearsValue >= HEAVY_PACK_YEARS;
  let risk = 0;
  if (lowDiet) risk += 1;
  if (heavySmoker) risk += 1;
  if (sedentary) risk += 1;
  return { risk, lowDiet, sedentary, heavySmoker };
}

/** Omni get_score / get_no_score heavy-alcohol increment (sex: male=0, female=1). */
export function isHeavyAlcohol(sex: Sex, alcohol: AlcoholBand): boolean {
  if (alcohol === 'gt21') return true;
  if (sex === 'male' && alcohol === '14-21') return true;
  return false;
}

export function interpretScore(score: number): string {
  if (score === 0) {
    return 'risk of vision impairment not increased.';
  }
  return 'Increased risk of vision impairment.';
}

export function calculateVision2020(input: Vision2020Input): Vision2020Result {
  const diet = dietScore(input);
  const activity = activityScore(input);
  const py = packYears(
    input.smoking,
    input.cigarettesPerDay,
    input.smokingYears,
  );
  const { risk, lowDiet, sedentary, heavySmoker } = baseRisk(diet, activity, py);
  const heavyAlcohol = isHeavyAlcohol(input.sex, input.alcohol);
  const score = risk + (heavyAlcohol ? 1 : 0);
  const everSmoked = input.smoking !== 'never';

  return {
    score,
    dietScore: diet,
    activityScore: activity,
    packYears: py,
    lowDiet,
    sedentary,
    heavySmoker,
    heavyAlcohol,
    interpretation: interpretScore(score),
    scoreLabel: everSmoked
      ? 'SCORE (number of unhealthy behaviours)'
      : 'SCORE',
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}
