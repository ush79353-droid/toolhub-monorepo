/**
 * Lumens to Watts Calculator — input validation (pure).
 */

import { isSupportedCurrency } from '@/tools/shared/currency';
import { calculateLumensWatts } from './calculation';
import type {
  LumensWattsFieldErrors,
  LumensWattsInput,
  LumensWattsResult,
} from './types';
import { MAX_BULBS } from './types';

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

function requireIntNonNeg(
  raw: string,
  label: string,
  max: number
): string | undefined {
  if (trim(raw) === '') return `${label} is required.`;
  const n = parseNumber(raw);
  if (n === null) return `${label} must be a valid number.`;
  if (!Number.isInteger(n) || n < 0) {
    return `${label} must be a nonnegative whole number.`;
  }
  if (n > max) return `${label} is too large.`;
  return undefined;
}

export function validateLumensWattsInputs(input: LumensWattsInput): {
  ok: boolean;
  errors: LumensWattsFieldErrors;
} {
  const errors: LumensWattsFieldErrors = {};

  if (!isSupportedCurrency(input.currency)) {
    errors.form = 'Unsupported currency.';
  }

  if (input.mode === 'lumens-to-watts') {
    const lm = requireNonNeg(input.lumens, 'Luminous flux', false);
    if (lm) errors.lumens = lm;
    const ef = requirePositive(input.efficacy, 'Luminous efficacy');
    if (ef) errors.efficacy = ef;
  } else if (input.mode === 'watts-to-lumens') {
    const w = requireNonNeg(input.watts, 'Electrical power', false);
    if (w) errors.watts = w;
    const ef = requirePositive(input.efficacy, 'Luminous efficacy');
    if (ef) errors.efficacy = ef;
  } else {
    const lm = requireNonNeg(input.lumens, 'Luminous flux', false);
    if (lm) errors.lumens = lm;
    const w = requirePositive(input.watts, 'Electrical power');
    if (w) errors.watts = w;
  }

  if (input.showEnergy) {
    const bc = requireIntNonNeg(input.bulbCount, 'Bulb count', MAX_BULBS);
    if (bc) errors.bulbCount = bc;
    if (trim(input.dailyUsageHours) === '') {
      errors.dailyUsageHours = 'Daily usage is required.';
    } else {
      const h = parseNumber(input.dailyUsageHours);
      if (h === null) {
        errors.dailyUsageHours = 'Daily usage must be a valid number.';
      } else if (h < 0 || h > 24) {
        errors.dailyUsageHours = 'Daily usage must be between 0 and 24 hours.';
      }
    }
    const days = requirePositive(input.days, 'Number of days');
    if (days) errors.days = days;
    else {
      const d = parseNumber(input.days);
      if (d !== null && (!Number.isInteger(d) || d <= 0)) {
        errors.days = 'Number of days must be a positive whole number.';
      }
    }
    const rate = requireNonNeg(input.electricityRate, 'Electricity rate', false);
    if (rate) errors.electricityRate = rate;
  }

  if (input.showSavings) {
    const o = requirePositive(
      input.savingsOldEfficacy,
      'Baseline efficacy'
    );
    if (o) errors.savingsOldEfficacy = o;
    const n = requirePositive(input.savingsNewEfficacy, 'LED efficacy');
    if (n) errors.savingsNewEfficacy = n;
    const br = requireNonNeg(
      input.savingsBrightness,
      'Target brightness',
      false
    );
    if (br) errors.savingsBrightness = br;
    const sbc = requireIntNonNeg(
      input.savingsBulbCount,
      'Savings bulb count',
      MAX_BULBS
    );
    if (sbc) errors.savingsBulbCount = sbc;
    if (trim(input.savingsHours) === '') {
      errors.savingsHours = 'Daily usage is required.';
    } else {
      const h = parseNumber(input.savingsHours);
      if (h === null) {
        errors.savingsHours = 'Daily usage must be a valid number.';
      } else if (h < 0 || h > 24) {
        errors.savingsHours = 'Daily usage must be between 0 and 24 hours.';
      }
    }
    const sr = requireNonNeg(input.savingsRate, 'Electricity rate', false);
    if (sr) errors.savingsRate = sr;
  }

  if (input.showComparison) {
    const cb = requireNonNeg(
      input.comparisonBrightness,
      'Comparison brightness',
      false
    );
    if (cb) errors.comparisonBrightness = cb;
  }

  return { ok: Object.keys(errors).length === 0, errors };
}

export function evaluateLumensWatts(input: LumensWattsInput): {
  errors: LumensWattsFieldErrors;
  result: LumensWattsResult | null;
} {
  const { ok, errors } = validateLumensWattsInputs(input);
  if (!ok) {
    return { errors, result: null };
  }

  const num = (raw: string, fallback = 0): number => {
    const n = parseNumber(raw);
    return n === null ? fallback : n;
  };

  const result = calculateLumensWatts({
    mode: input.mode,
    efficacy: num(input.efficacy, 1),
    lumens: num(input.lumens),
    watts: num(input.watts),
    fluxUnit: input.fluxUnit,
    showEnergy: input.showEnergy,
    bulbCount: num(input.bulbCount),
    dailyUsageHours: num(input.dailyUsageHours),
    days: num(input.days, 30),
    electricityRate: num(input.electricityRate),
    currency: input.currency,
    showSavings: input.showSavings,
    savingsOldEfficacy: num(input.savingsOldEfficacy, 15),
    savingsNewEfficacy: num(input.savingsNewEfficacy, 100),
    savingsBrightness: num(input.savingsBrightness, 900),
    savingsBulbCount: num(input.savingsBulbCount, 1),
    savingsHours: num(input.savingsHours, 6),
    savingsRate: num(input.savingsRate, 30),
    showComparison: input.showComparison,
    comparisonBrightness: num(input.comparisonBrightness, 1000),
    bulbType: input.bulbType,
  });

  return { errors: {}, result };
}
