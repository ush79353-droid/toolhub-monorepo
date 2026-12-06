import {
  calculateLdl,
  cholFromMgDl,
  cholToMgDl,
  trigFromMgDl,
  trigToMgDl,
} from './calculation';
import type {
  LipidUnit,
  LdlFieldErrors,
  LdlInput,
  LdlResult,
} from './types';

export interface LdlValidation {
  isValid: boolean;
  errors: LdlFieldErrors;
  result: LdlResult | null;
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
  return String(Number(value.toFixed(digits)));
}

export function convertSharedUnitDisplay(
  input: LdlInput,
  next: LipidUnit,
): LdlInput {
  if (input.unit === next) return input;
  const convertChol = (raw: string) => {
    const p = parseNumber(raw);
    if (p.value === null) return raw;
    return formatMeasure(cholFromMgDl(cholToMgDl(p.value, input.unit), next));
  };
  const convertTrig = (raw: string) => {
    const p = parseNumber(raw);
    if (p.value === null) return raw;
    return formatMeasure(trigFromMgDl(trigToMgDl(p.value, input.unit), next));
  };
  return {
    ...input,
    unit: next,
    totalCholesterol: convertChol(input.totalCholesterol),
    hdl: convertChol(input.hdl),
    triglycerides: convertTrig(input.triglycerides),
  };
}

export function validateLdlInput(input: LdlInput): LdlValidation {
  const errors: LdlFieldErrors = {};
  const tc = parseNumber(input.totalCholesterol);
  const hdl = parseNumber(input.hdl);
  const tg = parseNumber(input.triglycerides);

  if (tc.blank && hdl.blank && tg.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  if (tc.blank || tc.invalid || tc.value === null || tc.value < 0) {
    errors.totalCholesterol = 'Enter a non-negative total cholesterol.';
  }
  if (hdl.blank || hdl.invalid || hdl.value === null || !(hdl.value > 0)) {
    errors.hdl = 'Enter a positive HDL.';
  }
  if (tg.blank || tg.invalid || tg.value === null || !(tg.value > 0)) {
    errors.triglycerides = 'Enter a positive triglyceride value.';
  }

  if (
    tc.value !== null &&
    hdl.value !== null &&
    !tc.blank &&
    !hdl.blank &&
    hdl.value >= tc.value
  ) {
    errors.hdl = 'HDL must be lower than total cholesterol.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const result = calculateLdl({
    totalCholesterol: tc.value!,
    hdl: hdl.value!,
    triglycerides: tg.value!,
    unit: input.unit,
  });

  if (!result) {
    return {
      isValid: false,
      errors: {
        form: 'Could not estimate LDL from these values (check ranges or use direct LDL).',
      },
      result: null,
    };
  }

  return { isValid: true, errors: {}, result };
}