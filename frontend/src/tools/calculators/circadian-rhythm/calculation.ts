/**
 * Circadian Rhythm Calculator — sleep-timing estimate from target wake time.
 *
 * bedtime = wake − latency − Σ(cycle lengths for N cycles)
 * Default cycle length 90 minutes; latency default 15.
 *
 * Educational sleep-timing arithmetic only — does not measure or reset
 * circadian phase / chronotype.
 */

import type { CircadianResult, CircadianSuggestion } from './types';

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

export function buildBedtimeSuggestions(
  wakeMinutes: number,
  latencyMinutes: number,
  cycleMinutes: number[]
): CircadianSuggestion[] {
  return SUGGESTION_CYCLE_COUNTS.map((cycles) => {
    const sleepMinutes = sumCycleMinutes(cycleMinutes, cycles);
    const totalMinutes = latencyMinutes + sleepMinutes;
    const bed = wakeMinutes - totalMinutes;
    return {
      cycles,
      sleepMinutes,
      totalMinutes,
      bedtimeLabel: formatMinutesAsClock(bed),
    };
  });
}

export function calculateCircadian(input: {
  latencyMinutes: number;
  wakeMinutes: number;
  cycleMinutes: number[];
}): CircadianResult {
  return {
    latencyMinutes: input.latencyMinutes,
    cycleMinutesUsed: input.cycleMinutes,
    bedtimeSuggestions: buildBedtimeSuggestions(
      input.wakeMinutes,
      input.latencyMinutes,
      input.cycleMinutes
    ),
    disclaimer:
      'Estimates bedtimes by subtracting sleep-cycle lengths and fall-asleep latency from a target wake time. This is sleep-timing arithmetic — not a measurement or reset of circadian phase.',
  };
}
