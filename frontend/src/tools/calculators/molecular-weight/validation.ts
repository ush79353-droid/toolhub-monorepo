import { calculateMolecularWeight } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type MolecularWeightFieldErrors,
  type MolecularWeightInput,
  type MolecularWeightResult,
} from './types';

export function evaluateMolecularWeight(input: MolecularWeightInput): {
  errors: MolecularWeightFieldErrors;
  result: MolecularWeightResult | null;
  incomplete: boolean;
} {
  if (!input.formula.trim()) {
    return { errors: {}, result: null, incomplete: true };
  }

  try {
    const result = calculateMolecularWeight(input.formula);
    return { errors: {}, result, incomplete: false };
  } catch (err) {
    return {
      errors: {
        formula:
          err instanceof Error ? err.message : 'Invalid molecular formula.',
      },
      result: null,
      incomplete: false,
    };
  }
}

export function resetMolecularWeightCalculator(): MolecularWeightInput {
  return createDefaultInput();
}

export function clearMolecularWeightCalculator(): MolecularWeightInput {
  return createBlankInput();
}
