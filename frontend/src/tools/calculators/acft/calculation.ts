/**
 * Historical Army Combat Fitness Test (ACFT) scorer — educational.
 * Replaced by Army Fitness Test (AFT) effective 1 June 2025.
 * Uses age/sex-neutral MOS physical-demand scale (Heavy/Significant/Moderate).
 */

import {
  DEMAND_MIN_POINTS,
  HRP_REPS,
  LTK_REPS,
  MDL_LB,
  PLK_SEC,
  RUN_SEC,
  SDC_SEC,
  SPT_M,
  type DemandCategory,
} from './scoring-tables';
import type { AcftResult, CoreEvent, DistanceUnit, WeightUnit } from './types';

export function lbToKg(lb: number): number {
  return lb * 0.45359237;
}
export function kgToLb(kg: number): number {
  return kg / 0.45359237;
}
export function mToFt(m: number): number {
  return m / 0.3048;
}
export function ftToM(ft: number): number {
  return ft * 0.3048;
}

export function toSeconds(min: number, sec: number): number {
  return min * 60 + sec;
}

function scoreHigherBetter(
  raw: number,
  table: ReadonlyArray<readonly [number, number]>,
): number {
  let best = 0;
  for (const [points, need] of table) {
    if (raw >= need) {
      best = Math.max(best, points);
    }
  }
  return best;
}

function scoreLowerBetter(
  raw: number,
  table: ReadonlyArray<readonly [number, number]>,
): number {
  let best = 0;
  for (const [points, need] of table) {
    if (raw <= need) {
      best = Math.max(best, points);
    }
  }
  return best;
}

export function scoreDeadliftLb(lb: number): number {
  return scoreHigherBetter(lb, MDL_LB);
}
export function scorePowerThrowM(m: number): number {
  return scoreHigherBetter(m, SPT_M);
}
export function scorePushUps(reps: number): number {
  return scoreHigherBetter(reps, HRP_REPS);
}
export function scoreSdcSec(sec: number): number {
  return scoreLowerBetter(sec, SDC_SEC);
}
export function scoreLegTucks(reps: number): number {
  return scoreHigherBetter(reps, LTK_REPS);
}
export function scorePlankSec(sec: number): number {
  return scoreHigherBetter(sec, PLK_SEC);
}
export function scoreRunSec(sec: number): number {
  return scoreLowerBetter(sec, RUN_SEC);
}

export function calculateAcft(input: {
  demand: DemandCategory;
  coreEvent: CoreEvent;
  deadliftLb: number;
  powerThrowM: number;
  pushUps: number;
  sdcSec: number;
  legTucks: number;
  plankSec: number;
  runSec: number;
}): AcftResult | null {
  const minRequired = DEMAND_MIN_POINTS[input.demand];
  const mdl = scoreDeadliftLb(input.deadliftLb);
  const spt = scorePowerThrowM(input.powerThrowM);
  const hrp = scorePushUps(input.pushUps);
  const sdc = scoreSdcSec(input.sdcSec);
  const core =
    input.coreEvent === 'plank'
      ? scorePlankSec(input.plankSec)
      : scoreLegTucks(input.legTucks);
  const run = scoreRunSec(input.runSec);

  const events = [
    { key: 'mdl', label: '3-rep max deadlift', points: mdl, passed: mdl >= minRequired },
    { key: 'spt', label: 'Standing power throw', points: spt, passed: spt >= minRequired },
    { key: 'hrp', label: 'Hand-release push-ups', points: hrp, passed: hrp >= minRequired },
    { key: 'sdc', label: 'Sprint-drag-carry', points: sdc, passed: sdc >= minRequired },
    {
      key: 'core',
      label: input.coreEvent === 'plank' ? 'Plank' : 'Leg tuck',
      points: core,
      passed: core >= minRequired,
    },
    { key: 'run', label: 'Two-mile run', points: run, passed: run >= minRequired },
  ];

  const total = events.reduce((s, e) => s + e.points, 0);
  const allEventsPassed = events.every((e) => e.passed);
  return {
    total,
    minRequired,
    events,
    allEventsPassed,
    categoryPassed: allEventsPassed,
    disclaimer:
      'Historical ACFT (Army Combat Fitness Test) educational scorer using age/sex-neutral MOS demand standards. The US Army replaced ACFT with the Army Fitness Test (AFT) effective 1 June 2025 — do not use this as the current test of record.',
  };
}

export function normalizeDeadlift(
  value: number,
  unit: WeightUnit,
): number {
  return unit === 'kg' ? kgToLb(value) : value;
}

export function normalizeThrow(
  value: number,
  unit: DistanceUnit,
): number {
  return unit === 'ft' ? ftToM(value) : value;
}
