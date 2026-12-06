import {
  cholMgToMmol,
  cholMmolToMg,
  formatConcentration,
  trigMgToMmol,
  trigMmolToMg,
} from './calculation';
import type {
  CholesterolUnitsFieldErrors,
  CholesterolUnitsInput,
} from './types';

export interface CholesterolUnitsValidation {
  isValid: boolean;
  errors: CholesterolUnitsFieldErrors;
  next: CholesterolUnitsInput;
}

function parseNonNeg(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value) || value < 0) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

/** Apply conversion driven by lastEdited field; clear pair when blank. */
export function validateCholesterolUnitsInput(
  input: CholesterolUnitsInput,
): CholesterolUnitsValidation {
  const errors: CholesterolUnitsFieldErrors = {};
  const next = { ...input };

  switch (input.lastEdited) {
    case 'cholMgDl': {
      const p = parseNonNeg(input.cholMgDl);
      if (p.blank) next.cholMmolL = '';
      else if (p.invalid || p.value === null) {
        errors.cholMgDl = 'Enter a non-negative value (mg/dL).';
      } else {
        next.cholMmolL = formatConcentration(cholMgToMmol(p.value));
      }
      break;
    }
    case 'cholMmolL': {
      const p = parseNonNeg(input.cholMmolL);
      if (p.blank) next.cholMgDl = '';
      else if (p.invalid || p.value === null) {
        errors.cholMmolL = 'Enter a non-negative value (mmol/L).';
      } else {
        next.cholMgDl = formatConcentration(cholMmolToMg(p.value));
      }
      break;
    }
    case 'trigMgDl': {
      const p = parseNonNeg(input.trigMgDl);
      if (p.blank) next.trigMmolL = '';
      else if (p.invalid || p.value === null) {
        errors.trigMgDl = 'Enter a non-negative value (mg/dL).';
      } else {
        next.trigMmolL = formatConcentration(trigMgToMmol(p.value));
      }
      break;
    }
    case 'trigMmolL': {
      const p = parseNonNeg(input.trigMmolL);
      if (p.blank) next.trigMgDl = '';
      else if (p.invalid || p.value === null) {
        errors.trigMmolL = 'Enter a non-negative value (mmol/L).';
      } else {
        next.trigMgDl = formatConcentration(trigMmolToMg(p.value));
      }
      break;
    }
    default:
      break;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    next,
  };
}
