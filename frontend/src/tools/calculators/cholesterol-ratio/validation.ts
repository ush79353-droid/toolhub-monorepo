import {
  calculateCholesterolRatio,
  cholFromMgDl,
  cholToMgDl,
  trigFromMgDl,
  trigToMgDl,
} from './calculation';
import type {
  CholesterolRatioFieldErrors,
  CholesterolRatioInput,
  CholesterolRatioResult,
  LipidUnit,
} from './types';

export interface CholesterolRatioValidation {
  isValid: boolean;
  errors: CholesterolRatioFieldErrors;
  result: CholesterolRatioResult | null;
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
  input: CholesterolRatioInput,
  next: LipidUnit,
): CholesterolRatioInput {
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
    ldl: convertChol(input.ldl),
    triglycerides: convertTrig(input.triglycerides),
  };
}

export function validateCholesterolRatioInput(
  input: CholesterolRatioInput,
): CholesterolRatioValidation {
  const errors: CholesterolRatioFieldErrors = {};
  const tc = parseNumber(input.totalCholesterol);
  const hdl = parseNumber(input.hdl);
  const ldl = parseNumber(input.ldl);
  const tg = parseNumber(input.triglycerides);

  if (tc.blank && hdl.blank && ldl.blank && tg.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  if (tc.blank || tc.invalid || tc.value === null || !(tc.value > 0)) {
    errors.totalCholesterol = 'Enter a positive total cholesterol.';
  }
  if (hdl.blank || hdl.invalid || hdl.value === null || !(hdl.value > 0)) {
    errors.hdl = 'Enter a positive HDL.';
  }
  if (ldl.blank || ldl.invalid || ldl.value === null || !(ldl.value > 0)) {
    errors.ldl = 'Enter a positive LDL.';
  }
  if (tg.blank || tg.invalid || tg.value === null || !(tg.value > 0)) {
    errors.triglycerides = 'Enter a positive triglyceride value.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const result = calculateCholesterolRatio({
    totalCholesterol: tc.value!,
    hdl: hdl.value!,
    ldl: ldl.value!,
    triglycerides: tg.value!,
    unit: input.unit,
    showTgHdlInMmol: input.showTgHdlInMmol,
  });

  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute cholesterol ratios.' },
      result: null,
    };
  }

  return { isValid: true, errors: {}, result };
}
