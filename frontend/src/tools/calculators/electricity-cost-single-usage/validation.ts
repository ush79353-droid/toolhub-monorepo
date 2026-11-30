import { calculateSingleUsage, resolveDurationHours } from './calculation';
import type {
  SingleUsageFieldErrors,
  SingleUsageInput,
  SingleUsageResult,
} from './types';

function parseNum(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : NaN;
}

export function validateSingleUsageInputs(
  input: SingleUsageInput,
): SingleUsageFieldErrors {
  const errors: SingleUsageFieldErrors = {};
  const mode = input.mode;

  const needPower = mode === 'cost' || mode === 'time';
  const needTime = mode === 'cost' || mode === 'power';
  const needEnergy =
    mode === 'power' || mode === 'time' || mode === 'rate';
  const needRate = mode === 'cost' || mode === 'energy-from-cost';
  const needCost = mode === 'rate' || mode === 'energy-from-cost';

  if (needPower) {
    const n = parseNum(input.power);
    if (n === null) errors.power = 'Power is required.';
    else if (Number.isNaN(n) || n < 0) errors.power = 'Power cannot be negative.';
    else if (n === 0) errors.power = 'Power must be greater than zero.';
    else if (n > 1e12) errors.power = 'Power is too large.';
  }

  if (needTime) {
    if (input.timeEntry === 'compound') {
      const h = parseNum(input.hoursPart);
      const m = parseNum(input.minutesPart);
      if (
        (input.hoursPart.trim() === '' || h === null) &&
        (input.minutesPart.trim() === '' || m === null)
      ) {
        errors.hoursPart = 'Enter hours and/or minutes.';
      }
      if (h !== null && (Number.isNaN(h) || h < 0))
        errors.hoursPart = 'Hours cannot be negative.';
      if (m !== null && (Number.isNaN(m) || m < 0 || m >= 60))
        errors.minutesPart = 'Minutes must be between 0 and 59.';
      const resolved = resolveDurationHours(input);
      if (resolved !== null && Number.isNaN(resolved))
        errors.form = 'Invalid compound time.';
    } else {
      const n = parseNum(input.duration);
      if (n === null) errors.duration = 'Usage time is required.';
      else if (Number.isNaN(n) || n < 0)
        errors.duration = 'Usage time cannot be negative.';
      else if (mode === 'power' && n === 0)
        errors.duration = 'Usage time must be greater than zero.';
      else if (n > 1e12) errors.duration = 'Usage time is too large.';
    }
  }

  if (needEnergy) {
    const n = parseNum(input.energy);
    if (n === null) errors.energy = 'Energy is required.';
    else if (Number.isNaN(n) || n <= 0)
      errors.energy = 'Energy must be greater than zero.';
    else if (n > 1e15) errors.energy = 'Energy is too large.';
  }

  if (needRate) {
    const n = parseNum(input.rate);
    if (n === null) errors.rate = 'Energy price is required.';
    else if (Number.isNaN(n) || n < 0)
      errors.rate = 'Energy price cannot be negative.';
    else if (mode === 'energy-from-cost' && n === 0)
      errors.rate = 'Energy price must be greater than zero for this mode.';
    else if (n > 1e9) errors.rate = 'Energy price is too large.';
  }

  if (needCost) {
    const n = parseNum(input.cost);
    if (n === null) errors.cost = 'Cost is required.';
    else if (Number.isNaN(n) || n < 0) errors.cost = 'Cost cannot be negative.';
    else if (n > 1e15) errors.cost = 'Cost is too large.';
  }

  return errors;
}

export function hasSingleUsageErrors(errors: SingleUsageFieldErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function evaluateSingleUsage(input: SingleUsageInput): {
  errors: SingleUsageFieldErrors;
  result: SingleUsageResult | null;
} {
  const errors = validateSingleUsageInputs(input);
  if (hasSingleUsageErrors(errors)) {
    return { errors, result: null };
  }
  const result = calculateSingleUsage(input);
  if (!result) {
    return {
      errors: { form: 'Unable to calculate with the current inputs.' },
      result: null,
    };
  }
  return { errors: {}, result };
}
