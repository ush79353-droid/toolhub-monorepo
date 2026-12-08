import {
  calculatePassiveHouseSavings,
  parsePassiveHouseSavingsInput,
} from './calculation';
import type {
  PassiveHouseSavingsFieldErrors,
  PassiveHouseSavingsInput,
  PassiveHouseSavingsResult,
} from './types';

export function validatePassiveHouseSavingsInput(
  input: PassiveHouseSavingsInput,
): {
  errors: PassiveHouseSavingsFieldErrors;
  result: PassiveHouseSavingsResult | null;
} {
  const parsed = parsePassiveHouseSavingsInput(input);
  if (!parsed.ok) {
    return {
      errors: { [parsed.field]: parsed.message },
      result: null,
    };
  }
  return {
    errors: {},
    result: calculatePassiveHouseSavings(parsed.nums),
  };
}
