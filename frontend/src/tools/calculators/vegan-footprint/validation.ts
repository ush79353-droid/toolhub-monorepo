import { calculateVeganFootprint } from './calculation';
import type {
  VeganFootprintFieldErrors,
  VeganFootprintInput,
  VeganFootprintResult,
} from './types';

export function validateVeganFootprintInput(input: VeganFootprintInput): {
  errors: VeganFootprintFieldErrors;
  result: VeganFootprintResult | null;
} {
  const errors: VeganFootprintFieldErrors = {};
  const raw = input.daysVegan.trim();
  if (raw === '') {
    errors.daysVegan = 'Enter days vegan.';
    return { errors, result: null };
  }
  const days = Number(raw);
  if (!Number.isFinite(days)) {
    errors.daysVegan = 'Enter a valid number.';
    return { errors, result: null };
  }
  if (days < 0) {
    errors.daysVegan = 'Cannot be negative.';
    return { errors, result: null };
  }
  return { errors, result: calculateVeganFootprint(days) };
}
