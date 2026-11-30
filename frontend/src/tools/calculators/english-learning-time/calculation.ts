/**
 * English Learning Time — pure engine (ADR-018).
 *
 * Illustrative cumulative guided-learning-hour planning ranges (NOT official
 * CEFR-mandated hours). One consistent baseline profile is used for all
 * transitions (never mix lower/upper bounds across levels).
 *
 * Provenance note: ranges mirror commonly cited approximate planning bands
 * used by many schools (≈90–100 … 1000–1200 cumulative). They are editable
 * assumptions for scheduling only.
 */

import { addDaysToIsoDate } from '../loan/calculation';
import {
  CEFR_LEVELS,
  TRANSITION_EXAM_HINT,
  type CefrLevel,
  type CurrentLevel,
  type DurationUnit,
  type EnglishLearningTimeResult,
  type HourProfile,
  type IntensityRow,
  type StudyAllocation,
  type TransitionEstimate,
} from './types';

/** Cumulative hours by profile for completed level (Pre-A1 = 0). */
export const CUMULATIVE_HOURS: Record<
  HourProfile,
  Record<CefrLevel, number>
> = {
  lower: { A1: 90, A2: 180, B1: 350, B2: 500, C1: 700, C2: 1000 },
  typical: { A1: 95, A2: 190, B1: 375, B2: 550, C1: 750, C2: 1100 },
  higher: { A1: 100, A2: 200, B1: 400, B2: 600, C1: 800, C2: 1200 },
};

const LEVEL_INDEX: Record<CurrentLevel, number> = {
  preA1: -1,
  A1: 0,
  A2: 1,
  B1: 2,
  B2: 3,
  C1: 4,
  C2: 5,
};

export function toHours(value: number, unit: DurationUnit): number {
  return unit === 'minutes' ? value / 60 : value;
}

