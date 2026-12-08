/**
 * Sleep Calculator — cycle bedtime/wake suggestions + fixed-duration length math.
 * Cycle length and latency come from settings (defaults 90 / 15); not hardcoded in formulas.
 */

import type {
  ClockParts,
  CycleInput,
  CycleResult,
  CycleSettings,
  CycleSuggestion,
  HourCycle,
  LengthInput,
  LengthResult,
  Meridiem,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

const MINUTES_PER_DAY = 24 * 60;

export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

/** Strict 12-hour parse using meridiem. */
export function parse12HourClock(clock: ClockParts): number | null {
  const hour = Number(clock.hour.trim());
  const minute = Number(clock.minute.trim());
  if (!Number.isInteger(hour) || !Number.isInteger(minute)) return null;
  if (hour < 1 || hour > 12 || minute < 0 || minute > 59) return null;
  let h24 = hour % 12;
  if (clock.meridiem === 'PM') h24 += 12;
  return h24 * 60 + minute;
}

export function dayDeltaFromMinutes(totalMinutes: number): number {
  return Math.floor(totalMinutes / MINUTES_PER_DAY);
}

export function normalizeDayMinutes(totalMinutes: number): number {
  return ((totalMinutes % MINUTES_PER_DAY) + MINUTES_PER_DAY) % MINUTES_PER_DAY;
}

export function formatMinutes12(totalMinutes: number): string {
  const day = normalizeDayMinutes(totalMinutes);
  const h24 = Math.floor(day / 60);
  const m = day % 60;
  const meridiem: Meridiem = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 || 12;
  return `${h12}:${pad2(m)} ${meridiem}`;
}

export function formatMinutes24(totalMinutes: number): string {
  const day = normalizeDayMinutes(totalMinutes);
  const h = Math.floor(day / 60);
  const m = day % 60;
  return `${pad2(h)}:${pad2(m)}`;
}

export function formatSleepDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const parts: string[] = [];
  if (h) parts.push(`${h} hour${h === 1 ? '' : 's'}`);
  if (m) parts.push(`${m} minute${m === 1 ? '' : 's'}`);
  if (parts.length === 0) return '0 minutes';
  return parts.join(' ');
}

export function dayLabel(delta: number): string {
  if (delta === 0) return 'Same calendar day';
  if (delta === -1) return 'Previous day';
  if (delta === 1) return 'Next day';
  if (delta < 0) return `${Math.abs(delta)} days earlier`;
  return `${delta} days later`;
}

export function displayTime(totalMinutes: number, cycle: HourCycle): string {
  return cycle === 'h12'
    ? formatMinutes12(totalMinutes)
    : formatMinutes24(totalMinutes);
}

export function cycleCounts(settings: CycleSettings): number[] {
  const min = Math.max(1, Math.min(settings.minCycles, settings.maxCycles));
  const max = Math.min(12, Math.max(settings.minCycles, settings.maxCycles));
  const out: number[] = [];
  for (let n = min; n <= max; n += 1) out.push(n);
  return out;
}

export function calculateRecommendedBedtimes(
  wakeMinutes: number,
  settings: CycleSettings,
): CycleSuggestion[] {
  return cycleCounts(settings)
    .map((cycles) => {
      const sleepMinutes = cycles * settings.cycleLengthMinutes;
      const total = settings.latencyMinutes + sleepMinutes;
      const bed = wakeMinutes - total;
      const dayDelta = dayDeltaFromMinutes(bed);
      return {
        cycles,
        sleepMinutes,
        sleepLabel: formatSleepDuration(sleepMinutes),
        timeLabel12: formatMinutes12(bed),
        timeLabel24: formatMinutes24(bed),
        dayDelta,
        dayLabel: dayLabel(dayDelta),
      };
    })
    .sort((a, b) => b.cycles - a.cycles);
}

export function calculateRecommendedWakeTimes(
  bedMinutes: number,
  settings: CycleSettings,
): CycleSuggestion[] {
  return cycleCounts(settings)
    .map((cycles) => {
      const sleepMinutes = cycles * settings.cycleLengthMinutes;
      const total = settings.latencyMinutes + sleepMinutes;
      const wake = bedMinutes + total;
      const dayDelta = dayDeltaFromMinutes(wake);
      return {
        cycles,
        sleepMinutes,
        sleepLabel: formatSleepDuration(sleepMinutes),
        timeLabel12: formatMinutes12(wake),
        timeLabel24: formatMinutes24(wake),
        dayDelta,
        dayLabel: dayLabel(dayDelta),
      };
    })
    .sort((a, b) => a.cycles - b.cycles);
}

