import { calculateMaintenanceFluids, weightToKg } from './calculation';
import type {
  MaintenanceFluidsFieldErrors,
  MaintenanceFluidsInput,
  MaintenanceFluidsResult,
} from './types';

export interface MaintenanceFluidsValidation {
  errors: MaintenanceFluidsFieldErrors;
  result: MaintenanceFluidsResult | null;
}

export function validateMaintenanceFluidsInput(
  input: MaintenanceFluidsInput,
): MaintenanceFluidsValidation {
  const errors: MaintenanceFluidsFieldErrors = {};
  if (input.weightRaw.trim() === '') {
    return { errors: {}, result: null };
  }
  const n = Number(input.weightRaw);
  if (!Number.isFinite(n) || n <= 0) {
    errors.weightRaw = 'Enter a positive weight.';
    return { errors, result: null };
  }
  const kg = weightToKg(n, input.weightUnit);
  return { errors: {}, result: calculateMaintenanceFluids(kg) };
}
