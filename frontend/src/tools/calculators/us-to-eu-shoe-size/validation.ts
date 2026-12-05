import {
  validateShoeSizeInputs,
  withCategory,
} from '../shoe-size-conversion/validation';
import type {
  ShoeCategory,
  ShoeSizeFieldErrors,
  ShoeSizeInput,
  ShoeSizeResult,
} from '../shoe-size-conversion/types';
import {
  createEmptyChildInput,
  createEmptyInput,
} from './types';

export { withCategory };

export function evaluateUsToEu(input: ShoeSizeInput): {
  errors: ShoeSizeFieldErrors;
  result: ShoeSizeResult | null;
} {
  return validateShoeSizeInputs(input);
}

export function switchAgeGroup(
  input: ShoeSizeInput,
  category: ShoeCategory
): ShoeSizeInput {
  if (category === input.category) return input;
  if (category === 'adult') {
    return { ...createEmptyInput() };
  }
  return { ...createEmptyChildInput() };
}
