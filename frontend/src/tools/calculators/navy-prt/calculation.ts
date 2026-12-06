/**
 * Navy PRT composite scorer — Guide 5 (JUN 2021) lookup tables.
 */

import {
  CARDIO_LABELS,
  COMPOSITE_CATEGORIES,
  EVENT_MIN_POINTS,
  PRT_ALTITUDE_NOTE,
  PRT_SOURCE,
  TOTAL_MAX_POINTS,
  type AgeBand,
  type BandEventTables,
  type CardioEvent,
  type Elevation,
  type Sex,
  type Threshold,
  ageToBand,
  tablesFor,
} from './scoring-tables';
import type { NavyPrtEventScore, NavyPrtPerformanceRank, NavyPrtResult } from './types';

export {
  ageToBand,
  CARDIO_LABELS,
  EVENT_MIN_POINTS,
  TOTAL_MAX_POINTS,
};

export function toSeconds(min: number, sec: number): number {
  return min * 60 + sec;
}

const CARDIO_TABLE_KEY: Record<
  CardioEvent,
  keyof Pick<
    BandEventTables,
  'run15MiSec' | 'swim500YdSec' | 'swim450mSec' | 'row2kmSec'
>
> = {
  run15Mi: 'run15MiSec',
  swim500Yd: 'swim500YdSec',
  swim450m: 'swim450mSec',
  row2km: 'row2kmSec',
};

function scoreHigherBetter(raw: number, table: readonly Threshold[]): number {
  let best = 0;
  for (const [points, need] of table) {
    if (raw >= need) best = Math.max(best, points);
  }
  return best;
}

function scoreLowerBetter(raw: number, table: readonly Threshold[]): number {
  let best = 0;
  for (const [points, maxSec] of table) {
    if (raw <= maxSec) best = Math.max(best, points);
  }
  return best;
}

export function scorePushUps(
  reps: number,
  sex: Sex,
  age: AgeBand,
  elevation: Elevation,
): number {
  return scoreHigherBetter(
    reps,
    tablesFor(elevation)[sex][age].pushUps,
  );
}

export function scorePlankSec(
  sec: number,
  sex: Sex,
  age: AgeBand,
  elevation: Elevation,
): number {
  return scoreHigherBetter(
    sec,
    tablesFor(elevation)[sex][age].plankSec,
  );
}

export function scoreCardioSec(
  sec: number,
  cardio: CardioEvent,
  sex: Sex,
  age: AgeBand,
  elevation: Elevation,
): number {
  const key = CARDIO_TABLE_KEY[cardio];
  return scoreLowerBetter(sec, tablesFor(elevation)[sex][age][key]);
}

export function performanceRankFromTotal(
  total: number,
  allEventsPassed: boolean,
): NavyPrtPerformanceRank {
  if (!allEventsPassed || total < COMPOSITE_CATEGORIES.at(-1)!.minTotal) {
    return { category: 'Failure', level: '', label: 'Failure' };
  }
  for (const row of COMPOSITE_CATEGORIES) {
    if (total >= row.minTotal) {
      const label = row.level ? `${row.category} ${row.level}` : row.category;
      return { category: row.category, level: row.level, label };
    }
  }
  return { category: 'Failure', level: '', label: 'Failure' };
}

export interface NavyPrtNumericInput {
  sex: Sex;
  ageBand: AgeBand;
  elevation: Elevation;
  pushUps: number;
  plankSec: number;
  cardio: CardioEvent;
  cardioSec: number;
}

export function calculateNavyPrt(input: NavyPrtNumericInput): NavyPrtResult {
  const push = scorePushUps(
    input.pushUps,
    input.sex,
    input.ageBand,
    input.elevation,
  );
  const plank = scorePlankSec(
    input.plankSec,
    input.sex,
    input.ageBand,
    input.elevation,
  );
  const cardio = scoreCardioSec(
    input.cardioSec,
    input.cardio,
    input.sex,
    input.ageBand,
    input.elevation,
  );

  const cardioLabel = CARDIO_LABELS[input.cardio];
  const events: NavyPrtEventScore[] = [
    {
      key: 'pushUps',
      label: 'Push-ups (2 min)',
      points: push,
      passed: push >= EVENT_MIN_POINTS,
    },
    {
      key: 'plank',
      label: 'Forearm plank',
      points: plank,
      passed: plank >= EVENT_MIN_POINTS,
    },
    {
      key: 'cardio',
      label: cardioLabel,
      points: cardio,
      passed: cardio >= EVENT_MIN_POINTS,
    },
  ];

  const total = push + plank + cardio;
  const average = Math.round((total / 3) * 10) / 10;
  const allEventsPassed = events.every((e) => e.passed);
  const passed = allEventsPassed && total >= COMPOSITE_CATEGORIES.at(-1)!.minTotal;
  const performance = performanceRankFromTotal(total, allEventsPassed);

  const elevationLabel =
    input.elevation === 'atOrAbove5000'
      ? 'altitude ≥5,000 ft tables'
      : 'altitude <5,000 ft tables';

  return {
    total,
    average,
    events,
    allEventsPassed,
    passed,
    performance,
    ageBand: input.ageBand,
    elevation: input.elevation,
    cardioLabel,
    standardsLabel: `${PRT_SOURCE} · ${elevationLabel}`,
    standardsNote: PRT_ALTITUDE_NOTE,
    disclaimer:
      'Educational lookup from Guide 5 (JUN 2021). Official PFAs use current Navy Physical Readiness Program guides (e.g., Guide-5A). Alternate cardio events are CO-directed; this tool scores the four published swim/run/row tables only.',
  };
}