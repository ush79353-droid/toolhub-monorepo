import { calculatePlasticFootprint } from './calculation';
import type {
  PlasticFootprintFieldErrors,
  PlasticFootprintInput,
  PlasticFootprintResult,
} from './types';

export function validatePlasticFootprintInput(
  input: PlasticFootprintInput,
): {
  errors: PlasticFootprintFieldErrors;
  result: PlasticFootprintResult | null;
} {
  const errors: PlasticFootprintFieldErrors = {};
  const nums: Record<string, number> = {};

  for (const key of Object.keys(input) as (keyof PlasticFootprintInput)[]) {
    const raw = input[key].trim();
    if (raw === '') {
      errors[key] = 'Enter a value.';
      continue;
    }
    const n = Number(raw);
    if (!Number.isFinite(n)) {
      errors[key] = 'Enter a valid number.';
      continue;
    }
    if (n < 0) {
      errors[key] = 'Cannot be negative.';
      continue;
    }
    nums[key] = n;
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  return {
    errors,
    result: calculatePlasticFootprint(
      nums as unknown as Parameters<typeof calculatePlasticFootprint>[0],
    ),
  };
}
