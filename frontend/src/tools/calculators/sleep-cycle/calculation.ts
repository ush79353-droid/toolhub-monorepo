/**
 * Sleep-cycle bedtime/wake suggestions (average cycle model).
 *
 * Wake suggestions: bedtime + latency + N × cycleLength
 * Bedtime suggestions: wake − latency − N × cycleLength
 * Default cycle length 90; N ∈ {3,4,5,6}
 *
 * Educational average-time estimate — not sleep-stage monitoring.
 */

import type { SleepCycleMode, SleepCycleResult, SleepCycleSuggestion } from './types';

export const CYCLE_COUNTS = [3, 4, 5, 6] as const;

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

export function calculateSleepCycle(input: {
  mode: SleepCycleMode;
  clockMinutes: number;
  latencyMinutes: number;
  cycleLengthMinutes: number;
}): SleepCycleResult {
  const suggestions: SleepCycleSuggestion[] = CYCLE_COUNTS.map((cycles) => {
    const sleepMinutes = cycles * input.cycleLengthMinutes;
    const total = input.latencyMinutes + sleepMinutes;
    const time =
      input.mode === 'bedtime'
        ? input.clockMinutes + total
        : input.clockMinutes - total;
    return {
      cycles,
      sleepMinutes,
      timeLabel: formatMinutesAsClock(time),
    };
  });
  return {
    mode: input.mode,
    suggestions,
    disclaimer:
      'Average sleep-cycle schedule (often ~90 min). Educational estimate only — not sleep-stage monitoring.',
  };
}
