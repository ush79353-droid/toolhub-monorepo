import { calculateConcreteTube } from './calculation';
import type {
  ConcreteTubeFieldErrors,
  ConcreteTubeInput,
  ConcreteTubeResult,
} from './types';

export interface ConcreteTubeValidation {
  isValid: boolean;
  errors: ConcreteTubeFieldErrors;
  result: ConcreteTubeResult | null;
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

export function validateConcreteTubeInput(
  input: ConcreteTubeInput,
): ConcreteTubeValidation {
  if (
    input.outerDiameterM.trim() === '' &&
    input.heightM.trim() === ''
  ) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: ConcreteTubeFieldErrors = {};
  const pos = (
    key: keyof ConcreteTubeInput,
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

  const outerDiameterM = pos(
    'outerDiameterM',
    input.outerDiameterM,
    'outer diameter',
  );
  const heightM = pos('heightM', input.heightM, 'height');
  const innerParsed = parseNum(input.innerDiameterM);
  let innerDiameterM: number | null = null;
  if (
    innerParsed.blank ||
    innerParsed.invalid ||
    innerParsed.value === null ||
    innerParsed.value < 0
  ) {
    errors.innerDiameterM = 'Enter a non-negative inner diameter.';
  } else innerDiameterM = innerParsed.value;

  const qtyParsed = parseNum(input.quantity);
  let quantity: number | null = null;
  if (
    qtyParsed.blank ||
    qtyParsed.invalid ||
    qtyParsed.value === null ||
    !(qtyParsed.value > 0) ||
    !Number.isInteger(qtyParsed.value)
  ) {
    errors.quantity = 'Enter a positive whole number of tubes.';
  } else quantity = qtyParsed.value;

  const dens = pos('densityKgM3', input.densityKgM3, 'density');
  const bag = pos('bagSizeKg', input.bagSizeKg, 'bag size');
  const wasteParsed = parseNum(input.wastePct);
  let wastePct = 0;
  if (!wasteParsed.blank) {
    if (
      wasteParsed.invalid ||
      wasteParsed.value === null ||
      wasteParsed.value < 0
    ) {
      errors.wastePct = 'Enter a non-negative waste percent.';
    } else wastePct = wasteParsed.value;
  }

  const optPrice = (
    key: keyof ConcreteTubeInput,
    raw: string,
  ): number | undefined => {
    const p = parseNum(raw);
    if (p.blank) return undefined;
    if (p.invalid || p.value === null || p.value < 0) {
      errors[key] = 'Enter a non-negative price.';
      return undefined;
    }
    return p.value;
  };

  const pricePerBagPkr = optPrice('pricePerBagPkr', input.pricePerBagPkr);
  const pricePerM3Pkr = optPrice('pricePerM3Pkr', input.pricePerM3Pkr);
  const pricePerTubePkr = optPrice('pricePerTubePkr', input.pricePerTubePkr);

  if (
    outerDiameterM !== null &&
    innerDiameterM !== null &&
    !(innerDiameterM < outerDiameterM)
  ) {
    errors.innerDiameterM = 'Inner diameter must be smaller than outer.';
  }

  if (
    Object.keys(errors).length > 0 ||
    outerDiameterM === null ||
    innerDiameterM === null ||
    heightM === null ||
    quantity === null ||
    dens === null ||
    bag === null
  ) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateConcreteTube({
      outerDiameterM,
      innerDiameterM,
      heightM,
      quantity,
      densityKgM3: dens,
      bagSizeKg: bag,
      wastePct,
      pricePerBagPkr,
      pricePerM3Pkr,
      pricePerTubePkr,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate tube concrete.',
      },
      result: null,
    };
  }
}
