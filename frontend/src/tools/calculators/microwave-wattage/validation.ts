/**
 * Microwave Wattage Converter — input validation (pure).
 */

import {
  calculateMicrowaveWattage,
  parseCookingTime,
  parseMmSs,
} from './calculation';
import type {
  MicrowaveFieldErrors,
  MicrowaveWattageInput,
  MicrowaveWattageResult,
  WattagePreset,
} from './types';
import { MAX_WATTAGE, MIN_WATTAGE } from './types';

function trim(s: string): string {
  return s.trim();
}

function parseNumber(raw: string): number | null {
  const t = trim(raw);
  if (t === '') return null;
  if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

function resolveWattage(
  preset: WattagePreset,
  custom: string
): { value: number | null; error?: string } {
  if (preset !== 'custom') {
    const n = Number(preset);
    if (!Number.isFinite(n) || n <= 0) {
      return { value: null, error: 'Wattage must be positive.' };
    }
    return { value: n };
  }
  if (trim(custom) === '') {
    return { value: null, error: 'Custom wattage is required.' };
  }
  const n = parseNumber(custom);
  if (n === null) {
    return { value: null, error: 'Wattage must be a valid number.' };
  }
  if (n <= 0) {
    return { value: null, error: 'Wattage must be greater than zero.' };
  }
  if (n < MIN_WATTAGE || n > MAX_WATTAGE) {
    return {
      value: null,
      error: `Wattage must be between ${MIN_WATTAGE} and ${MAX_WATTAGE} W.`,
    };
  }
  return { value: n };
}

function validateMinSec(
  minutesRaw: string,
  secondsRaw: string,
  errors: MicrowaveFieldErrors,
  minKey: 'minutes' | 'desiredMinutes',
  secKey: 'seconds' | 'desiredSeconds'
): number | null {
  if (trim(minutesRaw) === '' && trim(secondsRaw) === '') {
    errors[minKey] = 'Cooking time is required.';
    return null;
  }
  const minutes = trim(minutesRaw) === '' ? 0 : parseNumber(minutesRaw);
  const seconds = trim(secondsRaw) === '' ? 0 : parseNumber(secondsRaw);
  if (minutes === null) {
    errors[minKey] = 'Minutes must be a valid number.';
    return null;
  }
  if (seconds === null) {
    errors[secKey] = 'Seconds must be a valid number.';
    return null;
  }
  if (minutes < 0) {
    errors[minKey] = 'Minutes cannot be negative.';
    return null;
  }
  if (!Number.isInteger(minutes)) {
    errors[minKey] = 'Minutes must be a whole number.';
    return null;
  }
  if (seconds < 0 || seconds > 59 || !Number.isInteger(seconds)) {
    errors[secKey] = 'Seconds must be a whole number from 0 to 59.';
    return null;
  }
  const total = minutes * 60 + seconds;
  if (total <= 0) {
    errors[minKey] = 'Cooking time must be greater than zero.';
    return null;
  }
  return total;
}

function resolveSourceTime(
  input: MicrowaveWattageInput,
  errors: MicrowaveFieldErrors
): number | null {
  switch (input.timeEntry) {
    case 'min-sec':
      return validateMinSec(
        input.minutes,
        input.seconds,
        errors,
        'minutes',
        'seconds'
      );
    case 'total-seconds': {
      const n = parseNumber(input.totalSeconds);
      if (n === null) {
        errors.totalSeconds = 'Total seconds must be a valid number.';
        return null;
      }
      if (n <= 0) {
        errors.totalSeconds = 'Cooking time must be greater than zero.';
        return null;
      }
      return n;
    }
    case 'decimal-minutes': {
      const n = parseNumber(input.decimalMinutes);
      if (n === null) {
        errors.decimalMinutes = 'Decimal minutes must be a valid number.';
        return null;
      }
      if (n <= 0) {
        errors.decimalMinutes = 'Cooking time must be greater than zero.';
        return null;
      }
      return n * 60;
    }
    case 'mmss': {
      if (trim(input.mmss) === '') {
        errors.mmss = 'Time in mm:ss is required.';
        return null;
      }
      const n = parseMmSs(input.mmss);
      if (n === null) {
        errors.mmss = 'Use mm:ss with seconds 00–59.';
        return null;
      }
      if (n <= 0) {
        errors.mmss = 'Cooking time must be greater than zero.';
        return null;
      }
      return n;
    }
    default:
      errors.form = 'Unsupported time entry mode.';
      return null;
  }
}

function resolveDesiredTime(
  input: MicrowaveWattageInput,
  errors: MicrowaveFieldErrors
): number | null {
  if (input.timeEntry === 'min-sec' || input.timeEntry === 'mmss') {
    return validateMinSec(
      input.desiredMinutes,
      input.desiredSeconds,
      errors,
      'desiredMinutes',
      'desiredSeconds'
    );
  }
  const n = parseNumber(input.desiredTotalSeconds);
  if (n === null) {
    errors.desiredTotalSeconds = 'Desired time must be a valid number.';
    return null;
  }
  if (n <= 0) {
    errors.desiredTotalSeconds = 'Desired time must be greater than zero.';
    return null;
  }
  return n;
}

export function validateMicrowaveInputs(input: MicrowaveWattageInput): {
  ok: boolean;
  errors: MicrowaveFieldErrors;
} {
  const errors: MicrowaveFieldErrors = {};

  const original = resolveWattage(input.originalPreset, input.originalCustom);
  if (original.error) errors.originalWattage = original.error;

  if (input.mode !== 'required-wattage') {
    const target = resolveWattage(input.targetPreset, input.targetCustom);
    if (target.error) errors.targetWattage = target.error;
  }

  if (input.mode !== 'original-time') {
    resolveSourceTime(input, errors);
  }

  if (input.mode === 'required-wattage' || input.mode === 'original-time') {
    resolveDesiredTime(input, errors);
  }

  return { ok: Object.keys(errors).length === 0, errors };
}

export function evaluateMicrowaveWattage(input: MicrowaveWattageInput): {
  errors: MicrowaveFieldErrors;
  result: MicrowaveWattageResult | null;
} {
  const { ok, errors } = validateMicrowaveInputs(input);
  if (!ok) return { errors, result: null };

  const original = resolveWattage(input.originalPreset, input.originalCustom);
  const target = resolveWattage(input.targetPreset, input.targetCustom);

  const sourceTime =
    input.mode === 'original-time'
      ? 1
      : parseCookingTime({
          mode: input.timeEntry,
          minutes: Number(input.minutes) || 0,
          seconds: Number(input.seconds) || 0,
          totalSeconds: Number(input.totalSeconds),
          decimalMinutes: Number(input.decimalMinutes),
          mmss: input.mmss,
        });

  const desired =
    input.mode === 'convert-time'
      ? 1
      : input.timeEntry === 'min-sec' || input.timeEntry === 'mmss'
        ? (Number(input.desiredMinutes) || 0) * 60 +
          (Number(input.desiredSeconds) || 0)
        : Number(input.desiredTotalSeconds);

  return {
    errors: {},
    result: calculateMicrowaveWattage({
      mode: input.mode,
      originalWattage: original.value!,
      targetWattage: target.value ?? 800,
      originalTimeSeconds: sourceTime,
      desiredTimeSeconds: desired,
    }),
  };
}
