import { calculateConcreteCylinder } from './calculation';
import type {
  ConcreteCylinderFieldErrors,
  ConcreteCylinderInput,
  ConcreteCylinderResult,
} from './types';

export interface ConcreteCylinderValidation {
  isValid: boolean;
  errors: ConcreteCylinderFieldErrors;
  result: ConcreteCylinderResult | null;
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

export function validateConcreteCylinderInput(
  input: ConcreteCylinderInput,
): ConcreteCylinderValidation {
  if (input.diameterCm.trim() === '' && input.heightCm.trim() === '') {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: ConcreteCylinderFieldErrors = {};
  const pos = (
    key: keyof ConcreteCylinderInput,
    raw: string,
    label: string,
  ): number | null => {
    const p = parseNum(raw);
    if (p.blank || p.invalid || p.value === null || !(p.value > 0)) {
      errors[key] = `Enter a positive ${label}.`;
      return null;
    }
    return p.value;
  };

  const diameterCm = pos('diameterCm', input.diameterCm, 'diameter');
  const heightCm = pos('heightCm', input.heightCm, 'height');
  const qtyParsed = parseNum(input.quantity);
  let quantity: number | null = null;
  if (
    qtyParsed.blank ||
    qtyParsed.invalid ||
    qtyParsed.value === null ||
    !(qtyParsed.value > 0) ||
    !Number.isInteger(qtyParsed.value)
  ) {
    errors.quantity = 'Enter a positive whole number of cylinders.';
  } else quantity = qtyParsed.value;

  let dens = 2400;
  let bag = 25;
  if (input.supplyMode === 'premix') {
    dens = pos('densityKgM3', input.densityKgM3, 'density') ?? 2400;
    bag = pos('bagSizeKg', input.bagSizeKg, 'bag size') ?? 25;
  }
  const wasteParsed = parseNum(input.wastePct);
  let wastePct = 5;
  if (!wasteParsed.blank) {
    if (
      wasteParsed.invalid ||
      wasteParsed.value === null ||
      wasteParsed.value < 0
    ) {
      errors.wastePct = 'Enter a non-negative waste percent.';
    } else wastePct = wasteParsed.value;
  }

  let pricePerBagPkr: number | undefined;
  const price = parseNum(input.pricePerBagPkr);
  if (!price.blank) {
    if (price.invalid || price.value === null || price.value < 0) {
      errors.pricePerBagPkr = 'Enter a non-negative price.';
    } else pricePerBagPkr = price.value;
  }

  if (
    Object.keys(errors).length > 0 ||
    diameterCm === null ||
    heightCm === null ||
    quantity === null
  ) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateConcreteCylinder({
      diameterCm,
      heightCm,
      quantity,
      supplyMode: input.supplyMode,
      densityKgM3: dens,
      bagSizeKg: bag,
      wastePct,
      mixId: input.mixId,
      pricePerBagPkr,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error
            ? e.message
            : 'Could not calculate cylinder concrete.',
      },
      result: null,
    };
  }
}
