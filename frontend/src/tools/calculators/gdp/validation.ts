import { calculateGdpExpenditure } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type GdpFieldErrors,
  type GdpInput,
  type GdpResult,
} from './types';

export function evaluateGdp(input: GdpInput): {
  errors: GdpFieldErrors;
  result: GdpResult | null;
} {
  try {
    return { errors: {}, result: calculateGdpExpenditure(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Unable to calculate GDP.',
      },
      result: null,
    };
  }
}

export function resetGdpCalculator(): GdpInput {
  return createDefaultInput();
}

export function clearGdpCalculator(): GdpInput {
  return createBlankInput();
}
