import { calculateMaskVsNoMask } from './calculation';
import type {
  MaskVsNoMaskFieldErrors,
  MaskVsNoMaskInput,
  MaskVsNoMaskResult,
} from './types';

export interface MaskVsNoMaskValidation {
  errors: MaskVsNoMaskFieldErrors;
  result: MaskVsNoMaskResult | null;
}

export function validateMaskVsNoMaskInput(
  input: MaskVsNoMaskInput,
): MaskVsNoMaskValidation {
  const errors: MaskVsNoMaskFieldErrors = {};
  const blanks =
    input.filtrationPctRaw.trim() === '' ||
    input.r0Raw.trim() === '' ||
    input.percentWearingRaw.trim() === '';
  if (blanks) {
    return { errors: {}, result: null };
  }

  const filt = Number(input.filtrationPctRaw);
  const r0 = Number(input.r0Raw);
  const pct = Number(input.percentWearingRaw);

  if (!Number.isFinite(filt) || filt < 0 || filt > 100) {
    errors.filtrationPctRaw = 'Enter filtration between 0 and 100%.';
  }
  if (!Number.isFinite(r0) || r0 < 0 || r0 > 20) {
    errors.r0Raw = 'Enter a non-negative R₀ (typical 2.4–4.0).';
  }
  if (!Number.isFinite(pct) || pct < 0 || pct > 100) {
    errors.percentWearingRaw = 'Enter a percentage between 0 and 100.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  return {
    errors: {},
    result: calculateMaskVsNoMask({
      wearsMask: input.wearsMask === 'yes',
      filtrationFraction: filt / 100,
      r0,
      adoptionFraction: pct / 100,
    }),
  };
}
