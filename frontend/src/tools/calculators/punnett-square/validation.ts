import { calculatePunnettSquare } from './calculation';
import type {
  Genotype,
  PunnettSquareFieldErrors,
  PunnettSquareInput,
  PunnettSquareResult,
} from './types';

const VALID: Genotype[] = ['AA', 'Aa', 'aa'];

export function validatePunnettSquareInput(input: PunnettSquareInput): {
  errors: PunnettSquareFieldErrors;
  result: PunnettSquareResult | null;
} {
  const errors: PunnettSquareFieldErrors = {};
  if (!VALID.includes(input.mother)) errors.mother = 'Choose mother genotype.';
  if (!VALID.includes(input.father)) errors.father = 'Choose father genotype.';
  if (Object.keys(errors).length > 0) return { errors, result: null };

  return { errors: {}, result: calculatePunnettSquare(input) };
}
