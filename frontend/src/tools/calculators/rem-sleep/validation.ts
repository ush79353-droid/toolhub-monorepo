import {
  calculateRemSleep,
  parseClockToMinutes,
} from './calculation';
import type {
  RemSleepFieldErrors,
  RemSleepInput,
  RemSleepResult,
} from './types';

export interface RemSleepValidation {
  isValid: boolean;
  errors: RemSleepFieldErrors;
  result: RemSleepResult | null;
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

export function validateRemSleepInput(
  input: RemSleepInput,
): RemSleepValidation {
  const errors: RemSleepFieldErrors = {};
  const bedtime = parseClockToMinutes(input.bedtime);
  const latency = parsePositiveInt(input.latencyMinutes);
  const cycles = parsePositiveInt(input.cycleCount);
  const length = parsePositiveInt(input.cycleLengthMinutes);

  if (!input.bedtime.trim()) {
    // allow empty until user clears defaults
  }
  if (bedtime === null) {
    errors.bedtime = 'Enter bedtime as HH:MM (24-hour).';
  }
  if (latency.blank || latency.invalid || latency.value === null) {
    errors.latencyMinutes = 'Enter latency minutes (≥ 0).';
  } else if (latency.value > 180) {
    errors.latencyMinutes = 'Latency looks too high.';
  }
  if (
    cycles.blank ||
    cycles.invalid ||
    cycles.value === null ||
    cycles.value < 1 ||
    cycles.value > 12
  ) {
    errors.cycleCount = 'Enter 1–12 sleep cycles.';
  }
  const cycleLen = input.customLengths
    ? length.value
    : 90;
  if (input.customLengths) {
    if (length.blank || length.invalid || length.value === null) {
      errors.cycleLengthMinutes = 'Enter a positive cycle length.';
    } else if (length.value < 30 || length.value > 150) {
      errors.cycleLengthMinutes = 'Cycle length should be 30–150 minutes.';
    }
  }

  if (Object.keys(errors).length > 0 || bedtime === null) {
    return { isValid: false, errors, result: null };
  }

  const result = calculateRemSleep({
    bedtimeMinutes: bedtime,
    latencyMinutes: latency.value!,
    cycleCount: cycles.value!,
    cycleLengthMinutes: cycleLen!,
  });
  return { isValid: true, errors: {}, result };
}
