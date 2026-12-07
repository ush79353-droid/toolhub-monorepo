import { calculateCement } from './calculation';
import {
  DEFAULT_BAG_KG,
  DEFAULT_CEMENT_DENSITY,
  DEFAULT_DRY_RATIO,
  DEFAULT_WASTE_PCT,
  DEFAULT_WC_RATIO,
  type CementFieldErrors,
  type CementInput,
  type CementResult,
} from './types';

export interface CementValidation {
  isValid: boolean;
  errors: CementFieldErrors;
  result: CementResult | null;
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

export function validateCementInput(input: CementInput): CementValidation {
  if (input.wetVolumeM3.trim() === '') {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: CementFieldErrors = {};
  const wetParsed = parseNum(input.wetVolumeM3);
  let wetVolumeM3: number | null = null;
  if (
    wetParsed.blank ||
    wetParsed.invalid ||
    wetParsed.value === null ||
    !(wetParsed.value > 0)
  ) {
    errors.wetVolumeM3 = 'Enter a positive wet volume.';
  } else {
    wetVolumeM3 = wetParsed.value;
  }

  let dryRatio = DEFAULT_DRY_RATIO;
  if (input.dryRatioMode === 'custom') {
    const d = parseNum(input.customDryRatio);
    if (d.blank || d.invalid || d.value === null || !(d.value > 0)) {
      errors.customDryRatio = 'Enter a positive dry/wet ratio.';
    } else {
      dryRatio = d.value;
    }
  }

  const wasteParsed = parseNum(input.wastePct);
  let wastePct = DEFAULT_WASTE_PCT;
  if (!wasteParsed.blank) {
    if (
      wasteParsed.invalid ||
      wasteParsed.value === null ||
      wasteParsed.value < 0
    ) {
      errors.wastePct = 'Enter a non-negative waste percent.';
    } else {
      wastePct = wasteParsed.value;
    }
  }

  const densParsed = parseNum(input.cementDensityKgM3);
  let cementDensityKgM3 = DEFAULT_CEMENT_DENSITY;
  if (!densParsed.blank) {
    if (
      densParsed.invalid ||
      densParsed.value === null ||
      !(densParsed.value > 0)
    ) {
      errors.cementDensityKgM3 = 'Enter a positive cement density.';
    } else {
      cementDensityKgM3 = densParsed.value;
    }
  }

  const bagParsed = parseNum(input.bagSizeKg);
  let bagSizeKg = DEFAULT_BAG_KG;
  if (!bagParsed.blank) {
    if (
      bagParsed.invalid ||
      bagParsed.value === null ||
      !(bagParsed.value > 0)
    ) {
      errors.bagSizeKg = 'Enter a positive bag size.';
    } else {
      bagSizeKg = bagParsed.value;
    }
  }

  const wcParsed = parseNum(input.waterCementRatio);
  let waterCementRatio = DEFAULT_WC_RATIO;
  if (!wcParsed.blank) {
    if (
      wcParsed.invalid ||
      wcParsed.value === null ||
      !(wcParsed.value > 0)
    ) {
      errors.waterCementRatio = 'Enter a positive water-cement ratio.';
    } else {
      waterCementRatio = wcParsed.value;
    }
  }

  const parseOptPrice = (
    key: 'pricePerBagPkr' | 'priceSandPkrM3' | 'priceGravelPkrM3',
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

  const pricePerBagPkr = parseOptPrice(
    'pricePerBagPkr',
    input.pricePerBagPkr,
  );
  const priceSandPkrM3 = parseOptPrice(
    'priceSandPkrM3',
    input.priceSandPkrM3,
  );
  const priceGravelPkrM3 = parseOptPrice(
    'priceGravelPkrM3',
    input.priceGravelPkrM3,
  );

  if (Object.keys(errors).length > 0 || wetVolumeM3 === null) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateCement({
      mixKind: input.mixKind,
      wetVolumeM3,
      dryRatio,
      wastePct,
      concreteMixId: input.concreteMixId,
      mortarMixId: input.mortarMixId,
      cementDensityKgM3,
      bagSizeKg,
      waterCementRatio,
      pricePerBagPkr,
      priceSandPkrM3,
      priceGravelPkrM3,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate cement.',
      },
      result: null,
    };
  }
}
