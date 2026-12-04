import {
  calculateCircadian,
  parseClockToMinutes,
} from './calculation';
import type {
  CircadianFieldErrors,
  CircadianInput,
  CircadianResult,
} from './types';

export interface CircadianValidation {
  isValid: boolean;
  errors: CircadianFieldErrors;
  result: CircadianResult | null;
}

function parsePositiveMinutes(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim();
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value) || value < 0 || !Number.isInteger(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function validateCircadianInput(
  input: CircadianInput
): CircadianValidation {
  const errors: CircadianFieldErrors = {};

  const latency = parsePositiveMinutes(input.latencyMinutes);
  if (latency.blank) {
    return { isValid: false, errors: {}, result: null };
  }
  if (latency.invalid || latency.value === null || latency.value > 180) {
    errors.latencyMinutes = 'Enter latency as 0–180 whole minutes.';
  }

  const wake = parseClockToMinutes(input.wakeTime);
  if (input.wakeTime.trim() === '') {
    return {
      isValid: false,
      errors: latency.invalid ? errors : {},
      result: null,
    };
  }
  if (wake === null) {
    errors.wakeTime = 'Enter wake time as HH:MM (24-hour).';
  }

  let cycleMinutes: number[] = [];
  if (input.customCycles) {
    for (const raw of input.cycleLengths) {
      const p = parsePositiveMinutes(raw);
      if (p.blank || p.invalid || p.value === null || p.value < 1 || p.value > 180) {
        errors.cycleLengths = 'Custom cycle lengths must be 1–180 minutes each.';
        break;
      }
      cycleMinutes.push(p.value);
    }
  } else {
    const def = parsePositiveMinutes(input.defaultCycleMinutes);
    if (def.blank || def.invalid || def.value === null || def.value < 1) {
      errors.cycleLengths = 'Default cycle length must be a positive whole number.';
    } else {
      cycleMinutes = Array(6).fill(def.value);
    }
  }

  if (Object.keys(errors).length > 0 || wake === null || latency.value === null) {
    return { isValid: false, errors, result: null };
  }

  const result = calculateCircadian({
    latencyMinutes: latency.value,
    wakeMinutes: wake,
    cycleMinutes,
  });
  return { isValid: true, errors: {}, result };
}