export function roundN(n: number, digits = 4): number {
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function weeksExact(hours: number, weekly: number): number | null {
  if (weekly <= 0) return null;
  if (hours <= 0) return 0;
  return hours / weekly;
}

export function weeksCeil(hours: number, weekly: number): number | null {
  const w = weeksExact(hours, weekly);
  if (w == null) return null;
  if (w === 0) return 0;
  return Math.ceil(w);
}

export function cumulativeHours(
  level: CurrentLevel,
  profile: HourProfile
): number {
  if (level === 'preA1') return 0;
  return CUMULATIVE_HOURS[profile][level];
}

export function transitionHours(
  from: CurrentLevel,
  to: CefrLevel,
  profile: HourProfile
): number {
  const a = cumulativeHours(from, profile);
  const b = cumulativeHours(to, profile);
  return Math.max(0, b - a);
}

export function remainingHoursWithProgress(
  from: CurrentLevel,
  to: CefrLevel,
  profile: HourProfile,
  progressPercent: number
): { hours: number; message: string | null } {
  const fromIdx = LEVEL_INDEX[from];
  const toIdx = LEVEL_INDEX[to];
  if (toIdx < fromIdx) {
    return {
      hours: 0,
      message:
        'Target level is below your current level. Choose a higher target or lower current level.',
    };
  }
  if (toIdx === fromIdx) {
    return { hours: 0, message: null };
  }

  // Progress applies only to the first incomplete transition segment
  const nextLevel =
    from === 'preA1' ? 'A1' : CEFR_LEVELS[fromIdx + 1]!;
  const firstSeg = transitionHours(from, nextLevel, profile);
  const progress = Math.min(100, Math.max(0, progressPercent));
  const firstRemaining = firstSeg * (1 - progress / 100);

  let rest = 0;
  if (LEVEL_INDEX[to] > LEVEL_INDEX[nextLevel]) {
    rest = transitionHours(nextLevel, to, profile);
  }

  return { hours: firstRemaining + rest, message: null };
}

export function lessonWeeklyHours(
  duration: number,
  unit: DurationUnit,
  lessons: number
): number {
  return toHours(duration, unit) * lessons;
}

export function calendarWeeksFromActive(
  activeWeeks: number,
  breakWeeksPerYear: number,
  vacationWeeks: number,
  missedWeeks: number
): number {
  // Active study weeks needed; stretch calendar by annual break ratio + one-time vacation/missed
  const annualBreak = Math.min(51, Math.max(0, breakWeeksPerYear));
  const activePerYear = Math.max(1, 52 - annualBreak);
  const stretched =
    activeWeeks <= 0 ? 0 : (activeWeeks * 52) / activePerYear;
  return stretched + Math.max(0, vacationWeeks) + Math.max(0, missedWeeks);
}

export function completionDateIso(
  startIso: string,
  calendarWeeks: number
): string {
  const days = Math.ceil(calendarWeeks * 7);
  return addDaysToIsoDate(startIso, days);
}

export function buildTransitionTable(
  weeklyHours: number,
  profile: HourProfile
): TransitionEstimate[] {
  const pairs: [CefrLevel, CefrLevel][] = [
    ['A1', 'A2'],
    ['A2', 'B1'],
    ['B1', 'B2'],
    ['B2', 'C1'],
    ['C1', 'C2'],
  ];
  const rows: TransitionEstimate[] = pairs.map(([from, to]) => {
    const hours = transitionHours(from, to, profile);
    const key = `${from}-${to}`;
    return {
      from,
      to,
      label: `${from} → ${to}`,
      examHint: TRANSITION_EXAM_HINT[key] ?? '',
      hours,
      weeksExact: weeksExact(hours, weeklyHours),
      weeksCeil: weeksCeil(hours, weeklyHours),
    };
  });
  const full = transitionHours('A1', 'C2', profile);
  rows.push({
    from: 'A1',
    to: 'C2',
    label: 'A1 → C2',
    examHint: 'Full A1–C2 path',
    hours: full,
    weeksExact: weeksExact(full, weeklyHours),
    weeksCeil: weeksCeil(full, weeklyHours),
  });
  return rows;
}

export function intensityRows(
  remainingHours: number,
  plans: { name: string; weeklyHours: number }[],
  startDate: string,
  breakWeeksPerYear: number,
  vacationWeeks: number,
  missedWeeks: number
): IntensityRow[] {
  return plans.map((p) => {
    const we = weeksExact(remainingHours, p.weeklyHours) ?? 0;
    const wc = weeksCeil(remainingHours, p.weeklyHours) ?? 0;
    const cal = calendarWeeksFromActive(
      we,
      breakWeeksPerYear,
      vacationWeeks,
      missedWeeks
    );
    return {
      name: p.name,
      weeklyHours: p.weeklyHours,
      weeksExact: roundN(we, 4),
      weeksCeil: wc,
      monthsApprox: roundN(cal / 4.345, 2),
      completionDate:
        p.weeklyHours > 0 && remainingHours > 0
          ? completionDateIso(startDate, cal)
          : remainingHours === 0
            ? startDate
            : null,
    };
  });
}

export function allocationHours(
  weekly: number,
  alloc: StudyAllocation
): Record<keyof StudyAllocation, number> {
  const keys = Object.keys(alloc) as (keyof StudyAllocation)[];
  const out = {} as Record<keyof StudyAllocation, number>;
  for (const k of keys) {
    out[k] = roundN((weekly * alloc[k]) / 100, 3);
  }
  return out;
}

export function allocationSum(alloc: StudyAllocation): number {
  return (
    alloc.vocabulary +
    alloc.grammar +
    alloc.listening +
    alloc.speaking +
    alloc.reading +
    alloc.writing +
    alloc.review
  );
}

export function computeEnglishLearningTime(params: {
  lessonDuration: number;
  lessonUnit: DurationUnit;
  lessonsPerWeek: number;
  selfHoursPerDay: number;
  selfDaysPerWeek: number;
  conversationHours: number;
  practiceHours: number;
  includeSelf: boolean;
  hourProfile: HourProfile;
  currentLevel: CurrentLevel;
  targetLevel: CefrLevel;
  progressPercent: number;
  startDate: string;
  breakWeeksPerYear: number;
  vacationWeeks: number;
  missedWeeks: number;
  includeBreaks: boolean;
  targetDate: string | null;
  studyDaysPerWeek: number;
  lightHours: number;
  regularHours: number;
  intensiveHours: number;
  veryIntensiveHours: number;
  allocation: StudyAllocation;
}): EnglishLearningTimeResult {
  const lessonHours = lessonWeeklyHours(
    params.lessonDuration,
    params.lessonUnit,
    params.lessonsPerWeek
  );
  const selfHours = params.includeSelf
    ? params.selfHoursPerDay * params.selfDaysPerWeek
    : 0;
  const conversation = params.includeSelf ? params.conversationHours : 0;
  const practice = params.includeSelf ? params.practiceHours : 0;
  const totalWeekly = lessonHours + selfHours + conversation + practice;

  const { hours: remaining, message } = remainingHoursWithProgress(
    params.currentLevel,
    params.targetLevel,
    params.hourProfile,
    params.progressPercent
  );

  const warnings: string[] = [];
  if (totalWeekly <= 0 && remaining > 0) {
    warnings.push(
      'Add study hours to calculate your estimated learning timeline.'
    );
  }

  const we = weeksExact(remaining, totalWeekly);
  const wc = weeksCeil(remaining, totalWeekly);
  const breakY = params.includeBreaks ? params.breakWeeksPerYear : 0;
  const vac = params.includeBreaks ? params.vacationWeeks : 0;
  const miss = params.includeBreaks ? params.missedWeeks : 0;
  const calWeeks =
    we == null ? null : calendarWeeksFromActive(we, breakY, vac, miss);

  let completion: string | null = null;
  if (remaining === 0) completion = params.startDate;
  else if (calWeeks != null && totalWeekly > 0)
    completion = completionDateIso(params.startDate, calWeeks);

  let reverseWeekly: number | null = null;
  if (params.targetDate && remaining > 0) {
    // available weeks from start to target (calendar)
    const start = params.startDate;
    const end = params.targetDate;
    const days =
      (Date.UTC(
        Number(end.slice(0, 4)),
        Number(end.slice(5, 7)) - 1,
        Number(end.slice(8, 10))
      ) -
        Date.UTC(
          Number(start.slice(0, 4)),
          Number(start.slice(5, 7)) - 1,
          Number(start.slice(8, 10))
        )) /
      86_400_000;
    const availWeeks = days / 7;
    if (availWeeks > 0) {
      // convert calendar weeks to approx active weeks removing break ratio
      const activePerYear = Math.max(1, 52 - breakY);
      const activeAvail = (availWeeks * activePerYear) / 52 - vac - miss;
      if (activeAvail > 0) reverseWeekly = remaining / activeAvail;
      else
        warnings.push(
          'Target date leaves no available study weeks after breaks.'
        );
    }
  }

  const daily =
    params.studyDaysPerWeek > 0 && totalWeekly > 0
      ? totalWeekly / params.studyDaysPerWeek
      : null;

  const transitions = buildTransitionTable(
    totalWeekly > 0 ? totalWeekly : 6,
    params.hourProfile
  );

  const intensity = intensityRows(
    remaining,
    [
      { name: 'Light', weeklyHours: params.lightHours },
      { name: 'Regular', weeklyHours: params.regularHours },
      { name: 'Intensive', weeklyHours: params.intensiveHours },
      { name: 'Very intensive', weeklyHours: params.veryIntensiveHours },
    ],
    params.startDate,
    breakY,
    vac,
    miss
  );

  const formulaSteps = [
    `Lesson hours/week = ${params.lessonsPerWeek} × ${roundN(toHours(params.lessonDuration, params.lessonUnit), 4)} h = ${roundN(lessonHours, 4)} h`,
    params.includeSelf
      ? `Self + conversation + practice = ${roundN(selfHours + conversation + practice, 4)} h`
      : 'Self-study extras off',
    `Total weekly = ${roundN(totalWeekly, 4)} h`,
    `Remaining hours (${params.hourProfile}): ${roundN(remaining, 2)}`,
    we != null
      ? `Weeks = ${roundN(remaining, 2)} / ${roundN(totalWeekly, 4)} ≈ ${roundN(we, 4)} (ceil ${wc})`
      : 'Weeks unavailable (zero weekly hours)',
  ];

  return {
    lessonHoursWeekly: roundN(lessonHours, 4),
    selfHoursWeekly: roundN(selfHours, 4),
    conversationHoursWeekly: roundN(conversation, 4),
    practiceHoursWeekly: roundN(practice, 4),
    totalWeeklyHours: roundN(totalWeekly, 4),
    hourProfile: params.hourProfile,
    currentLevel: params.currentLevel,
    targetLevel: params.targetLevel,
    remainingHours: roundN(remaining, 4),
    progressPercent: params.progressPercent,
    levelMessage: message,
    weeksExact: we != null ? roundN(we, 4) : null,
    weeksCeil: wc,
    monthsApprox: calWeeks != null ? roundN(calWeeks / 4.345, 2) : null,
    yearsApprox: calWeeks != null ? roundN(calWeeks / 52, 3) : null,
    activeStudyWeeks: we != null ? roundN(we, 4) : null,
    calendarWeeks: calWeeks != null ? roundN(calWeeks, 4) : null,
    startDate: params.startDate,
    completionDate: completion,
    reverseWeeklyHours:
      reverseWeekly != null ? roundN(reverseWeekly, 4) : null,
    dailyHours: daily != null ? roundN(daily, 4) : null,
    dailyMinutes: daily != null ? roundN(daily * 60, 1) : null,
    transitions,
    intensity,
    allocation: params.allocation,
    allocationHours: allocationHours(totalWeekly, params.allocation),
    explanation:
      remaining === 0 && !message
        ? 'No additional transition hours under the selected model.'
        : `About ${roundN(remaining, 1)} hours remaining at ${roundN(totalWeekly, 2)} h/week.`,
    formulaSteps,
    warnings,
  };
}

export function formatResultSummary(
  result: EnglishLearningTimeResult,
  pageUrl: string
): string {
  return [
    'Omega Calculators',
    'English Learning Time Calculator',
    '',
    `Current Level: ${result.currentLevel}`,
    `Target Level: ${result.targetLevel}`,
    `Weekly Study Hours: ${result.totalWeeklyHours}`,
    `Estimated Remaining Hours: ${result.remainingHours}`,
    `Estimated Duration: ${result.weeksCeil ?? '—'} weeks (ceil)`,
    `Estimated Completion: ${result.completionDate ?? '—'}`,
    '',
    'Hour assumptions are illustrative planning ranges — not official CEFR mandates.',
    pageUrl,
  ].join('\n');
}

export { addDaysToIsoDate };
