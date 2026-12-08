/**
 * Army Fitness Test (AFT) scorer — educational.
 * Scales: approved 15 May 2025, effective 1 June 2025 (army.mil/aft).
 */

import {
  AFT_APPROVED,
  AFT_EFFECTIVE,
  ALTERNATE_MAX_SEC,
  COMBAT_TOTAL_MIN,
  EVENT_MIN_POINTS,
  GENERAL_TOTAL_MIN,
  HRP_REPS,
  MDL_LB,
  PLK_SEC,
  RUN_SEC,
  SDC_SEC,
  type AgeBand,
  type AgeSexTables,
  type AlternateKind,
  type AftStandard,
  type SexColumn,
  type Threshold,
} from './scoring-tables';
import type { AftEventScore, AftInput, AftResult, Sex } from './types';

export function lbToKg(lb: number): number {
  return lb * 0.45359237;
}
export function kgToLb(kg: number): number {
  return kg / 0.45359237;
}

export function toSeconds(min: number, sec: number): number {
  return min * 60 + sec;
}

export function sexColumn(standard: AftStandard, sex: Sex): SexColumn {
  if (standard === 'combat') return 'mc';
  return sex === 'male' ? 'mc' : 'f';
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

function tableFor(
  maps: AgeSexTables,
  age: AgeBand,
  col: SexColumn,
): readonly Threshold[] {
  return maps[age][col];
}

export function scoreDeadliftLb(
  lb: number,
  age: AgeBand,
  col: SexColumn,
): number {
  return scoreHigherBetter(lb, tableFor(MDL_LB, age, col));
}

export function scorePushUps(
  reps: number,
  age: AgeBand,
  col: SexColumn,
): number {
  return scoreHigherBetter(reps, tableFor(HRP_REPS, age, col));
}

export function scoreSdcSec(
  sec: number,
  age: AgeBand,
  col: SexColumn,
): number {
  return scoreLowerBetter(sec, tableFor(SDC_SEC, age, col));
}

export function scorePlankSec(
  sec: number,
  age: AgeBand,
  col: SexColumn,
): number {
  return scoreHigherBetter(sec, tableFor(PLK_SEC, age, col));
}

export function scoreRunSec(
  sec: number,
  age: AgeBand,
  col: SexColumn,
): number {
  return scoreLowerBetter(sec, tableFor(RUN_SEC, age, col));
}

export function alternateGo(
  kind: AlternateKind,
  sec: number,
  age: AgeBand,
  col: SexColumn,
): boolean {
  const max = ALTERNATE_MAX_SEC[kind][age][col];
  return sec <= max;
}

export interface AftNumericInput {
  ageBand: AgeBand;
  standard: AftStandard;
  sex: Sex;
  deadliftLb: number;
  pushUps: number;
  sdcSec: number;
  plankSec: number;
  runSec: number | null;
  medicalAlternate: boolean;
  alternateKind: AlternateKind;
  altSec: number | null;
}

export function calculateAft(input: AftNumericInput): AftResult {
  const col = sexColumn(input.standard, input.sex);
  const minRequired =
    input.standard === 'combat' ? COMBAT_TOTAL_MIN : GENERAL_TOTAL_MIN;

  const mdlPts = scoreDeadliftLb(input.deadliftLb, input.ageBand, col);
  const hrpPts = scorePushUps(input.pushUps, input.ageBand, col);
  const sdcPts = scoreSdcSec(input.sdcSec, input.ageBand, col);
  const plkPts = scorePlankSec(input.plankSec, input.ageBand, col);

  const events: AftEventScore[] = [
    {
      key: 'mdl',
      label: '3-Rep Max Deadlift',
      points: mdlPts,
      passed: mdlPts >= EVENT_MIN_POINTS,
    },
    {
      key: 'hrp',
      label: 'Hand-Release Push-Ups',
      points: hrpPts,
      passed: hrpPts >= EVENT_MIN_POINTS,
    },
    {
      key: 'sdc',
      label: 'Sprint-Drag-Carry',
      points: sdcPts,
      passed: sdcPts >= EVENT_MIN_POINTS,
    },
    {
      key: 'plk',
      label: 'Plank',
      points: plkPts,
      passed: plkPts >= EVENT_MIN_POINTS,
    },
  ];

  let runPts = 0;
  let runPassed = false;
  if (input.medicalAlternate) {
    const go =
      input.altSec != null &&
      alternateGo(input.alternateKind, input.altSec, input.ageBand, col);
    events.push({
      key: 'alt',
      label: `Alternate (${input.alternateKind})`,
      points: null,
      passed: go,
      detail: go ? 'Go' : 'No-Go',
    });
    runPassed = go;
  } else {
    runPts = scoreRunSec(input.runSec ?? 0, input.ageBand, col);
    runPassed = runPts >= EVENT_MIN_POINTS;
    events.push({
      key: 'run',
      label: 'Two-Mile Run',
      points: runPts,
      passed: runPassed,
    });
  }

  const scored = events
    .map((e) => e.points)
    .filter((p): p is number => p != null);
  const total = scored.reduce((a, b) => a + b, 0);
  const allEventsPassed = events.every((e) => e.passed);
  const standardPassed =
    allEventsPassed &&
    (input.medicalAlternate
      ? total >= minRequired - EVENT_MIN_POINTS // four scored events; alternate is Go/No-Go
      : total >= minRequired);

  // Official policy: alternate is Go/No-Go and does not award 0–100 points.
  // Overall still requires the remaining events to meet per-event minima and
  // the composite floor on the scored events (typically 240 general / 280 combat
  // if treating the alternate as satisfying the fifth-event requirement).
  // Omni-style UX: show scored total from four events + Go/No-Go; pass if
  // all minima met and scored total + 60 (credit for go) >= standard floor,
  // matching common educational calculators that credit a go as 60 points.
  let passTotal = total;
  const displayMin = minRequired;
  if (input.medicalAlternate) {
    passTotal = total + (runPassed ? EVENT_MIN_POINTS : 0);
  }

  return {
    total: input.medicalAlternate ? passTotal : total,
    minRequired: displayMin,
    events,
    allEventsPassed,
    standardPassed:
      allEventsPassed &&
      (input.medicalAlternate ? passTotal >= minRequired : total >= minRequired),
    standardsLabel: `AFT scales approved ${AFT_APPROVED}, effective ${AFT_EFFECTIVE}`,
    disclaimer:
      'Educational estimate using published Army AFT scoring scales. Not an official scorecard or DA Form 705.',
  };
}

/** Convenience for tests with string form fields already parsed. */
export function calculateFromFormNumbers(
  input: Omit<AftNumericInput, never>,
): AftResult {
  return calculateAft(input);
}

export function emptyResultPlaceholder(_input: AftInput): null {
  return null;
}
