import { calculateSepsis3 } from './calculation';
import type {
  Sepsis3FieldErrors,
  Sepsis3Input,
  Sepsis3Result,
} from './types';

export interface Sepsis3Validation {
  errors: Sepsis3FieldErrors;
  result: Sepsis3Result | null;
}

export function validateSepsis3Input(input: Sepsis3Input): Sepsis3Validation {
  if (
    input.qsofa === '' ||
    input.sofa === '' ||
    input.vasopressors === '' ||
    input.lactate === ''
  ) {
    return { errors: {}, result: null };
  }
  return {
    errors: {},
    result: calculateSepsis3({
      qsofaHigh: input.qsofa === 'high',
      sofaHigh: input.sofa === 'high',
      vasopressors: input.vasopressors === 'yes',
      lactateHigh: input.lactate === 'high',
    }),
  };
}
