import { calculateMetalRoofCost } from './calculation';
import type {
  MetalRoofCostFieldErrors,
  MetalRoofCostInput,
  MetalRoofCostResult,
} from './types';

export interface MetalRoofCostValidation {
  isValid: boolean;
  errors: MetalRoofCostFieldErrors;
  result: MetalRoofCostResult | null;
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

export function validateMetalRoofCostInput(
  input: MetalRoofCostInput,
): MetalRoofCostValidation {
  const L = parseNum(input.lengthM);
  const W = parseNum(input.widthM);
  const M = parseNum(input.pitchMultiplier);
  const pL = parseNum(input.panelLengthCm);
  const pW = parseNum(input.panelWidthCm);
  const waste = parseNum(input.wastePct);
  const cost = parseNum(input.costPerPanelPkr);

  if (L.blank || W.blank || pL.blank || pW.blank) {
    return { isValid: false, errors: {}, result: null };
  }
  if (input.access === 'no' && M.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: MetalRoofCostFieldErrors = {};
  if (L.invalid || L.value === null || !(L.value > 0)) {
    errors.lengthM = 'Enter a positive length.';
  }
  if (W.invalid || W.value === null || !(W.value > 0)) {
    errors.widthM = 'Enter a positive width.';
  }
  let pitchMultiplier = 1;
  if (input.access === 'no') {
    if (M.invalid || M.value === null || !(M.value > 0)) {
      errors.pitchMultiplier = 'Enter a positive pitch multiplier.';
    } else pitchMultiplier = M.value;
  }
  if (pL.invalid || pL.value === null || !(pL.value > 0)) {
    errors.panelLengthCm = 'Enter a positive panel length.';
  }
  if (pW.invalid || pW.value === null || !(pW.value > 0)) {
    errors.panelWidthCm = 'Enter a positive panel width.';
  }
  let wastePct = 10;
  if (!waste.blank) {
    if (waste.invalid || waste.value === null || waste.value < 0) {
      errors.wastePct = 'Enter a non-negative waste %.';
    } else wastePct = waste.value;
  } else {
    errors.wastePct = 'Enter waste % (Omni suggests ~10%).';
  }
  let costPerPanelPkr: number | null = null;
  if (!cost.blank) {
    if (cost.invalid || cost.value === null || cost.value < 0) {
      errors.costPerPanelPkr = 'Enter a non-negative PKR price.';
    } else costPerPanelPkr = cost.value;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateMetalRoofCost({
      access: input.access,
      lengthM: L.value!,
      widthM: W.value!,
      pitchMultiplier,
      panelLengthCm: pL.value!,
      panelWidthCm: pW.value!,
      wastePct,
      costPerPanelPkr,
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form:
          err instanceof Error
            ? err.message
            : 'Could not calculate metal roof cost.',
      },
      result: null,
    };
  }
}
