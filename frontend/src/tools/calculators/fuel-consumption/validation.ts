import {
  applyResultToInput,
  calculateFuelConsumption,
} from './calculation';
import type {
  FuelConsumptionFieldErrors,
  FuelConsumptionInput,
  FuelConsumptionResult,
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

function fieldError(
  raw: string,
  label: string,
  opts?: { allowZero?: boolean; requirePositive?: boolean }
): string | undefined {
  const p = parseNumber(raw);
  if (p.blank) return undefined;
  if (p.invalid || p.value == null) return `Enter a valid ${label}.`;
  if (p.value < 0) return `${label} cannot be negative.`;
  if (opts?.requirePositive && !(p.value > 0)) {
    return `${label} must be greater than zero.`;
  }
  if (!opts?.allowZero && p.value === 0 && opts?.requirePositive !== false) {
    // zero often invalid for rates
  }
  return undefined;
}

export function evaluateFuelConsumption(input: FuelConsumptionInput): {
  errors: FuelConsumptionFieldErrors;
  result: FuelConsumptionResult | null;
  syncedInput: FuelConsumptionInput;
} {
  const errors: FuelConsumptionFieldErrors = {};

  const dErr = fieldError(input.distance, 'distance');
  if (dErr) errors.distance = dErr;
  const fErr = fieldError(input.fuelUsed, 'fuel used');
  if (fErr) errors.fuelUsed = fErr;
  const eErr = fieldError(input.fuelEconomy, 'fuel economy', {
    requirePositive: true,
  });
  if (eErr && !parseNumber(input.fuelEconomy).blank) {
    if (parseNumber(input.fuelEconomy).value === 0) {
      errors.fuelEconomy = 'Fuel economy must be greater than zero.';
    } else if (eErr) errors.fuelEconomy = eErr;
  }
  const cErr = fieldError(input.fuelConsumption, 'fuel consumption', {
    requirePositive: true,
  });
  if (cErr && !parseNumber(input.fuelConsumption).blank) {
    if (parseNumber(input.fuelConsumption).value === 0) {
      errors.fuelConsumption = 'Fuel consumption must be greater than zero.';
    } else if (cErr) errors.fuelConsumption = cErr;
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
    return { errors, result: null, syncedInput: input };
  }

  const result = calculateFuelConsumption(input);
  if (!result) {
    return { errors, result: null, syncedInput: input };
  }

  return {
    errors,
    result,
    syncedInput: applyResultToInput(input, result),
  };
}
