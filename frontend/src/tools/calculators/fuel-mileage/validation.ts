import { calculateFuelMileage } from './calculation';
import type {
  FuelMileageFieldErrors,
  FuelMileageInput,
  FuelMileageResult,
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

export function evaluateFuelMileage(input: FuelMileageInput): {
  errors: FuelMileageFieldErrors;
  result: FuelMileageResult | null;
} {
  const errors: FuelMileageFieldErrors = {};

  const d = parseNumber(input.distance);
  if (d.blank) {
    errors.distance = 'Enter distance traveled.';
  } else if (d.invalid || d.value == null) {
    errors.distance = 'Enter a valid distance.';
  } else if (!(d.value > 0)) {
    errors.distance = 'Distance must be greater than zero.';
  }

  const f = parseNumber(input.fuelUsed);
  if (f.blank) {
    errors.fuelUsed = 'Enter fuel used.';
  } else if (f.invalid || f.value == null) {
    errors.fuelUsed = 'Enter a valid fuel quantity.';
  } else if (!(f.value > 0)) {
    errors.fuelUsed = 'Fuel used must be greater than zero.';
  }

  if (input.accordionOpen) {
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
    result: calculateFuelMileage(input),
  };
}
