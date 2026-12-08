import { calculateWaterDemand } from './calculation';
import type {
  WaterDemandFieldErrors,
  WaterDemandInput,
  WaterDemandResult,
} from './types';

export function validateWaterDemandInput(input: WaterDemandInput): {
  errors: WaterDemandFieldErrors;
  result: WaterDemandResult | null;
} {
  const errors: WaterDemandFieldErrors = {};
  const nums: Record<string, number> = {};
  for (const f of Object.keys(input) as (keyof WaterDemandInput)[]) {
    const raw = input[f].trim();
    if (raw === '') {
      errors[f] = 'Enter a value.';
      continue;
    }
    const n = Number(raw);
    if (!Number.isFinite(n) || n <= 0) {
      errors[f] = 'Must be a number greater than 0.';
      continue;
    }
    nums[f] = n;
  }
  if (Object.keys(errors).length > 0) return { errors, result: null };
  return {
    errors,
    result: calculateWaterDemand(
      nums as Parameters<typeof calculateWaterDemand>[0],
    ),
  };
}
