import {
  lengthFromStrength,
  packResult,
  roundWelding,
  strengthFromGeometry,
  type WeldingResult,
} from './calculation';
import type {
  WeldingField,
  WeldingFieldErrors,
  WeldingInput,
} from './types';

export interface WeldingValidation {
  isValid: boolean;
  errors: WeldingFieldErrors;
  result: WeldingResult | null;
  nextInput: WeldingInput | null;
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

function fmt(n: number): string {
  return String(roundWelding(n, 6));
}

export function validateWeldingInput(input: WeldingInput): WeldingValidation {
  const L = parseNum(input.lengthMm);
  const s = parseNum(input.sizeMm);
  const s2 = parseNum(input.size2Mm);
  const sig = parseNum(input.tensileMpa);
  const tau = parseNum(input.shearMpa);
  const P = parseNum(input.strengthN);
  const edit: WeldingField = input.lastEdited;

  const filled = [!L.blank, !s.blank, !sig.blank, !P.blank].filter(Boolean).length;
  if (filled < 3 && !(filled === 2 && edit === 'strengthN')) {
    // need 3 of 4 typically, or strength from 3 geometry fields
  }
  if (L.blank && s.blank && sig.blank && P.blank) {
    return { isValid: false, errors: {}, result: null, nextInput: null };
  }

  const errors: WeldingFieldErrors = {};
  if (!L.blank && (L.invalid || !(L.value! > 0))) errors.lengthMm = 'Enter positive length.';
  if (!s.blank && (s.invalid || !(s.value! > 0))) errors.sizeMm = 'Enter positive size.';
  if (!sig.blank && (sig.invalid || !(sig.value! > 0))) errors.tensileMpa = 'Enter positive σₜ.';
  if (!P.blank && (P.invalid || !(P.value! > 0))) errors.strengthN = 'Enter positive strength.';
  if (!s2.blank && (s2.invalid || !(s2.value! > 0))) errors.size2Mm = 'Enter positive t₂.';
  if (!tau.blank && (tau.invalid || !(tau.value! > 0))) errors.shearMpa = 'Enter positive τ.';

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null, nextInput: null };
  }

  try {
    const size2 = s2.blank ? null : s2.value;
    const shear = tau.blank ? null : tau.value;
    let lengthMm = L.value;
    const sizeMm = s.value;
    const tensileMpa = sig.value;
    let strengthN = P.value;

    if (lengthMm != null && sizeMm != null && tensileMpa != null && (edit !== 'strengthN' || P.blank)) {
      strengthN = strengthFromGeometry({
        weldType: input.weldType,
        lengthMm,
        sizeMm,
        size2Mm: size2,
        tensileMpa,
        shearMpa: shear,
      });
    } else if (
      strengthN != null &&
      sizeMm != null &&
      tensileMpa != null &&
      (edit === 'lengthMm' || L.blank)
    ) {
      lengthMm = lengthFromStrength({
        weldType: input.weldType,
        sizeMm,
        size2Mm: size2,
        tensileMpa,
        shearMpa: shear,
        strengthN,
      });
    } else if (lengthMm == null || sizeMm == null || tensileMpa == null) {
      return { isValid: false, errors: {}, result: null, nextInput: null };
    } else if (strengthN == null) {
      strengthN = strengthFromGeometry({
        weldType: input.weldType,
        lengthMm,
        sizeMm,
        size2Mm: size2,
        tensileMpa,
        shearMpa: shear,
      });
    }

    const result = packResult({
      weldType: input.weldType,
      lengthMm: roundWelding(lengthMm!),
      sizeMm: roundWelding(sizeMm!),
      size2Mm: size2 === null ? null : roundWelding(size2),
      tensileMpa: roundWelding(tensileMpa!),
      shearMpa: shear === null ? null : roundWelding(shear),
      strengthN: roundWelding(strengthN!),
    });

    const nextInput: WeldingInput = {
      ...input,
      lengthMm: fmt(result.lengthMm),
      sizeMm: fmt(result.sizeMm),
      tensileMpa: fmt(result.tensileMpa),
      strengthN: fmt(result.strengthN),
    };
    if (edit === 'lengthMm') nextInput.lengthMm = input.lengthMm;
    if (edit === 'sizeMm') nextInput.sizeMm = input.sizeMm;
    if (edit === 'tensileMpa') nextInput.tensileMpa = input.tensileMpa;
    if (edit === 'strengthN') nextInput.strengthN = input.strengthN;

    return { isValid: true, errors: {}, result, nextInput };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form: err instanceof Error ? err.message : 'Could not calculate.',
      },
      result: null,
      nextInput: null,
    };
  }
}
