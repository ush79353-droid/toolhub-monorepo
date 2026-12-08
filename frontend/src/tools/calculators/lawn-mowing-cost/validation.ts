import { calculateLawnMowingCost } from './calculation';
import type {
  LawnMowingCostFieldErrors,
  LawnMowingCostInput,
  LawnMowingCostResult,
} from './types';

export interface LawnMowingCostValidation {
  isValid: boolean;
  errors: LawnMowingCostFieldErrors;
  result: LawnMowingCostResult | null;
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

export function validateLawnMowingCostInput(
  input: LawnMowingCostInput,
): LawnMowingCostValidation {
  const errors: LawnMowingCostFieldErrors = {};

  if (input.mode === 'cost') {
    if (input.chargeType === 'perArea') {
      const price = parseNum(input.pricePerArea);
      const area = parseNum(input.areaValue);
      if (price.blank && area.blank) {
        return { isValid: false, errors: {}, result: null };
      }
      if (price.blank || price.invalid || price.value === null || price.value < 0) {
        errors.pricePerArea = 'Enter a non-negative mowing price.';
      }
      if (area.blank || area.invalid || area.value === null || !(area.value > 0)) {
        errors.areaValue = 'Enter a positive area.';
      }
      if (Object.keys(errors).length) return { isValid: false, errors, result: null };
      try {
        const result = calculateLawnMowingCost({
          mode: 'cost',
          chargeType: 'perArea',
          pricePerArea: price.value!,
          areaValue: area.value!,
          areaUnit: input.areaUnit,
          priceUnit: input.priceUnit,
          pricePerHour: 0,
          hours: 0,
          mowAreaValue: 0,
          mowAreaUnit: 'm2',
          mowSpeedMps: 0,
          mowWidthM: 0,
          errorMarginPercent: 80,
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

    const priceH = parseNum(input.pricePerHour);
    const hours = parseNum(input.hours);
    if (priceH.blank && hours.blank) {
      return { isValid: false, errors: {}, result: null };
    }
    if (priceH.blank || priceH.invalid || priceH.value === null || priceH.value < 0) {
      errors.pricePerHour = 'Enter a non-negative hourly price.';
    }
    if (hours.blank || hours.invalid || hours.value === null || !(hours.value > 0)) {
      errors.hours = 'Enter positive hours.';
    }
    if (Object.keys(errors).length) return { isValid: false, errors, result: null };
    try {
      const result = calculateLawnMowingCost({
        mode: 'cost',
        chargeType: 'perHour',
        pricePerArea: 0,
        areaValue: 0,
        areaUnit: 'm2',
        priceUnit: 'm2',
        pricePerHour: priceH.value!,
        hours: hours.value!,
        mowAreaValue: 0,
        mowAreaUnit: 'm2',
        mowSpeedMps: 0,
        mowWidthM: 0,
        errorMarginPercent: 80,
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

  const area = parseNum(input.mowAreaValue);
  const speed = parseNum(input.mowSpeedMps);
  const width = parseNum(input.mowWidthM);
  const margin = parseNum(input.errorMarginPercent);
  if (area.blank && speed.blank && width.blank) {
    return { isValid: false, errors: {}, result: null };
  }
  if (area.blank || area.invalid || area.value === null || !(area.value > 0)) {
    errors.mowAreaValue = 'Enter a positive mow area.';
  }
  if (speed.blank || speed.invalid || speed.value === null || !(speed.value > 0)) {
    errors.mowSpeedMps = 'Enter a positive mower speed (m/s).';
  }
  if (width.blank || width.invalid || width.value === null || !(width.value > 0)) {
    errors.mowWidthM = 'Enter a positive cutting width (m).';
  }
  if (
    margin.blank ||
    margin.invalid ||
    margin.value === null ||
    !(margin.value > 0) ||
    margin.value > 100
  ) {
    errors.errorMarginPercent = 'Enter error margin between 0 and 100%.';
  }
  if (Object.keys(errors).length) return { isValid: false, errors, result: null };

  try {
    const result = calculateLawnMowingCost({
      mode: 'efficiency',
      chargeType: 'perArea',
      pricePerArea: 0,
      areaValue: 0,
      areaUnit: 'm2',
      priceUnit: 'm2',
      pricePerHour: 0,
      hours: 0,
      mowAreaValue: area.value!,
      mowAreaUnit: input.mowAreaUnit,
      mowSpeedMps: speed.value!,
      mowWidthM: width.value!,
      errorMarginPercent: margin.value!,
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
