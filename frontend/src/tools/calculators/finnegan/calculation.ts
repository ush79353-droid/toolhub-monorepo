/**
 * Modified Finnegan Neonatal Abstinence Scoring System (educational).
 *
 * Item weights follow the classic Finnegan NAS chart used with this
 * mutually exclusive cry/sleep/Moro/tremor/temperature/respiration/stool
 * layout and independent symptom checkboxes. Disturbed vs undisturbed
 * tremors keep distinct scores. This page does not issue treatment orders
 * from a single score.
 *
 * Finnegan LP et al. Neonatal abstinence syndrome: assessment and management.
 * Addict Dis. 1975;2(1-2):141-158. (classic weighted item list)
 */

import type {
  CryChoice,
  FinneganInput,
  FinneganResult,
  MoroChoice,
  RespChoice,
  SleepChoice,
  StoolChoice,
  TempChoice,
  TremorChoice,
} from './types';

export const SOURCE_NOTE =
  'Modified Finnegan NAS item weights (classic Finnegan chart). Educational single-assessment sum — not a treatment algorithm.';

export const DISCLAIMER =
  'Educational neonatal abstinence scoring aid only. Not a diagnosis or automatic treatment order. Clinical decisions require serial scores and clinician judgment.';

const CRY: Record<CryChoice, number> = {
  normal: 0,
  excessive: 2,
  continuous: 3,
};

const SLEEP: Record<SleepChoice, number> = {
  normal: 0,
  lt3h: 1,
  lt2h: 2,
  lt1h: 3,
};

const MORO: Record<MoroChoice, number> = {
  normal: 0,
  hyperactive: 2,
  markedly: 3,
};

const TREMOR: Record<TremorChoice, number> = {
  none: 0,
  mildDisturbed: 1,
  modSevDisturbed: 2,
  mildUndisturbed: 3,
  modSevUndisturbed: 4,
};

const TEMP: Record<TempChoice, number> = {
  normal: 0,
  elevated: 1,
  high: 2,
};

const RESP: Record<RespChoice, number> = {
  normal: 0,
  gt60: 1,
  gt60Retractions: 2,
};

const STOOL: Record<StoolChoice, number> = {
  normal: 0,
  loose: 2,
  watery: 3,
};

export function calculateFinnegan(input: FinneganInput): FinneganResult {
  let total = 0;
  total += CRY[input.cry];
  total += SLEEP[input.sleep];
  total += MORO[input.moro];
  total += TREMOR[input.tremors];
  if (input.increasedTone) total += 2;
  if (input.excoriations) total += 1;
  if (input.myoclonicJerks) total += 3;
  if (input.generalizedConvulsions) total += 5;
  total += TEMP[input.temperature];
  total += RESP[input.respiration];
  if (input.sweating) total += 1;
  if (input.yawning) total += 1;
  if (input.mottling) total += 1;
  if (input.nasalStuffiness) total += 1;
  if (input.sneezing) total += 1;
  if (input.nasalFlaring) total += 2;
  if (input.excessiveSucking) total += 1;
  if (input.poorFeeding) total += 2;
  if (input.regurgitation) total += 2;
  if (input.projectileVomiting) total += 3;
  total += STOOL[input.stools];

  const interpretationNote =
    'Serial monitoring is typically every 2–4 hours. Published protocols often discuss pharmacologic thresholds such as three consecutive scores ≥8 or two consecutive scores ≥12 — those decisions are clinical and are not issued by this single-assessment calculator.';

  return {
    totalScore: total,
    interpretationNote,
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}
