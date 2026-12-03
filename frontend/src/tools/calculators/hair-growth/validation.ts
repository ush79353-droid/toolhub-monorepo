import { isValidIsoDate } from '@/tools/calculators/edd/calculation';

import {
  calculateHairGrowthResult,
  normalizeGrowthRateCmPerDay,
  timeToDays,
  toCm,
} from './calculation';
import {
  type HairGrowthFieldErrors,
  type HairGrowthInput,
  type HairGrowthResult,
} from './types';

function parseNonNeg(
  raw: string,
  label: string,
  required: boolean
): { value: number | null; error?: string } {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    if (required) return { value: null, error: `Enter ${label}.` };
    return { value: null };
  }
  const n = Number(t);
  if (!Number.isFinite(n)) return { value: null, error: `${label} must be a number.` };
  if (n < 0) return { value: null, error: `${label} cannot be negative.` };
  return { value: n };
}

function parsePositive(
  raw: string,
  label: string
): { value: number | null; error?: string } {
  const base = parseNonNeg(raw, label, true);
  if (base.error || base.value === null) return base;
  if (!(base.value > 0)) {
    return { value: null, error: `${label} must be greater than zero.` };
  }
  return base;
}

export function evaluateHairGrowth(input: HairGrowthInput): {
  errors: HairGrowthFieldErrors;
  result: HairGrowthResult | null;
} {
  const errors: HairGrowthFieldErrors = {};

  const rate = parsePositive(input.growthRate, 'growth rate');
  if (rate.error) errors.growthRate = rate.error;

  const duration = parseNonNeg(input.duration, 'growth duration', true);
  if (duration.error) errors.duration = duration.error;

  const current = parseNonNeg(input.currentLength, 'current hair length', true);
  if (current.error) errors.currentLength = current.error;

  let targetCm: number | null = null;
  if (input.targetLength.trim() !== '') {
    const target = parseNonNeg(input.targetLength, 'target hair length', true);
    if (target.error) errors.targetLength = target.error;
    else if (target.value != null) {
      targetCm = toCm(target.value, input.targetUnit);
    }
  }

  const start = input.startDate.trim();
  if (start !== '' && !isValidIsoDate(start)) {
    errors.startDate = 'Enter a valid start date.';
  }

  let haircutIntervalDays = 0;
  let removedPerCutCm = 0;
  if (input.haircutEnabled) {
    const interval = parsePositive(input.haircutInterval, 'haircut interval');
    if (interval.error) errors.haircutInterval = interval.error;
    else if (interval.value != null) {
      haircutIntervalDays = timeToDays(interval.value, input.haircutIntervalUnit);
    }

    const removed = parseNonNeg(
      input.lengthRemovedPerCut,
      'length removed per haircut',
      true
    );
    if (removed.error) errors.lengthRemovedPerCut = removed.error;
    else if (removed.value != null) {
      removedPerCutCm = toCm(removed.value, input.haircutLengthUnit);
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  if (rate.value == null || duration.value == null || current.value == null) {
    return { errors, result: null };
  }

  try {
    const result = calculateHairGrowthResult({
      rateCmPerDay: normalizeGrowthRateCmPerDay(rate.value, input.rateUnit),
      durationDays: timeToDays(duration.value, input.durationUnit),
      currentCm: toCm(current.value, input.currentUnit),
      targetCm,
      startDate: start,
      haircutEnabled: input.haircutEnabled,
      haircutIntervalDays,
      removedPerCutCm,
      displayUnit: input.displayUnit,
    });
    return { errors, result };
  } catch {
    return {
      errors: { form: 'Could not calculate with the current inputs.' },
      result: null,
    };
  }
}
