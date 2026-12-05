import {
  calculateWakeUp,
  parseClockToMinutes,
  SUGGESTION_CYCLE_COUNTS,
} from './calculation';
import type { WakeUpFieldErrors, WakeUpInput, WakeUpResult } from './types';

export interface WakeUpValidation {
  isValid: boolean;
  errors: WakeUpFieldErrors;
  result: WakeUpResult | null;
}

function parsePositiveNumber(
  raw: string,
  label: string,
): { value: number | null; error?: string } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, error: `Enter ${label}.` };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, error: `Enter a valid ${label}.` };
  if (value < 0) return { value: null, error: `${label} cannot be negative.` };
  return { value };
}

export function validateWakeUpInput(input: WakeUpInput): WakeUpValidation {
  const errors: WakeUpFieldErrors = {};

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
        errors.cycleLengths =
          'Each custom cycle must be between 30 and 180 minutes.';
        break;
      }
      cycleMinutes.push(parsed.value);
    }
  } else {
    for (let i = 0; i < maxCycles; i += 1) cycleMinutes.push(90);
  }

  let bedtimeMinutes: number | null = null;
  if (input.bedtime.trim()) {
    bedtimeMinutes = parseClockToMinutes(input.bedtime);
    if (bedtimeMinutes === null) {
      errors.bedtime = 'Select a valid sleeping time.';
    }
  }

  let wakeMinutes: number | null = null;
  if (input.wakeTime.trim()) {
    wakeMinutes = parseClockToMinutes(input.wakeTime);
    if (wakeMinutes === null) {
      errors.wakeTime = 'Select a valid waking-up time.';
    }
  }

  let averageSleepHours: number | null = null;
  if (input.averageSleepHours.trim()) {
    const h = Number(input.averageSleepHours.trim());
    if (!Number.isInteger(h) || h < 4 || h > 11) {
      errors.averageSleepHours =
        'Choose an average nightly sleep duration from 4–11 hours.';
    } else {
      averageSleepHours = h;
    }
  }

  if (errors.latencyMinutes || errors.cycleLengths) {
    return { isValid: false, errors, result: null };
  }

  if (
    bedtimeMinutes === null &&
    wakeMinutes === null &&
    averageSleepHours === null
  ) {
    return { isValid: false, errors: {}, result: null };
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  return {
    isValid: true,
    errors: {},
    result: calculateWakeUp({
      latencyMinutes: latency.value!,
      cycleMinutes,
      bedtimeMinutes,
      wakeMinutes,
      averageSleepHours,
    }),
  };
}
