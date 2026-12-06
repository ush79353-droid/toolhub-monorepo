import { calculateMeld } from './calculation';
import type { MeldFieldErrors, MeldInput, MeldResult } from './types';

export interface MeldValidation {
  isValid: boolean;
  errors: MeldFieldErrors;
  result: MeldResult | null;
}

function parseNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function validateMeldInput(input: MeldInput): MeldValidation {
  const errors: MeldFieldErrors = {};
  const bili = parseNumber(input.bilirubinMgDl);
  const cr = parseNumber(input.creatinineMgDl);
  const inr = parseNumber(input.inr);
  const na = parseNumber(input.sodiumMmolL);

  if (bili.blank && cr.blank && inr.blank && na.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  if (bili.blank || bili.invalid || bili.value === null || !(bili.value > 0)) {
    errors.bilirubinMgDl = 'Enter a positive bilirubin (mg/dL).';
  }
  if (cr.blank || cr.invalid || cr.value === null || !(cr.value > 0)) {
    errors.creatinineMgDl = 'Enter a positive creatinine (mg/dL).';
  }
  if (inr.blank || inr.invalid || inr.value === null || !(inr.value > 0)) {
    errors.inr = 'Enter a positive INR.';
  }
  if (na.blank || na.invalid || na.value === null || !(na.value > 0)) {
    errors.sodiumMmolL = 'Enter a positive sodium (mmol/L).';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const result = calculateMeld({
    bilirubinMgDl: bili.value!,
    creatinineMgDl: cr.value!,
    inr: inr.value!,
    sodiumMmolL: na.value!,
  });
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute MELD.' },
      result: null,
    };
  }
  return { isValid: true, errors: {}, result };
}
