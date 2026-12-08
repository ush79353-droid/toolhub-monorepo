import { calculateWastewater } from './calculation';
import type {
  WastewaterFieldErrors,
  WastewaterInput,
  WastewaterResult,
} from './types';

export function validateWastewaterInput(input: WastewaterInput): {
  errors: WastewaterFieldErrors;
  result: WastewaterResult | null;
} {
  try {
    return { errors: {}, result: calculateWastewater(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
