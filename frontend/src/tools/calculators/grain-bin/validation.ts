import { calculateGrainBin } from './calculation';
import type {
  GrainBinFieldErrors,
  GrainBinInput,
  GrainBinResult,
} from './types';

export interface GrainBinValidation {
  isValid: boolean;
  errors: GrainBinFieldErrors;
  result: GrainBinResult | null;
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

export function validateGrainBinInput(input: GrainBinInput): GrainBinValidation {
  const diameter = parseNum(input.diameterM);
  const height = parseNum(input.sidewallHeightM);
  const roofH = parseNum(input.roofHeightM);
  const hopperH = parseNum(input.hopperHeightM);
  const length = parseNum(input.lengthM);
  const width = parseNum(input.widthM);
  const density = parseNum(input.grainDensityKgM3);

  if (
    diameter.blank &&
    height.blank &&
    length.blank &&
    width.blank &&
    density.blank
  ) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: GrainBinFieldErrors = {};
  if (height.blank || height.invalid || height.value === null || !(height.value > 0)) {
    errors.sidewallHeightM = 'Enter a positive sidewall height (m).';
  }
  if (
    density.blank ||
    density.invalid ||
    density.value === null ||
    !(density.value > 0)
  ) {
    errors.grainDensityKgM3 = 'Enter grain density as positive kg/m³.';
  }

  if (input.shape === 'round') {
    if (
      diameter.blank ||
      diameter.invalid ||
      diameter.value === null ||
      !(diameter.value > 0)
    ) {
      errors.diameterM = 'Enter a positive diameter (m).';
    }
  } else {
    if (
      length.blank ||
      length.invalid ||
      length.value === null ||
      !(length.value > 0)
    ) {
      errors.lengthM = 'Enter a positive length (m).';
    }
    if (
      width.blank ||
      width.invalid ||
      width.value === null ||
      !(width.value > 0)
    ) {
      errors.widthM = 'Enter a positive width (m).';
    }
    if (
      (input.roof !== 'none' || input.hasHopper) &&
      (diameter.blank ||
        diameter.invalid ||
        diameter.value === null ||
        !(diameter.value > 0))
    ) {
      errors.diameterM = 'Diameter needed for roof/hopper volume.';
    }
  }

  if (input.roof !== 'none') {
    if (roofH.invalid || (!roofH.blank && roofH.value !== null && roofH.value < 0)) {
      errors.roofHeightM = 'Roof height cannot be negative.';
    }
  }
  if (input.hasHopper) {
    if (
      hopperH.blank ||
      hopperH.invalid ||
      hopperH.value === null ||
      !(hopperH.value > 0)
    ) {
      errors.hopperHeightM = 'Enter a positive hopper height (m).';
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateGrainBin({
      shape: input.shape,
      roof: input.roof,
      hasHopper: input.hasHopper,
      diameterM: diameter.value ?? 0,
      sidewallHeightM: height.value!,
      roofHeightM: roofH.blank ? 0 : roofH.value!,
      hopperHeightM: hopperH.blank ? 0 : hopperH.value!,
      lengthM: length.value ?? 0,
      widthM: width.value ?? 0,
      grainDensityKgM3: density.value!,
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
