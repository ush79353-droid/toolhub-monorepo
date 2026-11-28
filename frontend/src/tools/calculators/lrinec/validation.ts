import { calculateLrinec } from './calculation';
import type { LrinecFieldErrors, LrinecInput, LrinecResult } from './types';

export interface LrinecValidation {
  errors: LrinecFieldErrors;
  result: LrinecResult | null;
}

export function validateLrinecInput(input: LrinecInput): LrinecValidation {
  return { errors: {}, result: calculateLrinec(input) };
}
