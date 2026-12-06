import { calculateHoopHouse } from './calculation';
import type {
  HoopHouseFieldErrors,
  HoopHouseInput,
  HoopHouseResult,
} from './types';

export interface HoopHouseValidation {
  isValid: boolean;
  errors: HoopHouseFieldErrors;
  result: HoopHouseResult | null;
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

export function validateHoopHouseInput(
  input: HoopHouseInput,
): HoopHouseValidation {
  const H1 = parseNum(input.sidewallHeightM);
  const H2 = parseNum(input.gableHeightM);
  const W = parseNum(input.widthM);
  const L = parseNum(input.lengthM);
  const U = parseNum(input.heatLossCoefficient);
  const tin = parseNum(input.insideTempC);
  const tout = parseNum(input.outsideTempC);
  const eff = parseNum(input.heaterEfficiencyPercent);
  const price = parseNum(input.materialPricePerM2);

  if (H1.blank && W.blank && L.blank && tin.blank && tout.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: HoopHouseFieldErrors = {};
  if (H1.blank || H1.invalid || H1.value === null || !(H1.value > 0)) {
    errors.sidewallHeightM = 'Enter a positive sidewall height.';
  }
  const needsH2 =
    input.greenhouseType === 'gabled' ||
    input.greenhouseType === 'lean_to' ||
    input.greenhouseType === 'arched';
  if (needsH2) {
    if (H2.blank || H2.invalid || H2.value === null || H2.value < 0) {
      errors.gableHeightM = 'Enter a non-negative gable/arch height.';
    }
    if (
      (input.greenhouseType === 'gabled' ||
        input.greenhouseType === 'lean_to') &&
      H2.value !== null &&
      !(H2.value > 0)
    ) {
      errors.gableHeightM = 'Enter a positive roof rise.';
    }
  }
  if (W.blank || W.invalid || W.value === null || !(W.value > 0)) {
    errors.widthM = 'Enter a positive width.';
  }
  if (L.blank || L.invalid || L.value === null || !(L.value > 0)) {
    errors.lengthM = 'Enter a positive length.';
  }
  if (U.blank || U.invalid || U.value === null || !(U.value > 0)) {
    errors.heatLossCoefficient = 'Enter a positive heat-loss coefficient.';
  }
  if (tin.blank || tin.invalid || tin.value === null) {
    errors.insideTempC = 'Enter inside temperature.';
  }
  if (tout.blank || tout.invalid || tout.value === null) {
    errors.outsideTempC = 'Enter outside temperature.';
  }

  let heaterEfficiencyPercent: number | null = null;
  if (!eff.blank) {
    if (
      eff.invalid ||
      eff.value === null ||
      !(eff.value > 0) ||
      eff.value > 100
    ) {
      errors.heaterEfficiencyPercent = 'Enter efficiency between 0 and 100%.';
    } else heaterEfficiencyPercent = eff.value;
  }

  let materialPricePerM2: number | null = null;
  if (!price.blank) {
    if (price.invalid || price.value === null || price.value < 0) {
      errors.materialPricePerM2 = 'Enter a non-negative material price.';
    } else materialPricePerM2 = price.value;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateHoopHouse({
      greenhouseType: input.greenhouseType,
      sidewallHeightM: H1.value!,
      gableHeightM: H2.value ?? 0,
      widthM: W.value!,
      lengthM: L.value!,
      heatLossCoefficient: U.value!,
      insideTempC: tin.value!,
      outsideTempC: tout.value!,
      heaterEfficiencyPercent,
      materialPricePerM2,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate hoop house.',
      },
      result: null,
    };
  }
}
