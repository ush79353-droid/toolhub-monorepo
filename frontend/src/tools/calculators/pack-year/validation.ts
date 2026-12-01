import { calculatePackYears, DEFAULT_CIGARETTES_PER_PACK } from './calculation';
import type {
  PackYearFieldErrors,
  PackYearInput,
  PackYearResult,
} from './types';

export interface PackYearValidation {
  errors: PackYearFieldErrors;
  result: PackYearResult | null;
}

export function validatePackYearInput(
  input: PackYearInput,
): PackYearValidation {
  const errors: PackYearFieldErrors = {};
  if (
    input.cigarettesPerDayRaw.trim() === '' ||
    input.yearsRaw.trim() === ''
  ) {
    return { errors: {}, result: null };
  }

  const cigs = Number(input.cigarettesPerDayRaw);
  const years = Number(input.yearsRaw);
  const pack = Number(
    input.cigarettesPerPackRaw.trim() === ''
      ? DEFAULT_CIGARETTES_PER_PACK
      : input.cigarettesPerPackRaw,
  );

  if (!Number.isFinite(cigs) || cigs < 0) {
    errors.cigarettesPerDayRaw = 'Enter a non-negative cigarettes/day.';
  }
  if (!Number.isFinite(years) || years < 0) {
    errors.yearsRaw = 'Enter a non-negative duration in years.';
  }
  if (!Number.isFinite(pack) || pack <= 0) {
    errors.cigarettesPerPackRaw = 'Pack size must be a positive number.';
  }
  if (Object.keys(errors).length > 0) return { errors, result: null };

  return {
    errors: {},
    result: calculatePackYears(cigs, years, pack),
  };
}
