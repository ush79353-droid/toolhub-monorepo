/**
 * Quit Smoking and Save — input validation (pure).
 */

import { isSupportedCurrency } from '@/tools/shared/currency';
import {
  calculateQuitSmoking,
  durationToDays,
  normalizeCigarettesPerDay,
  parseGoals,
} from './calculation';
import type {
  QuitSmokingFieldErrors,
  QuitSmokingInput,
  QuitSmokingResult,
} from './types';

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

function requireNonNeg(raw: string, label: string): string | undefined {
  if (trim(raw) === '') return `${label} is required.`;
  const n = parseNumber(raw);
  if (n === null) return `${label} must be a valid number.`;
  if (n < 0) return `${label} cannot be negative.`;
  return undefined;
}

function requirePositive(raw: string, label: string): string | undefined {
  if (trim(raw) === '') return `${label} is required.`;
  const n = parseNumber(raw);
  if (n === null) return `${label} must be a valid number.`;
  if (n <= 0) return `${label} must be greater than zero.`;
  return undefined;
}

export function validateQuitSmokingInputs(input: QuitSmokingInput): {
  ok: boolean;
  errors: QuitSmokingFieldErrors;
} {
  const errors: QuitSmokingFieldErrors = {};

  if (!isSupportedCurrency(input.currency)) {
    errors.form = 'Unsupported currency.';
  }

  const cig = requireNonNeg(input.cigarettes, 'Cigarette consumption');
  if (cig) errors.cigarettes = cig;

  const pack = requirePositive(input.packSize, 'Pack size');
  if (pack) errors.packSize = pack;
  else {
    const ps = parseNumber(input.packSize);
    if (ps !== null && (!Number.isInteger(ps) || ps <= 0)) {
      errors.packSize = 'Pack size must be a positive whole number.';
    }
  }

  const cost = requireNonNeg(input.packCost, 'Pack cost');
  if (cost) errors.packCost = cost;

  const dur = requirePositive(input.durationValue, 'Projection duration');
  if (dur) errors.durationValue = dur;

  if (trim(input.annualReturnPercent) === '') {
    errors.annualReturnPercent = 'Return rate is required.';
  } else {
    const r = parseNumber(input.annualReturnPercent);
    if (r === null) {
      errors.annualReturnPercent = 'Return rate must be a valid number.';
    } else if (r <= -100) {
      errors.annualReturnPercent = 'Annual return must be greater than -100%.';
    }
  }

  const alloc = requireNonNeg(
    input.savingsAllocationPercent,
    'Savings allocation'
  );
  if (alloc) errors.savingsAllocationPercent = alloc;
  else {
    const a = parseNumber(input.savingsAllocationPercent);
    if (a !== null && a > 100) {
      errors.savingsAllocationPercent = 'Allocation cannot exceed 100%.';
    }
  }

  const start = requireNonNeg(input.startingBalance, 'Starting balance');
  if (start) errors.startingBalance = start;

  if (input.showPriceIncrease) {
    const p = requireNonNeg(
      input.priceIncreasePercent,
      'Price increase'
    );
    if (p) errors.priceIncreasePercent = p;
  }
  if (input.showInflation) {
    if (trim(input.inflationPercent) === '') {
      errors.inflationPercent = 'Inflation rate is required.';
    } else {
      const inf = parseNumber(input.inflationPercent);
      if (inf === null) {
        errors.inflationPercent = 'Inflation must be a valid number.';
      } else if (inf <= -100) {
        errors.inflationPercent = 'Inflation must be greater than -100%.';
      }
    }
  }

  if (input.showQuitDate) {
    if (trim(input.quitDate) === '') {
      errors.quitDate = 'Quit date is required when tracking is enabled.';
    } else {
      const d = new Date(input.quitDate);
      if (Number.isNaN(d.getTime())) {
        errors.quitDate = 'Enter a valid quit date.';
      } else {
        const today = new Date();
        today.setHours(23, 59, 59, 999);
        if (d.getTime() > today.getTime()) {
          errors.quitDate = 'Quit date cannot be in the future.';
        }
      }
    }
  }

  return { ok: Object.keys(errors).length === 0, errors };
}

export function evaluateQuitSmoking(input: QuitSmokingInput): {
  errors: QuitSmokingFieldErrors;
  result: QuitSmokingResult | null;
} {
  const { ok, errors } = validateQuitSmokingInputs(input);
  if (!ok) return { errors, result: null };

  const num = (raw: string, fallback = 0) => {
    const n = parseNumber(raw);
    return n === null ? fallback : n;
  };

  const cigarettesPerDay = normalizeCigarettesPerDay(
    num(input.cigarettes),
    input.consumptionUnit
  );
  const durationDays = durationToDays(
    num(input.durationValue),
    input.durationUnit
  );

  let quitDaysElapsed: number | null = null;
  if (input.showQuitDate && trim(input.quitDate) !== '') {
    const quit = new Date(input.quitDate);
    const now = new Date();
    quit.setHours(0, 0, 0, 0);
    now.setHours(0, 0, 0, 0);
    quitDaysElapsed = Math.max(
      0,
      Math.floor((now.getTime() - quit.getTime()) / 86_400_000)
    );
  }

  const result = calculateQuitSmoking({
    currency: input.currency,
    cigarettesPerDay,
    packSize: num(input.packSize, 20),
    packCost: num(input.packCost),
    durationDays,
    annualReturn: num(input.annualReturnPercent) / 100,
    schedule: input.contributionSchedule,
    startingBalance: num(input.startingBalance),
    allocationPercent: num(input.savingsAllocationPercent, 100),
    priceIncrease: input.showPriceIncrease
      ? num(input.priceIncreasePercent) / 100
      : 0,
    inflation: input.showInflation ? num(input.inflationPercent) / 100 : 0,
    chartAxis: input.chartAxis,
    goals: parseGoals(input.goals),
    quitDaysElapsed,
  });

  return { errors: {}, result };
}
