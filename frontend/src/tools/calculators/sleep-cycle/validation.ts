import { calculateSleepCycle, parseClockToMinutes } from './calculation';
import type {
  SleepCycleFieldErrors,
  SleepCycleInput,
  SleepCycleResult,
} from './types';

export interface SleepCycleValidation {
  isValid: boolean;
  errors: SleepCycleFieldErrors;
  result: SleepCycleResult | null;
}

function parseNonNegInt(raw: string): {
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

export function validateSleepCycleInput(
  input: SleepCycleInput,
): SleepCycleValidation {
  const errors: SleepCycleFieldErrors = {};
  if (!input.clockTime.trim()) {
    return { isValid: false, errors: {}, result: null };
  }
  const clock = parseClockToMinutes(input.clockTime);
  const latency = parseNonNegInt(input.latencyMinutes);
  const length = parseNonNegInt(input.cycleLengthMinutes);

  if (clock === null) errors.clockTime = 'Enter time as HH:MM (24-hour).';
  if (latency.blank || latency.invalid || latency.value === null) {
    errors.latencyMinutes = 'Enter latency minutes (≥ 0).';
  } else if (latency.value > 180) {
    errors.latencyMinutes = 'Latency looks too high.';
  }
  const cycleLen = input.customLengths ? length.value : 90;
  if (input.customLengths) {
    if (length.blank || length.invalid || length.value === null) {
      errors.cycleLengthMinutes = 'Enter a positive cycle length.';
    } else if (length.value < 30 || length.value > 150) {
      errors.cycleLengthMinutes = 'Cycle length should be 30–150 minutes.';
    }
  }
  if (Object.keys(errors).length > 0 || clock === null || cycleLen == null) {
    return { isValid: false, errors, result: null };
  }
  const result = calculateSleepCycle({
    mode: input.mode,
    clockMinutes: clock,
    latencyMinutes: latency.value!,
    cycleLengthMinutes: cycleLen,
  });
  return { isValid: true, errors: {}, result };
}
