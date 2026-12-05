/**
 * Sleep-time bedtime suggestions from a target wake clock.
 *
 * bedtime = wake − latency − sum(cycle lengths for N)
 * Default cycle length 90 min; N ∈ {3,4,5,6}
 * Fixture: wake 07:00, latency 15, 5×90 → 23:15
 *
 * Educational average-cycle guidance — not sleep-stage diagnosis.
 */

import type { SleepTimeResult, SleepTimeSuggestion } from './types';

export const SUGGESTION_CYCLE_COUNTS = [3, 4, 5, 6] as const;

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
  cycles: number,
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

export function calculateSleepTime(input: {
  wakeMinutes: number;
  latencyMinutes: number;
  cycleMinutes: number[];
}): SleepTimeResult {
  const suggestions: SleepTimeSuggestion[] = SUGGESTION_CYCLE_COUNTS.map(
    (cycles) => {
      const sleepMinutes = sumCycleMinutes(input.cycleMinutes, cycles);
      const totalMinutes = input.latencyMinutes + sleepMinutes;
      const bed = input.wakeMinutes - totalMinutes;
      return {
        cycles,
        sleepMinutes,
        totalMinutes,
        timeLabel: formatMinutesAsClock(bed),
      };
    },
  );
  return {
    suggestions,
    disclaimer:
      'Approximate sleep-cycle bedtime guidance (default 90 min cycles). Educational only — not a sleep-stage diagnosis.',
  };
}
