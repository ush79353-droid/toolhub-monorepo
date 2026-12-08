import { calculateProteinConcentration } from './calculation';
import type {
  ProteinConcentrationFieldErrors,
  ProteinConcentrationInput,
  ProteinConcentrationResult,
} from './types';

function parseNum(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

export function validateProteinConcentrationInput(
  input: ProteinConcentrationInput,
): {
  errors: ProteinConcentrationFieldErrors;
  result: ProteinConcentrationResult | null;
} {
  const errors: ProteinConcentrationFieldErrors = {};

  if (parseNum(input.absorbance) === null) {
    errors.absorbance = 'Enter absorbance.';
  } else if ((parseNum(input.absorbance) ?? -1) < 0) {
    errors.absorbance = 'Absorbance cannot be negative.';
  }

  if (parseNum(input.extinctionMolar) === null) {
    errors.extinctionMolar = 'Enter extinction coefficient.';
  } else if ((parseNum(input.extinctionMolar) ?? 0) <= 0) {
    errors.extinctionMolar = 'ε must be positive.';
  }

  if (parseNum(input.molecularWeightGPerMol) === null) {
    errors.molecularWeightGPerMol = 'Enter molecular weight.';
  } else if ((parseNum(input.molecularWeightGPerMol) ?? 0) <= 0) {
    errors.molecularWeightGPerMol = 'MW must be positive.';
  }

  if (parseNum(input.pathlengthCm) === null) {
    errors.pathlengthCm = 'Enter pathlength.';
  } else if ((parseNum(input.pathlengthCm) ?? 0) <= 0) {
    errors.pathlengthCm = 'Pathlength must be positive.';
  }

  if (parseNum(input.dilutionFactor) === null) {
    errors.dilutionFactor = 'Enter dilution factor.';
  } else if ((parseNum(input.dilutionFactor) ?? 0) <= 0) {
    errors.dilutionFactor = 'Dilution factor must be positive.';
  }

  if (Object.keys(errors).length > 0) return { errors, result: null };

  try {
    return { errors: {}, result: calculateProteinConcentration(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
