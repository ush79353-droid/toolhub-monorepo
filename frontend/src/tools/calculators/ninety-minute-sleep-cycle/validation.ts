import {
  calculateNinetyMinuteSleepCycle,
  parseClockToMinutes,
  SUGGESTION_CYCLE_COUNTS,
} from './calculation';
import type {
  NinetyMinuteSleepCycleFieldErrors,
  NinetyMinuteSleepCycleInput,
  NinetyMinuteSleepCycleResult,
} from './types';

export interface NinetyMinuteSleepCycleValidation {
  isValid: boolean;
  errors: NinetyMinuteSleepCycleFieldErrors;
  result: NinetyMinuteSleepCycleResult | null;
}

function parsePositiveNumber(
  raw: string,
  label: string
): { value: number | null; error?: string } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, error: `Enter ${label}.` };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, error: `Enter a valid ${label}.` };
  if (value < 0) return { value: null, error: `${label} cannot be negative.` };
  return { value };
}

export function validateNinetyMinuteSleepCycleInput(
  input: NinetyMinuteSleepCycleInput
): NinetyMinuteSleepCycleValidation {
  const errors: NinetyMinuteSleepCycleFieldErrors = {};

  const latency = parsePositiveNumber(input.latencyMinutes, 'time to fall asleep');
  if (latency.error || latency.value === null) {
    errors.latencyMinutes = latency.error ?? 'Enter time to fall asleep.';
  } else if (latency.value > 180) {
    errors.latencyMinutes = 'Time to fall asleep must be at most 180 minutes.';
  }

  const maxCycles = Math.max(...SUGGESTION_CYCLE_COUNTS);
  const cycleMinutes: number[] = [];

  if (input.customCycles) {
    for (let i = 0; i < maxCycles; i += 1) {
      const raw = input.cycleLengths[i] ?? '';
      const parsed = parsePositiveNumber(raw, `cycle ${i + 1} length`);
      if (parsed.error || parsed.value === null) {
        errors.cycleLengths = parsed.error ?? 'Enter custom cycle lengths.';
        break;
      }
      if (parsed.value < 30 || parsed.value > 180) {
        errors.cycleLengths = 'Each custom cycle must be between 30 and 180 minutes.';
        break;
      }
      cycleMinutes.push(parsed.value);
    }
  } else {
    const def = parsePositiveNumber(input.defaultCycleMinutes, 'average cycle length');
    if (def.error || def.value === null) {
      errors.cycleLengths = def.error ?? 'Enter average cycle length.';
    } else if (def.value < 30 || def.value > 180) {
      errors.cycleLengths = 'Average cycle length must be between 30 and 180 minutes.';
    } else {
      for (let i = 0; i < maxCycles; i += 1) cycleMinutes.push(def.value);
    }
  }

  let bedtimeMinutes: number | null = null;
  if (input.bedtime.trim()) {
    bedtimeMinutes = parseClockToMinutes(input.bedtime);
    if (bedtimeMinutes === null) {
      errors.bedtime = 'Enter bedtime as HH:MM (24-hour).';
    }
  }

  let wakeMinutes: number | null = null;
  if (input.wakeTime.trim()) {
    wakeMinutes = parseClockToMinutes(input.wakeTime);
    if (wakeMinutes === null) {
      errors.wakeTime = 'Enter wake time as HH:MM (24-hour).';
    }
  }

  let averageSleepHours: number | null = null;
  if (input.averageSleepHours.trim()) {
    const h = Number(input.averageSleepHours.trim());
    if (!Number.isInteger(h) || h < 4 || h > 11) {
      errors.averageSleepHours =
        'Choose an average nightly sleep duration from 4–11 hours (Shen 2016 table).';
    } else {
      averageSleepHours = h;
    }
  }

  const hasBlocking =
    Boolean(errors.latencyMinutes) || Boolean(errors.cycleLengths);

  if (hasBlocking) {
    return { isValid: false, errors, result: null };
  }

  const result = calculateNinetyMinuteSleepCycle({
    latencyMinutes: latency.value as number,
    cycleMinutes,
    bedtimeMinutes: errors.bedtime ? null : bedtimeMinutes,
    wakeMinutes: errors.wakeTime ? null : wakeMinutes,
    averageSleepHours: errors.averageSleepHours ? null : averageSleepHours,
  });

  const softOk = !errors.bedtime && !errors.wakeTime && !errors.averageSleepHours;
  return { isValid: softOk, errors, result };
}
