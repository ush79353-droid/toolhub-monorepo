import { calculateLumberWeight } from './calculation';
import {
  LUMBER_WOOD_SPECIES,
  type LumberWeightFieldErrors,
  type LumberWeightInput,
  type LumberWeightResult,
} from './types';

export interface LumberWeightValidation {
  isValid: boolean;
  errors: LumberWeightFieldErrors;
  result: LumberWeightResult | null;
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

export function validateLumberWeightInput(
  input: LumberWeightInput,
): LumberWeightValidation {
  const L = parseNum(input.lengthM);
  const W = parseNum(input.widthM);
  const T = parseNum(input.thicknessM);
  const Q = parseNum(input.quantity);
  const dens = parseNum(input.densityKgM3);

  if (L.blank && W.blank && T.blank && Q.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: LumberWeightFieldErrors = {};
  const pos = (
    key: keyof LumberWeightInput,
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
  const thicknessM = pos('thicknessM', T, 'thickness');
  const quantity = pos('quantity', Q, 'quantity');

  const species = LUMBER_WOOD_SPECIES.find((s) => s.id === input.speciesId);
  let densityKgM3: number | null = null;
  if (input.speciesId === 'custom' || !species || species.densityKgM3 === null) {
    densityKgM3 = pos('densityKgM3', dens, 'density');
  } else {
    densityKgM3 = species.densityKgM3;
  }

  if (
    Object.keys(errors).length > 0 ||
    lengthM === null ||
    widthM === null ||
    thicknessM === null ||
    quantity === null ||
    densityKgM3 === null
  ) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateLumberWeight({
      densityKgM3,
      lengthM,
      widthM,
      thicknessM,
      quantity,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error
            ? e.message
            : 'Could not calculate lumber weight.',
      },
      result: null,
    };
  }
}
