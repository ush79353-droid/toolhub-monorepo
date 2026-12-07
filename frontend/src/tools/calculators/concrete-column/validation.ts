import { calculateConcreteColumn } from './calculation';
import type {
  ConcreteColumnFieldErrors,
  ConcreteColumnInput,
  ConcreteColumnResult,
} from './types';

export interface ConcreteColumnValidation {
  isValid: boolean;
  errors: ConcreteColumnFieldErrors;
  result: ConcreteColumnResult | null;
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

export function validateConcreteColumnInput(
  input: ConcreteColumnInput,
): ConcreteColumnValidation {
  const dimBlank =
    input.shape === 'round'
      ? input.diameterCm.trim() === ''
      : input.shape === 'rectangular'
        ? input.rectWidthCm.trim() === '' && input.rectDepthCm.trim() === ''
        : input.squareSideCm.trim() === '';
  if (dimBlank && input.heightM.trim() === '') {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: ConcreteColumnFieldErrors = {};
  const pos = (
    key: keyof ConcreteColumnInput,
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

  const heightM = pos('heightM', input.heightM, 'height');
  const qtyParsed = parseNum(input.quantity);
  let quantity: number | null = null;
  if (
    qtyParsed.blank ||
    qtyParsed.invalid ||
    qtyParsed.value === null ||
    !(qtyParsed.value > 0) ||
    !Number.isInteger(qtyParsed.value)
  ) {
    errors.quantity = 'Enter a positive whole number of columns.';
  } else quantity = qtyParsed.value;

  let diameterM: number | undefined;
  let rectWidthM: number | undefined;
  let rectDepthM: number | undefined;
  let squareSideM: number | undefined;
  if (input.shape === 'round') {
    const d = pos('diameterCm', input.diameterCm, 'diameter');
    if (d !== null) diameterM = d / 100;
  } else if (input.shape === 'rectangular') {
    const w = pos('rectWidthCm', input.rectWidthCm, 'width');
    const d = pos('rectDepthCm', input.rectDepthCm, 'depth');
    if (w !== null) rectWidthM = w / 100;
    if (d !== null) rectDepthM = d / 100;
  } else {
    const s = pos('squareSideCm', input.squareSideCm, 'side');
    if (s !== null) squareSideM = s / 100;
  }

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

  if (Object.keys(errors).length > 0 || heightM === null || quantity === null) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateConcreteColumn({
      shape: input.shape,
      diameterM,
      rectWidthM,
      rectDepthM,
      squareSideM,
      heightM,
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
          e instanceof Error ? e.message : 'Could not calculate column concrete.',
      },
      result: null,
    };
  }
}