export function calculateCycle(
  input: CycleInput,
  settings: CycleSettings,
): CycleResult {
  const clock = parse12HourClock(input.clock);
  if (clock == null) {
    throw new Error('Please enter a valid time.');
  }
  if (
    !Number.isFinite(settings.cycleLengthMinutes) ||
    settings.cycleLengthMinutes < 30 ||
    settings.cycleLengthMinutes > 180
  ) {
    throw new Error('Cycle length must be between 30 and 180 minutes.');
  }
  if (
    !Number.isFinite(settings.latencyMinutes) ||
    settings.latencyMinutes < 0 ||
    settings.latencyMinutes > 120
  ) {
    throw new Error('Time to fall asleep must be between 0 and 120 minutes.');
  }

  const suggestions =
    input.mode === 'wake'
      ? calculateRecommendedBedtimes(clock, settings)
      : calculateRecommendedWakeTimes(clock, settings);

  const title =
    input.mode === 'wake' ? 'Recommended bedtimes' : 'Recommended wake-up times';

  const lines = suggestions.map((s) => {
    const t = displayTime(
      input.mode === 'wake'
        ? clock - (settings.latencyMinutes + s.sleepMinutes)
        : clock + (settings.latencyMinutes + s.sleepMinutes),
      input.hourCycle,
    );
    const day =
      s.dayDelta === 0
        ? ''
        : s.dayDelta < 0
          ? ' (previous day)'
          : ' (next day)';
    return `${t}${day} — ${s.cycles} sleep cycle${s.cycles === 1 ? '' : 's'} (${s.sleepLabel})`;
  });

  return {
    mode: input.mode,
    title,
    suggestions,
    settingsNote: `Cycle ${settings.cycleLengthMinutes} min · fall asleep ${settings.latencyMinutes} min · ${settings.minCycles}–${settings.maxCycles} cycles`,
    summaryText: [
      'Sleep Cycle Calculator — Omega Calculators',
      title,
      ...lines,
      '',
      MODEL_NOTE,
      DISCLAIMER,
    ].join('\n'),
  };
}

export function parseDurationMinutes(
  hoursRaw: string,
  minutesRaw: string,
): number | null {
  const h = Number(hoursRaw.trim());
  const m = Number(minutesRaw.trim() || '0');
  if (!Number.isInteger(h) || !Number.isInteger(m)) return null;
  if (h < 0 || h > 24) return null;
  if (m < 0 || m > 59) return null;
  if (h === 24 && m !== 0) return null;
  const total = h * 60 + m;
  if (total <= 0 || total > 24 * 60) return null;
  return total;
}

export function calculateBedtimeFromDuration(
  wakeMinutes: number,
  durationMinutes: number,
): { time: number; dayDelta: number } {
  const bed = wakeMinutes - durationMinutes;
  return { time: bed, dayDelta: dayDeltaFromMinutes(bed) };
}

export function calculateWakeTimeFromDuration(
  bedMinutes: number,
  durationMinutes: number,
): { time: number; dayDelta: number } {
  const wake = bedMinutes + durationMinutes;
  return { time: wake, dayDelta: dayDeltaFromMinutes(wake) };
}

export function calculateLength(input: LengthInput): LengthResult {
  const clock = parse12HourClock(input.clock);
  if (clock == null) {
    throw new Error('Please enter a valid time.');
  }
  const duration = parseDurationMinutes(
    input.durationHours,
    input.durationMinutes,
  );
  if (duration == null) {
    throw new Error('Please enter a valid sleep duration (up to 24 hours).');
  }

  const computed =
    input.mode === 'wake'
      ? calculateBedtimeFromDuration(clock, duration)
      : calculateWakeTimeFromDuration(clock, duration);

  const primaryLabel =
    input.mode === 'wake' ? 'Go to bed at' : 'Wake up at';
  const value12 = formatMinutes12(computed.time);
  const value24 = formatMinutes24(computed.time);

  return {
    mode: input.mode,
    primaryLabel,
    primaryValue12: value12,
    primaryValue24: value24,
    durationLabel: formatSleepDuration(duration),
    dayDelta: computed.dayDelta,
    dayLabel: dayLabel(computed.dayDelta),
    summaryText: [
      'Sleep Length Calculator — Omega Calculators',
      `${primaryLabel}: ${input.hourCycle === 'h12' ? value12 : value24}`,
      `Sleep duration: ${formatSleepDuration(duration)}`,
      `Day: ${dayLabel(computed.dayDelta)}`,
      '',
      DISCLAIMER,
    ].join('\n'),
  };
}
