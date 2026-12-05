import { calculateFuelDistance } from './calculation';
import type {
  FuelDistanceFieldErrors,
  FuelDistanceInput,
  FuelDistanceResult,
} from './types';

function parseNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  if (/infinity|nan/i.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function evaluateFuelDistance(input: FuelDistanceInput): {
  errors: FuelDistanceFieldErrors;
  result: FuelDistanceResult | null;
} {
  const errors: FuelDistanceFieldErrors = {};

  const e = parseNumber(input.efficiency);
  if (e.blank) {
    errors.efficiency = 'Enter fuel efficiency.';
  } else if (e.invalid || e.value == null) {
    errors.efficiency = 'Enter a valid fuel efficiency.';
  } else if (!(e.value > 0)) {
    errors.efficiency = 'Fuel efficiency must be greater than zero.';
  }

  const q = parseNumber(input.quantity);
  if (q.blank) {
    errors.quantity = 'Enter fuel quantity.';
  } else if (q.invalid || q.value == null) {
    errors.quantity = 'Enter a valid fuel quantity.';
  } else if (!(q.value > 0)) {
    errors.quantity = 'Fuel quantity must be greater than zero.';
  }

  if (input.tripOpen) {
    const p = parseNumber(input.fuelPrice);
    if (!p.blank) {
      if (p.invalid || p.value == null || p.value < 0) {
        errors.fuelPrice = 'Fuel price cannot be negative.';
      }
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  return {
    errors,
    result: calculateFuelDistance(input),
  };
}
