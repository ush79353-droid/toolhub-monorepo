import { calculateStoneWeight } from './calculation';
import { STONE_MATERIALS, type StoneWeightFieldErrors, type StoneWeightInput, type StoneWeightResult } from './types';

export interface StoneWeightValidation {
  isValid: boolean;
  errors: StoneWeightFieldErrors;
  result: StoneWeightResult | null;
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

function requirePos(
  errors: StoneWeightFieldErrors,
  key: keyof StoneWeightInput,
  raw: string,
  label: string,
): number | null {
  const parsed = parseNum(raw);
  if (
    parsed.blank ||
    parsed.invalid ||
    parsed.value === null ||
    !(parsed.value > 0)
  ) {
    errors[key] = `Enter a positive ${label}.`;
    return null;
  }
  return parsed.value;
}

export function validateStoneWeightInput(
  input: StoneWeightInput,
): StoneWeightValidation {
  const dimsBlank =
    (input.shape === 'circular' && input.radiusCm.trim() === '') ||
    (input.shape === 'rectangular' &&
      input.lengthCm.trim() === '' &&
      input.widthCm.trim() === '');
  if (
    dimsBlank &&
    input.thicknessCm.trim() === '' &&
    input.material === '' &&
    input.densityKgM3.trim() === ''
  ) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: StoneWeightFieldErrors = {};
  let radiusM: number | undefined;
  let lengthM: number | undefined;
  let widthM: number | undefined;

  if (input.shape === 'circular') {
    const rCm = requirePos(errors, 'radiusCm', input.radiusCm, 'radius');
    radiusM = rCm == null ? undefined : rCm / 100;
  } else {
    const lCm = requirePos(errors, 'lengthCm', input.lengthCm, 'length');
    const wCm = requirePos(errors, 'widthCm', input.widthCm, 'width');
    lengthM = lCm == null ? undefined : lCm / 100;
    widthM = wCm == null ? undefined : wCm / 100;
  }

  const tCm = requirePos(errors, 'thicknessCm', input.thicknessCm, 'thickness');
  const thicknessM = tCm == null ? 0 : tCm / 100;

  const qtyParsed = parseNum(input.quantity);
  let quantity: number | null = null;
  if (
    qtyParsed.blank ||
    qtyParsed.invalid ||
    qtyParsed.value === null ||
    !(qtyParsed.value > 0) ||
    !Number.isInteger(qtyParsed.value)
  ) {
    errors.quantity = 'Enter a positive whole quantity.';
  } else {
    quantity = qtyParsed.value;
  }

  let densityKgM3: number | null = null;
  if (input.material === '') {
    errors.material = 'Select a stone material or enter a custom density.';
  } else if (input.material === 'custom') {
    densityKgM3 = requirePos(
      errors,
      'densityKgM3',
      input.densityKgM3,
      'density',
    );
  } else {
    const preset = STONE_MATERIALS.find((m) => m.id === input.material);
    if (!preset) {
      errors.material = 'Select a valid stone material.';
    } else {
      const override = parseNum(input.densityKgM3);
      if (!override.blank) {
        densityKgM3 = requirePos(
          errors,
          'densityKgM3',
          input.densityKgM3,
          'density',
        );
      } else {
        densityKgM3 = preset.densityKgM3;
      }
    }
  }

  let pricePerTonne: number | null = null;
  const priceParsed = parseNum(input.pricePerTonne);
  if (!priceParsed.blank) {
    if (
      priceParsed.invalid ||
      priceParsed.value === null ||
      priceParsed.value < 0
    ) {
      errors.pricePerTonne = 'Enter a non-negative price per tonne.';
    } else {
      pricePerTonne = priceParsed.value;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateStoneWeight({
      shape: input.shape,
      radiusM,
      lengthM,
      widthM,
      thicknessM,
      quantity: quantity!,
      densityKgM3: densityKgM3!,
      pricePerTonne,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate stone weight.',
      },
      result: null,
    };
  }
}
