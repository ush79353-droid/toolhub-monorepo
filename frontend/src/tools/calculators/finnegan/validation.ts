import { calculateFinnegan } from './calculation';
import type {
  FinneganFieldErrors,
  FinneganInput,
  FinneganResult,
} from './types';

export interface FinneganValidation {
  errors: FinneganFieldErrors;
  result: FinneganResult | null;
}

export function validateFinneganInput(input: FinneganInput): FinneganValidation {
  return { errors: {}, result: calculateFinnegan(input) };
}
