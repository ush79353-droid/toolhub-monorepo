import { calculateHomaIr, glucoseToMgDl } from './calculation';
import type {
  HomaIrFieldErrors,
  HomaIrInput,
  HomaIrResult,
} from './types';

export interface HomaIrValidation {
  isValid: boolean;
  errors: HomaIrFieldErrors;
  result: HomaIrResult | null;
}

function parsePositive(raw: string): {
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

export function validateHomaIrInput(input: HomaIrInput): HomaIrValidation {
  const errors: HomaIrFieldErrors = {};
  const g = parsePositive(input.fastingGlucose);
  const ins = parsePositive(input.fastingInsulin);

  if (g.blank && ins.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  if (g.blank || g.invalid || g.value === null || !(g.value > 0)) {
    errors.fastingGlucose = 'Enter a positive fasting glucose.';
  }
  if (ins.blank || ins.invalid || ins.value === null || !(ins.value > 0)) {
    errors.fastingInsulin = 'Enter a positive fasting insulin (µU/mL or mU/L).';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const result = calculateHomaIr({
    glucoseMgDl: glucoseToMgDl(g.value!, input.glucoseUnit),
    insulinUuMl: ins.value!,
  });
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute HOMA-IR / QUICKI.' },
      result: null,
    };
  }
  return { isValid: true, errors: {}, result };
}
