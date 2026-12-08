import { calculateProteinMolecularWeight } from './calculation';
import type {
  ProteinMolecularWeightFieldErrors,
  ProteinMolecularWeightInput,
  ProteinMolecularWeightResult,
} from './types';

export function validateProteinMolecularWeightInput(
  input: ProteinMolecularWeightInput,
): {
  errors: ProteinMolecularWeightFieldErrors;
  result: ProteinMolecularWeightResult | null;
} {
  const count = input.residues.filter((r) => r).length;
  if (count === 0) {
    return {
      errors: { residues: 'Select at least one amino acid.' },
      result: null,
    };
  }

  try {
    return { errors: {}, result: calculateProteinMolecularWeight(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
