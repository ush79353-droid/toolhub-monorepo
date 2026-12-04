import { calculateAhi } from './calculation';
import type { AhiFieldErrors, AhiInput, AhiResult } from './types';

export interface AhiValidation {
  isValid: boolean;
  errors: AhiFieldErrors;
  result: AhiResult | null;
}

function parseNonNegativeInteger(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  if (!/^\d+$/.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const value = Number(cleaned);
  if (!Number.isFinite(value) || value < 0 || !Number.isInteger(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

function parseNonNegativeNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value) || value < 0) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function validateAhiInput(input: AhiInput): AhiValidation {
  const errors: AhiFieldErrors = {};

  const apneas = parseNonNegativeInteger(input.apneas);
  const hypopneas = parseNonNegativeInteger(input.hypopneas);
  const hours = parseNonNegativeNumber(input.sleepHours);
  const minutes = parseNonNegativeNumber(input.sleepMinutes);

  const allBlank =
    apneas.blank && hypopneas.blank && hours.blank && minutes.blank;
  if (allBlank) {
    return { isValid: false, errors: {}, result: null };
  }

  // Incomplete: wait for core fields without yelling yet.
  const eventsIncomplete = apneas.blank || hypopneas.blank;
  const durationIncomplete = hours.blank && minutes.blank;
  if (eventsIncomplete || durationIncomplete) {
    if (!apneas.blank && apneas.invalid) {
      errors.apneas = 'Enter a whole number of apnea episodes (≥ 0).';
    }
    if (!hypopneas.blank && hypopneas.invalid) {
      errors.hypopneas = 'Enter a whole number of hypopnea episodes (≥ 0).';
    }
    if (!hours.blank && hours.invalid) {
      errors.sleepHours = 'Enter a valid non-negative hours value.';
    }
    if (!minutes.blank && minutes.invalid) {
      errors.sleepMinutes = 'Enter a valid non-negative minutes value.';
    }
    return {
      isValid: false,
      errors,
      result: null,
    };
  }

  if (apneas.invalid || apneas.value === null) {
    errors.apneas = 'Enter a whole number of apnea episodes (≥ 0).';
  }
  if (hypopneas.invalid || hypopneas.value === null) {
    errors.hypopneas = 'Enter a whole number of hypopnea episodes (≥ 0).';
  }

  const hoursValue = hours.blank ? 0 : hours.value;
  const minutesValue = minutes.blank ? 0 : minutes.value;

  if (!hours.blank && hours.invalid) {
    errors.sleepHours = 'Enter a valid non-negative hours value.';
  }
  if (!minutes.blank && minutes.invalid) {
    errors.sleepMinutes = 'Enter a valid non-negative minutes value.';
  }
  if (
    minutesValue !== null &&
    Number.isFinite(minutesValue) &&
    (minutesValue < 0 || minutesValue >= 60)
  ) {
    errors.sleepMinutes = 'Minutes must be between 0 and 59.';
  }

  if (
    Object.keys(errors).length > 0 ||
    hoursValue === null ||
    minutesValue === null ||
    apneas.value === null ||
    hypopneas.value === null
  ) {
    return { isValid: false, errors, result: null };
  }

  const sleepHoursExact = hoursValue + minutesValue / 60;
  if (!(sleepHoursExact > 0)) {
    errors.sleepDuration = 'Sleep duration must be greater than zero.';
    return { isValid: false, errors, result: null };
  }

  if (apneas.value > 10_000 || hypopneas.value > 10_000) {
    errors.form = 'Event counts look unrealistically high for one night.';
    return { isValid: false, errors, result: null };
  }
  if (sleepHoursExact > 24) {
    errors.sleepDuration = 'Sleep duration should be 24 hours or less.';
    return { isValid: false, errors, result: null };
  }

  const result = calculateAhi({
    apneas: apneas.value,
    hypopneas: hypopneas.value,
    sleepHours: hoursValue,
    sleepMinutes: minutesValue,
  });

  return { isValid: true, errors: {}, result };
}
