import {
  albuminFromGL,
  albuminToGL,
  bilirubinFromUmol,
  bilirubinToUmol,
  calculateLille,
  creatinineFromMgDl,
  creatinineToMgDl,
} from './calculation';
import type {
  AlbuminUnit,
  BilirubinUnit,
  CreatinineUnit,
  LilleFieldErrors,
  LilleInput,
  LilleResult,
} from './types';

export interface LilleValidation {
  isValid: boolean;
  errors: LilleFieldErrors;
  result: LilleResult | null;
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

export function convertCreatinineDisplay(
  raw: string,
  from: CreatinineUnit,
  to: CreatinineUnit,
): string {
  if (from === to) return raw;
  const p = parseNumber(raw);
  if (p.value === null) return raw;
  return formatMeasure(
    creatinineFromMgDl(creatinineToMgDl(p.value, from), to),
  );
}

export function convertAlbuminDisplay(
  raw: string,
  from: AlbuminUnit,
  to: AlbuminUnit,
): string {
  if (from === to) return raw;
  const p = parseNumber(raw);
  if (p.value === null) return raw;
  return formatMeasure(albuminFromGL(albuminToGL(p.value, from), to));
}

export function convertBilirubinDisplay(
  raw: string,
  from: BilirubinUnit,
  to: BilirubinUnit,
): string {
  if (from === to) return raw;
  const p = parseNumber(raw);
  if (p.value === null) return raw;
  return formatMeasure(
    bilirubinFromUmol(bilirubinToUmol(p.value, from), to),
  );
}

export function validateLilleInput(input: LilleInput): LilleValidation {
  const errors: LilleFieldErrors = {};
  const age = parseNumber(input.ageYears);
  const pt = parseNumber(input.ptSec);
  const cr = parseNumber(input.creatinine);
  const alb = parseNumber(input.albumin);
  const b0 = parseNumber(input.bilirubinDay0);
  const b7 = parseNumber(input.bilirubinDay7);

  const allBlank =
    age.blank && pt.blank && cr.blank && alb.blank && b0.blank && b7.blank;
  if (allBlank) {
    return { isValid: false, errors: {}, result: null };
  }

  if (age.blank || age.invalid || age.value === null || !(age.value > 0)) {
    errors.ageYears = 'Enter a positive age in years.';
  }
  if (pt.blank || pt.invalid || pt.value === null || !(pt.value > 0)) {
    errors.ptSec = 'Enter a positive PT in seconds.';
  }
  if (cr.blank || cr.invalid || cr.value === null || !(cr.value > 0)) {
    errors.creatinine = 'Enter a positive creatinine.';
  }
  if (alb.blank || alb.invalid || alb.value === null || !(alb.value > 0)) {
    errors.albumin = 'Enter a positive albumin.';
  }
  if (b0.blank || b0.invalid || b0.value === null || b0.value < 0) {
    errors.bilirubinDay0 = 'Enter a non-negative day-0 bilirubin.';
  }
  if (b7.blank || b7.invalid || b7.value === null || b7.value < 0) {
    errors.bilirubinDay7 = 'Enter a non-negative day-7 bilirubin.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const result = calculateLille({
    ageYears: age.value!,
    ptSec: pt.value!,
    creatinine: cr.value!,
    creatinineUnit: input.creatinineUnit,
    albumin: alb.value!,
    albuminUnit: input.albuminUnit,
    bilirubinDay0: b0.value!,
    bilirubinDay7: b7.value!,
    bilirubinUnit: input.bilirubinUnit,
  });
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute Lille score.' },
      result: null,
    };
  }
  return { isValid: true, errors: {}, result };
}
