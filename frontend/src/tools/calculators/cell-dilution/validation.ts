import { calculateCellDilution } from './calculation';
import type {
  CellDilutionFieldErrors,
  CellDilutionInput,
  CellDilutionResult,
} from './types';

export interface CellDilutionValidation {
  isValid: boolean;
  errors: CellDilutionFieldErrors;
  result: CellDilutionResult | null;
}

function parseOpt(raw: string): number | null | 'invalid' {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return null;
  const value = Number(cleaned);
  if (!Number.isFinite(value) || !(value > 0)) return 'invalid';
  return value;
}

export function validateCellDilutionInput(
  input: CellDilutionInput,
): CellDilutionValidation {
  const fields = {
    initialConcentration: parseOpt(input.initialConcentration),
    volumeForSuspension: parseOpt(input.volumeForSuspension),
    finalConcentration: parseOpt(input.finalConcentration),
    finalVolume: parseOpt(input.finalVolume),
  };

  const errors: CellDilutionFieldErrors = {};
  for (const [key, val] of Object.entries(fields)) {
    if (val === 'invalid') {
      errors[key as keyof CellDilutionInput] = 'Enter a positive number.';
    }
  }
  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const known = Object.values(fields).filter((v) => typeof v === 'number').length;
  if (known === 0) return { isValid: false, errors: {}, result: null };
  if (known !== 3) {
    return {
      isValid: false,
      errors: { form: 'Enter exactly three values to solve for the fourth.' },
      result: null,
    };
  }

  try {
    const result = calculateCellDilution({
      initialConcentration:
        fields.initialConcentration === 'invalid'
          ? null
          : fields.initialConcentration,
      volumeForSuspension:
        fields.volumeForSuspension === 'invalid'
          ? null
          : fields.volumeForSuspension,
      finalConcentration:
        fields.finalConcentration === 'invalid'
          ? null
          : fields.finalConcentration,
      finalVolume:
        fields.finalVolume === 'invalid' ? null : fields.finalVolume,
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form: err instanceof Error ? err.message : 'Could not calculate.',
      },
      result: null,
    };
  }
}
