/**
 * Legacy USAF Fitness Assessment scorer (AC + PU + SU + run/walk).
 * Charts: AFI 36-2905 Attachment 14 / AFGM era. Educational only —
 * not current PFRA/WHtR standards (DAF updates through 2026).
 */

import {
  AFPT_LEGACY_EFFECTIVE,
  AFPT_SOURCE_PUBLICATION,
  SCORING_TABLES,
  WALK_VO2_MINIMA,
  WALK_VO2_POINTS,
  estimatedWalkVo2 as estimatedWalkVo2Fn,
  type AgeBand,
  type Sex,
  type Threshold,
} from './scoring-tables';
import type { AfptResult } from './types';

export function cmToIn(cm: number): number {
  return cm / 2.54;
}
export function inToCm(inches: number): number {
  return inches * 2.54;
}
export function toSeconds(min: number, sec: number): number {
  return min * 60 + sec;
}

export { estimatedWalkVo2Fn as estimatedWalkVo2 };

/** Age-band midpoint years for Rockport VO2 (Attachment 15). */
export function ageBandMidYears(band: AgeBand): number {
  switch (band) {
    case '<30':
      return 25;
    case '30-39':
      return 35;
    case '40-49':
      return 45;
    case '50-59':
      return 55;
    case '60+':
      return 62;
  }
}

function scoreHigherBetter(raw: number, table: readonly Threshold[]): number {
  let best = 0;
  for (const [points, need] of table) {
    if (raw >= need) best = Math.max(best, points);
  }
  return best;
}

function scoreLowerBetter(raw: number, table: readonly Threshold[]): number {
  let best = 0;
  for (const [points, need] of table) {
    if (raw <= need) best = Math.max(best, points);
  }
  return best;
}

export function scoreAcInches(
  inches: number,
  sex: Sex,
  age: AgeBand,
): number {
  return scoreLowerBetter(inches, SCORING_TABLES[sex][age].acInches);
}

export function scorePushUps(reps: number, sex: Sex, age: AgeBand): number {
  return scoreHigherBetter(reps, SCORING_TABLES[sex][age].pushUps);
}

export function scoreSitUps(reps: number, sex: Sex, age: AgeBand): number {
  return scoreHigherBetter(reps, SCORING_TABLES[sex][age].sitUps);
}

export function scoreRunSec(sec: number, sex: Sex, age: AgeBand): number {
  return scoreLowerBetter(sec, SCORING_TABLES[sex][age].runSec);
}

export function scoreWalkVo2(vo2: number, sex: Sex, age: AgeBand): number {
  return scoreHigherBetter(vo2, WALK_VO2_POINTS[sex][age]);
}

export interface AfptNumericInput {
  ageBand: AgeBand;
  sex: Sex;
  acInches: number;
  pushUps: number;
  sitUps: number;
  mode: 'run' | 'walk';
  runSec?: number;
  walkWeightLb?: number;
  walkHr?: number;
  walkTimeMin?: number;
}

function categoryFor(
  composite: number,
  componentsMet: boolean,
): AfptResult['category'] {
  if (!componentsMet || composite < 75) return 'Unsatisfactory';
  if (composite >= 90) return 'Excellent';
  return 'Satisfactory';
}

export function calculateAfpt(input: AfptNumericInput): AfptResult {
  const chart = SCORING_TABLES[input.sex][input.ageBand];
  const bodyComposition = scoreAcInches(
    input.acInches,
    input.sex,
    input.ageBand,
  );
  const pushUps = scorePushUps(input.pushUps, input.sex, input.ageBand);
  const sitUps = scoreSitUps(input.sitUps, input.sex, input.ageBand);

  let aerobicPoints = 0;
  let aerobicLabel = 'Run';
  let walkVo2: number | undefined;

  if (input.mode === 'run') {
    aerobicPoints = scoreRunSec(input.runSec ?? 0, input.sex, input.ageBand);
    aerobicLabel = 'Run';
  } else {
    const vo2 = estimatedWalkVo2Fn({
      weightLb: input.walkWeightLb ?? 0,
      ageYears: ageBandMidYears(input.ageBand),
      male: input.sex === 'male',
      timeMin: input.walkTimeMin ?? 0,
      hrBpm: input.walkHr ?? 0,
    });
    walkVo2 = Math.round(vo2 * 10) / 10;
    aerobicPoints = scoreWalkVo2(vo2, input.sex, input.ageBand);
    aerobicLabel = 'Walk (1.0-mile VO₂)';
  }

  const composite =
    Math.round(
      (bodyComposition + pushUps + sitUps + aerobicPoints) * 10,
    ) / 10;

  const minima = chart.minima;
  const walkMinVo2 = WALK_VO2_MINIMA[input.sex][input.ageBand];
  const aerobicMet =
    input.mode === 'run'
      ? aerobicPoints >= minima.runPoints
      : (walkVo2 ?? 0) >= walkMinVo2 && aerobicPoints >= minima.runPoints;

  const componentsMet =
    bodyComposition >= minima.acPoints &&
    pushUps >= minima.pushPoints &&
    sitUps >= minima.sitPoints &&
    aerobicMet;

  const passed = componentsMet && composite >= 75;
  const category = categoryFor(composite, componentsMet);

  return {
    composite,
    bodyComposition,
    pushUps,
    sitUps,
    aerobicPoints,
    aerobicLabel,
    category,
    componentsMet,
    passed,
    standardsLabel: `Legacy FA charts · ${AFPT_SOURCE_PUBLICATION} · ${AFPT_LEGACY_EFFECTIVE}`,
    disclaimer:
      'Educational legacy scorer (AC / push-ups / sit-ups / 1.5-mile run). Not the current DAF PFRA. Official walk alternate is the 1.0-mile timed walk scored via estimated VO₂ (Attachment 15–17), not a 2 km walk.',
    walkVo2,
  };
}
