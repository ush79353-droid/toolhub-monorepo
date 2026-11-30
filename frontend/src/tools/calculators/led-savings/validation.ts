/**
 * LED Savings Calculator — input validation (pure).
 */

import { isSupportedCurrency } from '@/tools/shared/currency';
import { calculateLedSavings } from './calculation';
import type {
  LedSavingsFieldErrors,
  LedSavingsInput,
  LedSavingsResult,
} from './types';
import { MAX_BULBS, MAX_CALC_YEARS } from './types';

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

function requireNonNeg(
  raw: string,
  label: string,
  allowEmpty: boolean
): string | undefined {
  if (trim(raw) === '') {
    return allowEmpty ? undefined : `${label} is required.`;
  }
  const n = parseNumber(raw);
  if (n === null) return `${label} must be a valid number.`;
  if (n < 0) return `${label} cannot be negative.`;
  return undefined;
}

function requirePositive(
  raw: string,
  label: string
): string | undefined {
  if (trim(raw) === '') return `${label} is required.`;
  const n = parseNumber(raw);
  if (n === null) return `${label} must be a valid number.`;
  if (n <= 0) return `${label} must be greater than zero.`;
  return undefined;
}

export function validateLedSavingsInputs(input: LedSavingsInput): {
  ok: boolean;
  errors: LedSavingsFieldErrors;
} {
  const errors: LedSavingsFieldErrors = {};

  if (!isSupportedCurrency(input.currency)) {
    errors.form = 'Unsupported currency.';
  }

  const lp = requireNonNeg(input.ledPrice, 'LED price', false);
  if (lp) errors.ledPrice = lp;
  const lw = requirePositive(input.ledWatts, 'LED wattage');
  if (lw) errors.ledWatts = lw;
  const ll = requirePositive(input.ledLifetimeHours, 'LED lifetime');
  if (ll) errors.ledLifetimeHours = ll;

  const rp = requireNonNeg(input.regularPrice, 'Regular bulb price', false);
  if (rp) errors.regularPrice = rp;
  const rw = requirePositive(input.regularWatts, 'Regular wattage');
  if (rw) errors.regularWatts = rw;
  const rl = requirePositive(input.regularLifetimeHours, 'Regular lifetime');
  if (rl) errors.regularLifetimeHours = rl;

  if (trim(input.ledLumens) !== '') {
    const e = requireNonNeg(input.ledLumens, 'LED lumens', false);
    if (e) errors.ledLumens = e;
  }
  if (trim(input.regularLumens) !== '') {
    const e = requireNonNeg(input.regularLumens, 'Regular lumens', false);
    if (e) errors.regularLumens = e;
  }

  if (!input.showTou) {
    const rate = requireNonNeg(input.electricityRate, 'Electricity rate', false);
    if (rate) errors.electricityRate = rate;
  } else {
    const pr = requireNonNeg(input.peakRate, 'Peak rate', false);
    if (pr) errors.peakRate = pr;
    const or_ = requireNonNeg(input.offPeakRate, 'Off-peak rate', false);
    if (or_) errors.offPeakRate = or_;
    if (trim(input.peakHoursPerDay) === '') {
      errors.peakHoursPerDay = 'Peak hours per day are required.';
    } else {
      const ph = parseNumber(input.peakHoursPerDay);
      if (ph === null || ph < 0 || ph > 24) {
        errors.peakHoursPerDay = 'Peak hours must be 0–24.';
      }
    }
  }

  if (trim(input.hoursPerDay) === '') {
    errors.hoursPerDay = 'Daily usage hours are required.';
  } else {
    const h = parseNumber(input.hoursPerDay);
    if (h === null) errors.hoursPerDay = 'Daily usage must be a valid number.';
    else if (h < 0) errors.hoursPerDay = 'Daily usage cannot be negative.';
    else if (h > 24) errors.hoursPerDay = 'Daily usage cannot exceed 24 hours.';
  }

  if (trim(input.numberOfBulbs) === '') {
    errors.numberOfBulbs = 'Number of bulbs is required.';
  } else {
    const n = parseNumber(input.numberOfBulbs);
    if (n === null || !Number.isInteger(n)) {
      errors.numberOfBulbs = 'Number of bulbs must be a whole number.';
    } else if (n < 1) {
      errors.numberOfBulbs = 'Number of bulbs must be at least 1.';
    } else if (n > MAX_BULBS) {
      errors.numberOfBulbs = 'Number of bulbs is too large.';
    }
  }

  if (trim(input.periodValue) === '') {
    errors.periodValue = 'Calculation period is required.';
  } else {
    const p = parseNumber(input.periodValue);
    if (p === null) errors.periodValue = 'Period must be a valid number.';
    else if (p < 0) errors.periodValue = 'Period cannot be negative.';
    else if (input.periodUnit === 'years' && p > MAX_CALC_YEARS) {
      errors.periodValue = `Years cannot exceed ${MAX_CALC_YEARS}.`;
    } else if (input.periodUnit === 'months' && p > MAX_CALC_YEARS * 12) {
      errors.periodValue = 'Period is too large.';
    } else if (input.periodUnit === 'days' && p > MAX_CALC_YEARS * 366) {
      errors.periodValue = 'Period is too large.';
    } else if (input.periodUnit === 'hours' && p > MAX_CALC_YEARS * 366 * 24) {
      errors.periodValue = 'Period is too large.';
    }
  }

  if (input.showEmissions) {
    const e = requireNonNeg(input.emissionsFactor, 'Emissions factor', false);
    if (e) errors.emissionsFactor = e;
  }

  return { ok: !hasLedSavingsErrors(errors), errors };
}

export function hasLedSavingsErrors(errors: LedSavingsFieldErrors): boolean {
  return Object.keys(errors).some((k) => !!(errors as Record<string, unknown>)[k]);
}

export function evaluateLedSavings(input: LedSavingsInput): {
  errors: LedSavingsFieldErrors;
  result: LedSavingsResult | null;
} {
  const { errors, ok } = validateLedSavingsInputs(input);
  if (!ok) return { errors, result: null };
  return { errors, result: calculateLedSavings(input) };
}
