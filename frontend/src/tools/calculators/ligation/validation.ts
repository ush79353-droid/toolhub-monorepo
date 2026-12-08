import { calculateLigation } from './calculation';
import type {
  LigationFieldErrors,
  LigationInput,
  LigationResult,
} from './types';

export interface LigationValidation {
  isValid: boolean;
  errors: LigationFieldErrors;
  result: LigationResult | null;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

export function validateLigationInput(input: LigationInput): LigationValidation {
  const insertL = parseNum(input.insertLengthKb);
  const vectorL = parseNum(input.vectorLengthKb);
  const vectorM = parseNum(input.vectorMassNg);

  if (insertL.blank && vectorL.blank && vectorM.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: LigationFieldErrors = {};
  if (
    insertL.blank ||
    insertL.invalid ||
    insertL.value === null ||
    !(insertL.value > 0)
  ) {
    errors.insertLengthKb = 'Enter positive insert length (kb).';
  }
  if (
    vectorL.blank ||
    vectorL.invalid ||
    vectorL.value === null ||
    !(vectorL.value > 0)
  ) {
    errors.vectorLengthKb = 'Enter positive vector length (kb).';
  }
  if (
    vectorM.blank ||
    vectorM.invalid ||
    vectorM.value === null ||
    !(vectorM.value > 0)
  ) {
    errors.vectorMassNg = 'Enter positive vector mass (ng).';
  }
  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateLigation({
      insertLengthKb: insertL.value!,
      vectorLengthKb: vectorL.value!,
      vectorMassNg: vectorM.value!,
      ratio: input.ratio,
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
