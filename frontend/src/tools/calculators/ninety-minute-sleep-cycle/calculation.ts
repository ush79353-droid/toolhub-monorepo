/**
 * 90-minute sleep-cycle scheduling (pure, ADR-018).
 *
 * Wake time = bedtime + latency + sum(cycle lengths for N cycles)
 * Bedtime = wake time − latency − sum(cycle lengths for N cycles)
 * Clock arithmetic wraps across midnight.
 *
 * Sources:
 * - National Sleep Foundation sleep duration recommendations (Hirshkowitz et al., Sleep Health 2015)
 * - Shen X, Wu Y, Zhang D. Nighttime sleep duration… all-cause mortality meta-analysis.
 *   Scientific Reports 2016;6:21480. Nighttime RRs vs 7 h/day.
 *
 * Educational only — cycle length is an average; individual REM/NREM timing varies.
 */

import type {
  CycleSuggestion,
  MortalityRiskResult,
  NinetyMinuteSleepCycleResult,
} from './types';

/** Cycle counts shown in each suggestion panel (four rows). */
export const SUGGESTION_CYCLE_COUNTS = [3, 4, 5, 6] as const;

/**
 * Nighttime sleep duration RRs vs 7 h/day (Shen et al. 2016, Sci Rep).
 * percentIncrease = round((RR − 1) × 100).
 */
export const NIGHTTIME_MORTALITY_RR: Readonly<Record<number, number>> = {
  4: 1.07,
  5: 1.04,
  6: 1.01,
  7: 1.0,
  8: 1.07,
  9: 1.21,
  10: 1.37,
  11: 1.55,
};

export const MORTALITY_SOURCE =
  'Shen X, Wu Y, Zhang D. Sci Rep. 2016;6:21480. Nighttime sleep vs 7 h/day; adults without CVD/cancer at baseline may differ. Educational association only — not an individual prognosis.';

export function parseClockToMinutes(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const m = /^(\d{1,2}):(\d{2})$/.exec(trimmed);
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (!Number.isInteger(h) || !Number.isInteger(min)) return null;
  if (h < 0 || h > 23 || min < 0 || min > 59) return null;
  return h * 60 + min;
}

export function formatMinutesAsClock(totalMinutes: number): string {
  const day = ((totalMinutes % 1440) + 1440) % 1440;
  const h = Math.floor(day / 60);
  const m = day % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function sumCycleMinutes(
  cycleMinutes: number[],
  cycles: number
): number {
  let sum = 0;
  for (let i = 0; i < cycles; i += 1) {
    const len = cycleMinutes[i] ?? cycleMinutes[cycleMinutes.length - 1];
    if (!Number.isFinite(len) || len <= 0) {
      throw new Error('Invalid cycle length');
    }
    sum += len;
  }
  return sum;
}

export function buildWakeSuggestions(
  bedtimeMinutes: number,
  latencyMinutes: number,
  cycleMinutes: number[]
): CycleSuggestion[] {
  return SUGGESTION_CYCLE_COUNTS.map((cycles) => {
    const sleepMinutes = sumCycleMinutes(cycleMinutes, cycles);
    const totalMinutes = latencyMinutes + sleepMinutes;
    const wake = bedtimeMinutes + totalMinutes;
    return {
      cycles,
      sleepMinutes,
      totalMinutes,
      timeLabel: formatMinutesAsClock(wake),
    };
  });
}

export function buildBedtimeSuggestions(
  wakeMinutes: number,
  latencyMinutes: number,
  cycleMinutes: number[]
): CycleSuggestion[] {
  return SUGGESTION_CYCLE_COUNTS.map((cycles) => {
    const sleepMinutes = sumCycleMinutes(cycleMinutes, cycles);
    const totalMinutes = latencyMinutes + sleepMinutes;
    const bed = wakeMinutes - totalMinutes;
    return {
      cycles,
      sleepMinutes,
      totalMinutes,
      timeLabel: formatMinutesAsClock(bed),
    };
  });
}

export function mortalityForHours(hours: number): MortalityRiskResult | null {
  if (!Number.isInteger(hours) || !(hours in NIGHTTIME_MORTALITY_RR)) {
    return null;
  }
  const relativeRisk = NIGHTTIME_MORTALITY_RR[hours];
  const percentIncrease = Math.round((relativeRisk - 1) * 100);
  return {
    hours,
    relativeRisk,
    percentIncrease,
    sourceNote: MORTALITY_SOURCE,
  };
}

export function calculateNinetyMinuteSleepCycle(input: {
  latencyMinutes: number;
  cycleMinutes: number[];
  bedtimeMinutes: number | null;
  wakeMinutes: number | null;
  averageSleepHours: number | null;
}): NinetyMinuteSleepCycleResult {
  const wakeSuggestions =
    input.bedtimeMinutes === null
      ? []
      : buildWakeSuggestions(
          input.bedtimeMinutes,
          input.latencyMinutes,
          input.cycleMinutes
        );
  const bedtimeSuggestions =
    input.wakeMinutes === null
      ? []
      : buildBedtimeSuggestions(
          input.wakeMinutes,
          input.latencyMinutes,
          input.cycleMinutes
        );

  return {
    latencyMinutes: input.latencyMinutes,
    cycleMinutesUsed: [...input.cycleMinutes],
    wakeSuggestions,
    bedtimeSuggestions,
    mortality:
      input.averageSleepHours === null
        ? null
        : mortalityForHours(input.averageSleepHours),
    disclaimer:
      'Educational sleep-cycle timing only. Average ~90-minute cycles do not precisely predict your REM/NREM stages. Mortality figures are population associations from published meta-analysis — not a personal medical risk score. Consult a clinician for sleep disorders.',
  };
}
