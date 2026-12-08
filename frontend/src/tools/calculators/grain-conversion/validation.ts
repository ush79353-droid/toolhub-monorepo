import { calculateGrainConversion } from './calculation';
import { commodityById } from './commodities';
import type {
  GrainConversionFieldErrors,
  GrainConversionInput,
  GrainConversionResult,
} from './types';

export interface GrainConversionValidation {
  isValid: boolean;
  errors: GrainConversionFieldErrors;
  result: GrainConversionResult | null;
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

export function validateGrainConversionInput(
  input: GrainConversionInput,
): GrainConversionValidation {
  const amount = parseNum(input.amount);
  const price = parseNum(input.pricePerBushel);
  const amount2 = parseNum(input.amount2);
  const price2 = parseNum(input.pricePerBushel2);

  if (amount.blank && !input.showSecond) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: GrainConversionFieldErrors = {};
  if (!commodityById(input.commodityId)) {
    errors.commodityId = 'Select a commodity.';
  }
  if (amount.blank || amount.invalid || amount.value === null || !(amount.value > 0)) {
    errors.amount = 'Enter a positive amount.';
  }
  if (input.showPrice) {
    if (price.blank || price.invalid || price.value === null || price.value < 0) {
      errors.pricePerBushel = 'Enter a non-negative price per bushel.';
    }
  }
  if (input.showSecond) {
    if (!commodityById(input.commodityId2)) {
      errors.commodityId2 = 'Select a second commodity.';
    }
    if (
      amount2.blank ||
      amount2.invalid ||
      amount2.value === null ||
      !(amount2.value > 0)
    ) {
      errors.amount2 = 'Enter a positive second amount.';
    }
    if (input.showPrice2) {
      if (
        price2.blank ||
        price2.invalid ||
        price2.value === null ||
        price2.value < 0
      ) {
        errors.pricePerBushel2 = 'Enter a non-negative price per bushel.';
      }
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateGrainConversion({
      commodityId: input.commodityId,
      amount: amount.value!,
      amountUnit: input.amountUnit,
      pricePerBushel: input.showPrice ? price.value! : null,
      second: input.showSecond
        ? {
            commodityId: input.commodityId2,
            amount: amount2.value!,
            amountUnit: input.amountUnit2,
            pricePerBushel: input.showPrice2 ? price2.value! : null,
          }
        : null,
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
