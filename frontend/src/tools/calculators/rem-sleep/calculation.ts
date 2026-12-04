/**
 * Illustrative REM-end times from an average sleep-cycle model.
 *
 * sleep onset = bedtime + latency
 * REM marker after cycle k = onset + k × cycleLength (default 90 min)
 * wake-up = REM marker after N cycles
 *
 * This does NOT predict true polysomnographic REM stages — educational
 * schedule only.
 */

import type { RemSleepResult } from './types';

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

export function calculateRemSleep(input: {
  bedtimeMinutes: number;
  latencyMinutes: number;
  cycleCount: number;
  cycleLengthMinutes: number;
}): RemSleepResult {
  const onset = input.bedtimeMinutes + input.latencyMinutes;
  const remEndLabels: string[] = [];
  for (let k = 1; k <= input.cycleCount; k += 1) {
    remEndLabels.push(
      formatMinutesAsClock(onset + k * input.cycleLengthMinutes),
    );
  }
  const totalSleepMinutes = input.cycleCount * input.cycleLengthMinutes;
  const wake = onset + totalSleepMinutes;
  return {
    sleepOnsetLabel: formatMinutesAsClock(onset),
    wakeLabel: formatMinutesAsClock(wake),
    remEndLabels,
    totalSleepMinutes,
    disclaimer:
      'Illustrative average-cycle model (often ~90 min). It cannot predict actual REM stages from a clock alone — educational scheduling only.',
  };
}
