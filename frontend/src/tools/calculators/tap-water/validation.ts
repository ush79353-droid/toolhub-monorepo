import { calculateTapWater } from './calculation';
import type {
  TapWaterFieldErrors,
  TapWaterInput,
  TapWaterResult,
} from './types';

export function validateTapWaterInput(input: TapWaterInput): {
  errors: TapWaterFieldErrors;
  result: TapWaterResult | null;
} {
  const errors: TapWaterFieldErrors = {};
  const fields: (keyof TapWaterInput)[] = [
    'waterLitersPerDay',
    'peopleInHousehold',
    'tapCostPkrPerM3',
    'bottleCapacityMl',
    'bottleCostPkr',
  ];
  const nums: Record<string, number> = {};

  for (const f of fields) {
    const raw = input[f].trim();
    if (raw === '') {
      errors[f] = 'Enter a value.';
      continue;
    }
    const n = Number(raw);
    if (!Number.isFinite(n)) {
      errors[f] = 'Enter a valid number.';
      continue;
    }
    if (n < 0) {
      errors[f] = 'Cannot be negative.';
      continue;
    }
    if (
      (f === 'waterLitersPerDay' ||
        f === 'peopleInHousehold' ||
        f === 'bottleCapacityMl') &&
      n <= 0
    ) {
      errors[f] = 'Must be greater than 0.';
      continue;
    }
    nums[f] = n;
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  return {
    errors,
    result: calculateTapWater(
      nums as Parameters<typeof calculateTapWater>[0],
    ),
  };
}
