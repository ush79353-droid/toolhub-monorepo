import {
  KM_PER_MI,
  calculatePace,
  fromKm,
  toKm,
} from './calculation';
import type {
  DistanceUnit,
  PaceFieldErrors,
  PaceInput,
  PaceResult,
  RacePreset,
} from './types';

export interface PaceValidation {
  isValid: boolean;
  errors: PaceFieldErrors;
  result: PaceResult | null;
}

function parseNonNeg(raw: string): number | null {
  const cleaned = raw.trim();
  if (cleaned === '') return 0;
  const n = Number(cleaned);
  if (!Number.isFinite(n) || n < 0) return null;
  return n;
}

export function formatMeasure(value: number, digits = 4): string {
  return String(Number(value.toFixed(digits)));
}

export function convertDistanceDisplay(
  raw: string,
  from: DistanceUnit,
  to: DistanceUnit,
): string {
  if (from === to) return raw;
  const n = Number(raw.trim());
  if (!Number.isFinite(n) || n <= 0) return raw;
  return formatMeasure(fromKm(toKm(n, from), to));
}

export function applyPreset(
  input: PaceInput,
  preset: RacePreset,
): PaceInput {
  if (preset === 'custom') {
    return { ...input, nextPreset: 'custom' };
  }
  const km = (
    {
      '1mi': 1.609344,
      '5k': 5,
      '10k': 10,
      '15k': 15,
      half: 21.0975,
      marathon: 42.195,
    } as const
  )[preset];
  return {
    ...input,
    nextPreset: preset,
    nextDistance: formatMeasure(fromKm(km, input.distanceUnit)),
  };
}

export function validatePaceInput(input: PaceInput): PaceValidation {
  const distRaw = input.prevDistance.trim();
  const nextRaw = input.nextDistance.trim();
  const hRaw = input.prevHours.trim();
  const mRaw = input.prevMinutes.trim();
  const sRaw = input.prevSeconds.trim();

  const blank =
    !distRaw &&
    !nextRaw &&
    !hRaw &&
    !mRaw &&
    !sRaw &&
    input.nextPreset === 'custom';
  if (blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: PaceFieldErrors = {};
  const dist = Number(distRaw);
  if (!distRaw || !Number.isFinite(dist) || dist <= 0) {
    errors.prevDistance = 'Enter a distance greater than 0.';
  } else {
    const km = toKm(dist, input.distanceUnit);
    if (km > 500) errors.prevDistance = 'Distance looks unrealistically large.';
  }

  const h = parseNonNeg(input.prevHours);
  const m = parseNonNeg(input.prevMinutes);
  const s = parseNonNeg(input.prevSeconds);
  if (h === null || m === null || s === null) {
    errors.prevTime = 'Enter non-negative hours, minutes, and seconds.';
  } else if (m >= 60 || s >= 60) {
    errors.prevTime = 'Minutes and seconds must be less than 60.';
  } else if (h + m + s <= 0) {
    errors.prevTime = 'Enter a finishing time greater than zero.';
  }

  if (input.nextPreset === 'custom') {
    const next = Number(nextRaw);
    if (!nextRaw || !Number.isFinite(next) || next <= 0) {
      errors.nextDistance = 'Enter the next race distance.';
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const result = calculatePace(input);
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute pace and prediction.' },
      result: null,
    };
  }

  return { isValid: true, errors: {}, result };
}

export { KM_PER_MI };
