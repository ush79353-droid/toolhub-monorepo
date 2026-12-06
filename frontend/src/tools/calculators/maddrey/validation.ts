import { bilirubinFromMgDl, bilirubinToMgDl, calculateMaddrey } from './calculation';
import type {
  BilirubinUnit,
  MaddreyFieldErrors,
  MaddreyInput,
  MaddreyResult,
} from './types';

export interface MaddreyValidation {
  isValid: boolean;
  errors: MaddreyFieldErrors;
  result: MaddreyResult | null;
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

export function formatMeasure(value: number, digits = 4): string {
  const t = Number(value.toFixed(digits));
  return String(t);
}

export function convertBilirubinDisplay(
  raw: string,
  from: BilirubinUnit,
  to: BilirubinUnit,
): string {
  if (from === to) return raw;
  const parsed = parseNumber(raw);
  if (parsed.value === null) return raw;
  const mg = bilirubinToMgDl(parsed.value, from);
  return formatMeasure(bilirubinFromMgDl(mg, to));
}

export function validateMaddreyInput(input: MaddreyInput): MaddreyValidation {
  const errors: MaddreyFieldErrors = {};
  const pt = parseNumber(input.patientPtSec);
  const control = parseNumber(input.controlPtSec);
  const bili = parseNumber(input.bilirubin);

  if (pt.blank && bili.blank && (control.blank || control.value === 12)) {
    // Default control alone → empty result
    if (!control.blank && (control.invalid || control.value === null || !(control.value > 0))) {
      errors.controlPtSec = 'Control PT must be positive.';
      return { isValid: false, errors, result: null };
    }
    return { isValid: false, errors: {}, result: null };
  }

  if (pt.blank && bili.blank && control.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  if (pt.blank || pt.invalid || pt.value === null || pt.value < 0) {
    errors.patientPtSec = 'Enter a non-negative patient PT (seconds).';
  }
  if (
    control.blank ||
    control.invalid ||
    control.value === null ||
    !(control.value > 0)
  ) {
    errors.controlPtSec = 'Control PT must be positive.';
  }
  if (bili.blank || bili.invalid || bili.value === null || bili.value < 0) {
    errors.bilirubin = 'Enter a non-negative bilirubin.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const result = calculateMaddrey({
    patientPtSec: pt.value!,
    controlPtSec: control.value!,
    bilirubin: bili.value!,
    bilirubinUnit: input.bilirubinUnit,
  });
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute Maddrey DF.' },
      result: null,
    };
  }
  return { isValid: true, errors: {}, result };
}
