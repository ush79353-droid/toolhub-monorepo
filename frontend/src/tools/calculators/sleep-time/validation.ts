import { calculateSleepTime, parseClockToMinutes } from './calculation';
import type {
  SleepTimeFieldErrors,
  SleepTimeInput,
  SleepTimeResult,
} from './types';

export interface SleepTimeValidation {
  isValid: boolean;
  errors: SleepTimeFieldErrors;
  result: SleepTimeResult | null;
}

function parsePositiveInt(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim();
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value) || !Number.isInteger(value) || value < 0) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function validateSleepTimeInput(
  input: SleepTimeInput,
): SleepTimeValidation {
  const errors: SleepTimeFieldErrors = {};

  if (!input.wakeTime.trim()) {
    return { isValid: false, errors: {}, result: null };
  }

  const wake = parseClockToMinutes(input.wakeTime);
  const latency = parsePositiveInt(input.latencyMinutes);

  if (wake === null) errors.wakeTime = 'Select a valid waking-up time.';
  if (latency.blank || latency.invalid || latency.value === null) {
    errors.latencyMinutes = 'Enter fall-asleep minutes (≥ 0).';
  } else if (latency.value > 180) {
    errors.latencyMinutes = 'Latency looks too high.';
  }

  let cycleMinutes: number[] = [90, 90, 90, 90, 90, 90];
  if (input.customCycles) {
    const parsed: number[] = [];
    for (const raw of input.cycleLengths) {
      const p = parsePositiveInt(raw);
      if (p.blank || p.invalid || p.value === null || p.value < 30 || p.value > 150) {
        errors.cycleLengths = 'Each custom cycle should be 30–150 minutes.';
        break;
      }
      parsed.push(p.value);
    }
    if (!errors.cycleLengths) cycleMinutes = parsed;
  }

  if (Object.keys(errors).length > 0 || wake === null || latency.value == null) {
    return { isValid: false, errors, result: null };
  }

  return {
    isValid: true,
    errors: {},
    result: calculateSleepTime({
      wakeMinutes: wake,
      latencyMinutes: latency.value,
      cycleMinutes,
    }),
  };
}
