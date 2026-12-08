import { calculatePaperWeight } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type PaperWeightFieldErrors,
  type PaperWeightInput,
  type PaperWeightResult,
} from './types';

export function evaluatePaperWeight(input: PaperWeightInput): {
  errors: PaperWeightFieldErrors;
  result: PaperWeightResult | null;
} {
  try {
    return { errors: {}, result: calculatePaperWeight(input) };
  } catch (err) {
    return {
      errors: {
        form:
          err instanceof Error
            ? err.message
            : 'Unable to calculate paper weight.',
      },
      result: null,
    };
  }
}

export function resetPaperWeightCalculator(): PaperWeightInput {
  return createDefaultInput();
}

export function clearPaperWeightCalculator(): PaperWeightInput {
  return createBlankInput();
}
