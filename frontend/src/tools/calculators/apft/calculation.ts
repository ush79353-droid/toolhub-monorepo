/**
 * Legacy APFT scorer — educational (DA Form 705 / retired test).
 */

import {
  APFT_FORM,
  EVENT_MIN_POINTS,
  PUSH_UP_REPS,
  RUN_2MI_SEC,
  SIT_UP_REPS,
  TOTAL_MAX_POINTS,
  TOTAL_MIN_POINTS,
  ageToBand,
  type AgeBand,
  type AgeSexTables,
  type SexColumn,
  type Threshold,
} from './scoring-tables';
import type { ApftEventScore, ApftInput, ApftResult, Sex } from './types';

export function toSeconds(min: number, sec: number): number {
  return min * 60 + sec;
}

export function sexColumn(sex: Sex): SexColumn {
  return sex === 'male' ? 'mc' : 'f';
}

function scoreHigherBetter(raw: number, table: readonly Threshold[]): number {
  let best = 0;
  for (const [points, need] of table) {
    if (raw >= need) best = Math.max(best, points);
  }
  return best;
}

/** Run: max allowed seconds per row; between rows → lower points (DA 705). */
function scoreLowerBetter(raw: number, table: readonly Threshold[]): number {
  let best = 0;
  for (const [points, maxSec] of table) {
    if (raw <= maxSec) best = Math.max(best, points);
  }
  return best;
}

function tableFor(
  maps: AgeSexTables,
  age: AgeBand,
  col: SexColumn,
): readonly Threshold[] {
  return maps[age][col];
}

export function scorePushUps(
  reps: number,
  age: AgeBand,
  col: SexColumn,
): number {
  return scoreHigherBetter(reps, tableFor(PUSH_UP_REPS, age, col));
}

export function scoreSitUps(
  reps: number,
  age: AgeBand,
  _col: SexColumn,
): number {
  return scoreHigherBetter(reps, tableFor(SIT_UP_REPS, age, 'mc'));
}

export function scoreRunSec(
  sec: number,
  age: AgeBand,
  col: SexColumn,
): number {
  return scoreLowerBetter(sec, tableFor(RUN_2MI_SEC, age, col));
}

export interface ApftNumericInput {
  ageBand: AgeBand;
  sex: Sex;
  pushUps: number;
  sitUps: number;
  runSec: number;
}

export function calculateApft(input: ApftNumericInput): ApftResult {
  const col = sexColumn(input.sex);
  const pu = scorePushUps(input.pushUps, input.ageBand, col);
  const su = scoreSitUps(input.sitUps, input.ageBand, col);
  const run = scoreRunSec(input.runSec, input.ageBand, col);

  const events: ApftEventScore[] = [
    {
      key: 'pushUps',
      label: 'Push-ups (2 min)',
      points: pu,
      passed: pu >= EVENT_MIN_POINTS,
    },
    {
      key: 'sitUps',
      label: 'Sit-ups (2 min)',
      points: su,
      passed: su >= EVENT_MIN_POINTS,
    },
    {
      key: 'run',
      label: '2-mile run',
      points: run,
      passed: run >= EVENT_MIN_POINTS,
    },
  ];

  const total = pu + su + run;
  const allEventsPassed = events.every((e) => e.passed);

  return {
    total,
    events,
    allEventsPassed,
    passed: allEventsPassed && total >= TOTAL_MIN_POINTS,
    ageBand: input.ageBand,
    standardsLabel: `Legacy APFT — ${APFT_FORM}`,
    disclaimer:
      'Educational estimate from published DA Form 705 tables. The APFT is retired; ACFT and AFT replaced it as tests of record. Not an official DA Form 705 scorecard.',
  };
}

export function emptyResultPlaceholder(_input: ApftInput): null {
  return null;
}

export { ageToBand, EVENT_MIN_POINTS, TOTAL_MIN_POINTS, TOTAL_MAX_POINTS };