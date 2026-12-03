import { isSupportedCurrency } from '@/tools/shared/currency';
import { calculateDiaperRequirements } from './calculation';
import type {
  DiaperFieldErrors,
  DiaperInput,
  DiaperResult,
} from './types';

function parsePositive(
  raw: string
): { ok: true; value: number } | { ok: false } {
  const t = raw.trim();
  if (!t) return { ok: false };
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) return { ok: false };
  return { ok: true, value: n };
}

function parseNonNegInt(
  raw: string
): { ok: true; value: number } | { ok: false } {
  const t = raw.trim();
  if (!t) return { ok: false };
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0 || !Number.isInteger(n)) return { ok: false };
  return { ok: true, value: n };
}

function parsePositiveInt(
  raw: string
): { ok: true; value: number } | { ok: false } {
  const t = raw.trim();
  if (!t) return { ok: false };
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0 || !Number.isInteger(n)) return { ok: false };
  return { ok: true, value: n };
}

export function evaluateDiaper(input: DiaperInput): {
  errors: DiaperFieldErrors;
  result: DiaperResult | null;
} {
  const errors: DiaperFieldErrors = {};

  const age = parsePositive(input.age);
  if (!age.ok) errors.age = 'Please enter a valid baby age.';

  const period = parsePositive(input.period);
  if (!period.ok) errors.period = 'Please enter a valid time period.';

  const available = parseNonNegInt(input.availableDiapers);
  if (!available.ok) {
    errors.availableDiapers =
      'Please enter a valid number of available diapers.';
  }

  const weight = parsePositive(input.babyWeight);
  if (!weight.ok) errors.babyWeight = 'Please enter a valid baby weight.';

  const perBox = parsePositiveInt(input.diapersPerBox);
  if (!perBox.ok) {
    errors.diapersPerBox = 'Please enter the number of diapers in a box.';
  }

  let costPerBox: number | null = null;
  const costRaw = input.costPerBox.trim();
  if (costRaw !== '') {
    const c = Number(costRaw);
    if (!Number.isFinite(c) || c < 0) {
      errors.costPerBox = 'Please enter a valid cost per box.';
    } else {
      costPerBox = c;
    }
  }

  let dailyOverride: number | null = null;
  const overrideRaw = input.dailyUsageOverride.trim();
  if (overrideRaw !== '') {
    const d = Number(overrideRaw);
    if (!Number.isFinite(d) || d <= 0) {
      errors.dailyUsageOverride = 'Please enter a valid daily diaper usage.';
    } else {
      dailyOverride = d;
    }
  }

  if (!isSupportedCurrency(input.currency)) {
    errors.form = 'Unsupported currency.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    return {
      errors: {},
      result: calculateDiaperRequirements({
        age: (age as { ok: true; value: number }).value,
        ageUnit: input.ageUnit,
        period: (period as { ok: true; value: number }).value,
        periodUnit: input.periodUnit,
        availableDiapers: (available as { ok: true; value: number }).value,
        babyWeight: (weight as { ok: true; value: number }).value,
        weightUnit: input.weightUnit,
        diaperSize: input.diaperSize,
        diapersPerBox: (perBox as { ok: true; value: number }).value,
        costPerBox,
        currency: input.currency,
        dailyUsageOverride: dailyOverride,
      }),
    };
  } catch (e) {
    return {
      errors: {
        form: e instanceof Error ? e.message : 'Calculation failed.',
      },
      result: null,
    };
  }
}
