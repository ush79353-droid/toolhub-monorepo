import { buildCubeRootResult, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type CrFieldErrors,
  type CubeRootInput,
  type CubeRootResult,
} from './types';

export function evaluateCubeRoot(input: CubeRootInput): {
  errors: CrFieldErrors;
  result: CubeRootResult | null;
  incomplete: boolean;
} {
  if (!input.x.trim()) {
    return { errors: {}, result: null, incomplete: true };
  }

  const x = parseNumber(input.x);
  if (x == null) {
    if (input.x.trim() && /e/i.test(input.x) && !Number.isFinite(Number(input.x.trim()))) {
      return {
        errors: {
          x: 'The entered number exceeds the supported calculation range.',
          form: 'The entered number exceeds the supported calculation range.',
        },
        result: null,
        incomplete: false,
      };
    }
    return {
      errors: {
        x: 'Please enter a valid numerical value.',
        form: 'Please enter a valid numerical value.',
      },
      result: null,
      incomplete: false,
    };
  }

  const result = buildCubeRootResult(x);
  if (!result) {
    return {
      errors: {
        form: 'The entered number exceeds the supported calculation range.',
      },
      result: null,
      incomplete: false,
    };
  }

  return { errors: {}, result, incomplete: false };
}

export function resetCubeRootCalculator(): CubeRootInput {
  return createDefaultInput();
}

export function clearCubeRootCalculator(): CubeRootInput {
  return createBlankInput();
}
