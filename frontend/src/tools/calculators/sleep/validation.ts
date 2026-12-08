import {
  calculateCycle,
  calculateLength,
  parse12HourClock,
  parseDurationMinutes,
} from './calculation';
import {
  createBlankCycleInput,
  createBlankLengthInput,
  createDefaultCycleInput,
  createDefaultLengthInput,
  createDefaultSettings,
  type CycleFieldErrors,
  type CycleInput,
  type CycleResult,
  type CycleSettings,
  type LengthFieldErrors,
  type LengthInput,
  type LengthResult,
} from './types';

function clockErrors(
  clock: CycleInput['clock'] | LengthInput['clock'],
): { hour?: string; minute?: string; form?: string } {
  const errors: { hour?: string; minute?: string; form?: string } = {};
  if (!clock.hour.trim()) errors.hour = 'Enter the hour.';
  if (!clock.minute.trim()) errors.minute = 'Enter the minutes.';
  if (errors.hour || errors.minute) return errors;
  if (parse12HourClock(clock) == null) {
    errors.form = 'Enter a valid 1–12 hour time with minutes 00–59.';
  }
  return errors;
}

export function evaluateCycle(
  input: CycleInput,
  settings: CycleSettings,
): { errors: CycleFieldErrors; result: CycleResult | null } {
  const errors: CycleFieldErrors = { ...clockErrors(input.clock) };

  if (
    settings.cycleLengthMinutes < 30 ||
    settings.cycleLengthMinutes > 180 ||
    settings.latencyMinutes < 0 ||
    settings.latencyMinutes > 120 ||
    settings.minCycles < 1 ||
    settings.maxCycles > 12 ||
    settings.minCycles > settings.maxCycles
  ) {
    errors.settings = 'Check cycle settings (length 30–180, latency 0–120, cycles 1–12).';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    return { errors: {}, result: calculateCycle(input, settings) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Unable to calculate.',
      },
      result: null,
    };
  }
}

export function evaluateLength(input: LengthInput): {
  errors: LengthFieldErrors;
  result: LengthResult | null;
} {
  const errors: LengthFieldErrors = { ...clockErrors(input.clock) };

  if (!input.durationHours.trim() && !input.durationMinutes.trim()) {
    errors.durationHours = 'Enter sleep duration.';
  } else if (
    parseDurationMinutes(input.durationHours || '0', input.durationMinutes || '0') ==
    null
  ) {
    errors.durationHours =
      'Duration must be 1 minute to 24 hours (minutes 0–59).';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    return { errors: {}, result: calculateLength(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Unable to calculate.',
      },
      result: null,
    };
  }
}

export function resetCycleCalculator(): CycleInput {
  return createDefaultCycleInput();
}

export function clearCycleCalculator(): CycleInput {
  return createBlankCycleInput();
}

export function resetLengthCalculator(): LengthInput {
  return createDefaultLengthInput();
}

export function clearLengthCalculator(): LengthInput {
  return createBlankLengthInput();
}

export function resetSettings(): CycleSettings {
  return createDefaultSettings();
}

export function validateSettingsDraft(draft: {
  cycleLengthMinutes: string;
  latencyMinutes: string;
  minCycles: string;
  maxCycles: string;
}): { errors: string | null; settings: CycleSettings | null } {
  const cycleLengthMinutes = Number(draft.cycleLengthMinutes);
  const latencyMinutes = Number(draft.latencyMinutes);
  const minCycles = Number(draft.minCycles);
  const maxCycles = Number(draft.maxCycles);

  if (
    !Number.isInteger(cycleLengthMinutes) ||
    cycleLengthMinutes < 30 ||
    cycleLengthMinutes > 180
  ) {
    return { errors: 'Cycle length must be an integer from 30 to 180 minutes.', settings: null };
  }
  if (
    !Number.isInteger(latencyMinutes) ||
    latencyMinutes < 0 ||
    latencyMinutes > 120
  ) {
    return { errors: 'Time to fall asleep must be an integer from 0 to 120 minutes.', settings: null };
  }
  if (
    !Number.isInteger(minCycles) ||
    !Number.isInteger(maxCycles) ||
    minCycles < 1 ||
    maxCycles > 12 ||
    minCycles > maxCycles
  ) {
    return { errors: 'Cycle count range must be integers from 1 to 12 (min ≤ max).', settings: null };
  }

  return {
    errors: null,
    settings: { cycleLengthMinutes, latencyMinutes, minCycles, maxCycles },
  };
}
