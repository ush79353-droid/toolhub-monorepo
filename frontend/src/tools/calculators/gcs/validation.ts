import { calculateGcs } from './calculation';
import type { GcsFieldErrors, GcsInput, GcsResult } from './types';

export interface GcsValidation {
  errors: GcsFieldErrors;
  result: GcsResult | null;
}

export function validateGcsInput(input: GcsInput): GcsValidation {
  return { errors: {}, result: calculateGcs(input) };
}
