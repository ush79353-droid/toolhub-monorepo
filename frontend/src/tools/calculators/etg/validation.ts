import { calculateEtg } from './calculation';
import type { EtgFieldErrors, EtgInput, EtgResult } from './types';

export interface EtgValidation {
  errors: EtgFieldErrors;
  result: EtgResult | null;
}

/**
 * Inputs are collected for educational parity with the reference UI.
 * Numeric EtG outputs remain unavailable even when inputs are complete.
 */
export function validateEtgInput(input: EtgInput): EtgValidation {
  const errors: EtgFieldErrors = {};
  const drinksBlank = input.drinksRaw.trim() === '';
  const weightBlank = input.weightRaw.trim() === '';
  const timeBlank =
    input.hoursRaw.trim() === '' && input.minutesRaw.trim() === '';

  if (drinksBlank && weightBlank && timeBlank) {
    return { errors: {}, result: calculateEtg(input) };
  }

  if (!drinksBlank) {
    const d = Number(input.drinksRaw);
    if (!Number.isFinite(d) || d < 0) {
      errors.drinksRaw = 'Enter a non-negative drink count.';
    }
  }
  if (!weightBlank) {
    const w = Number(input.weightRaw);
    if (!Number.isFinite(w) || w <= 0) {
      errors.weightRaw = 'Enter a positive weight.';
    }
  }
  if (input.hoursRaw.trim() !== '') {
    const h = Number(input.hoursRaw);
    if (!Number.isFinite(h) || h < 0) {
      errors.hoursRaw = 'Enter non-negative hours.';
    }
  }
  if (input.minutesRaw.trim() !== '') {
    const m = Number(input.minutesRaw);
    if (!Number.isFinite(m) || m < 0 || m >= 60) {
      errors.minutesRaw = 'Enter minutes 0–59.';
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }
  return { errors: {}, result: calculateEtg(input) };
}
