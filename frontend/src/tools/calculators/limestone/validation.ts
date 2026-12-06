import { calculateLimestone } from './calculation';
import {
  LIMESTONE_DENSITY_KG_M3,
  type LimestoneFieldErrors,
  type LimestoneInput,
  type LimestoneResult,
} from './types';

export interface LimestoneValidation {
  isValid: boolean;
  errors: LimestoneFieldErrors;
  result: LimestoneResult | null;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function validateLimestoneInput(
  input: LimestoneInput,
): LimestoneValidation {
  const L = parseNum(input.lengthM);
  const W = parseNum(input.widthM);
  const depth = parseNum(input.depthCm);
  const waste = parseNum(input.wastePercent);
  const dens = parseNum(input.densityKgM3);
  const pT = parseNum(input.pricePerTonne);
  const pV = parseNum(input.pricePerM3);

  if (L.blank && W.blank && depth.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: LimestoneFieldErrors = {};
  const pos = (
    key: keyof LimestoneInput,
    parsed: ReturnType<typeof parseNum>,
    label: string,
  ): number | null => {
    if (parsed.blank) {
      errors[key] = `Enter ${label}.`;
      return null;
    }
    if (parsed.invalid || parsed.value === null || !(parsed.value > 0)) {
      errors[key] = `Enter a positive ${label}.`;
      return null;
    }
    return parsed.value;
  };

  const lengthM = pos('lengthM', L, 'length');
  const widthM = pos('widthM', W, 'width');
  const depthCm = pos('depthCm', depth, 'depth');

  let densityKgM3: number | null = null;
  if (input.limestoneType !== 'custom') {
    densityKgM3 = LIMESTONE_DENSITY_KG_M3[input.limestoneType];
  } else {
    densityKgM3 = pos('densityKgM3', dens, 'density');
  }

  let wastePercent = 5;
  if (waste.blank) errors.wastePercent = 'Enter waste percent.';
  else if (waste.invalid || waste.value === null || waste.value < 0) {
    errors.wastePercent = 'Waste percent cannot be negative.';
  } else wastePercent = waste.value;

  let pricePerTonne: number | null = null;
  let pricePerM3: number | null = null;
  if (!pT.blank) {
    if (pT.invalid || pT.value === null || pT.value < 0) {
      errors.pricePerTonne = 'Enter a non-negative price per tonne.';
    } else pricePerTonne = pT.value;
  }
  if (!pV.blank) {
    if (pV.invalid || pV.value === null || pV.value < 0) {
      errors.pricePerM3 = 'Enter a non-negative price per m³.';
    } else pricePerM3 = pV.value;
  }

  if (
    Object.keys(errors).length > 0 ||
    lengthM === null ||
    widthM === null ||
    depthCm === null ||
    densityKgM3 === null
  ) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateLimestone({
      densityKgM3,
      lengthM,
      widthM,
      depthCm,
      wastePercent,
      pricePerTonne,
      pricePerM3,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate limestone.',
      },
      result: null,
    };
  }
}
