import {
  calculateFurnaceSize,
  zoneFromOutdoorTempC,
} from './calculation';
import type {
  ClimateZone,
  FurnaceSizeFieldErrors,
  FurnaceSizeInput,
  FurnaceSizeResult,
} from './types';

export interface FurnaceSizeValidation {
  isValid: boolean;
  errors: FurnaceSizeFieldErrors;
  result: FurnaceSizeResult | null;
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

export function validateFurnaceSizeInput(
  input: FurnaceSizeInput,
): FurnaceSizeValidation {
  const area = parseNum(input.floorAreaM2);
  const temp = parseNum(input.outdoorTempC);
  const eff = parseNum(input.efficiencyPercent);

  if (area.blank && temp.blank && eff.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: FurnaceSizeFieldErrors = {};
  if (area.blank || area.invalid || area.value === null || !(area.value > 0)) {
    errors.floorAreaM2 = 'Enter a positive floor area.';
  }

  let climateZone: ClimateZone = input.climateZone;
  if (input.indicator === 'outdoor_temp') {
    if (temp.blank || temp.invalid || temp.value === null) {
      errors.outdoorTempC = 'Enter the average outdoor temperature.';
    } else {
      climateZone = zoneFromOutdoorTempC(temp.value);
    }
  }

  let efficiencyPercent = 100;
  if (!eff.blank) {
    if (
      eff.invalid ||
      eff.value === null ||
      !(eff.value > 0) ||
      eff.value > 100
    ) {
      errors.efficiencyPercent = 'Enter efficiency between 0 and 100%.';
    } else {
      efficiencyPercent = eff.value;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateFurnaceSize({
      climateZone,
      floorAreaM2: area.value!,
      insulation: input.insulation,
      sunlight: input.sunlight,
      efficiencyPercent,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error
            ? e.message
            : 'Could not calculate furnace size.',
      },
      result: null,
    };
  }
}
