import {
  calculateCordWoodResults,
  convertLengthToFeet,
} from './calculation';
import {
  ILLUSTRATIVE_WEIGHT_LB_PER_CORD,
  type CordOfWoodFieldErrors,
  type CordOfWoodInput,
  type CordOfWoodResult,
} from './types';

export interface CordOfWoodValidation {
  isValid: boolean;
  errors: CordOfWoodFieldErrors;
  result: CordOfWoodResult | null;
}

function parseNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  if (/infinity|nan/i.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

const MAX_FT = 500;

export function validateWoodStackInputs(
  input: CordOfWoodInput,
): CordOfWoodValidation {
  const errors: CordOfWoodFieldErrors = {};
  const stackErrors: NonNullable<CordOfWoodFieldErrors['stacks']> = {};

  if (input.stacks.length === 0) {
    errors.form = 'Add at least one wood stack.';
    return { isValid: false, errors, result: null };
  }

  const numericStacks: {
    id: string;
    lengthFt: number;
    heightFt: number;
    widthFt: number;
  }[] = [];

  for (const stack of input.stacks) {
    const se: { length?: string; height?: string; width?: string } = {};
    const L = parseNumber(stack.length);
    const H = parseNumber(stack.height);
    const W = parseNumber(stack.width);

    if (L.blank) se.length = 'Enter length.';
    else if (L.invalid || L.value === null) se.length = 'Enter a valid length.';
    else if (!(L.value > 0)) se.length = 'Length must be positive.';
    else if (convertLengthToFeet(L.value, stack.unit) > MAX_FT)
      se.length = 'Length is unrealistically large.';

    if (H.blank) se.height = 'Enter height.';
    else if (H.invalid || H.value === null) se.height = 'Enter a valid height.';
    else if (!(H.value > 0)) se.height = 'Height must be positive.';
    else if (convertLengthToFeet(H.value, stack.unit) > MAX_FT)
      se.height = 'Height is unrealistically large.';

    if (W.blank) se.width = 'Enter width/depth.';
    else if (W.invalid || W.value === null) se.width = 'Enter a valid width.';
    else if (!(W.value > 0)) se.width = 'Width must be positive.';
    else if (convertLengthToFeet(W.value, stack.unit) > MAX_FT)
      se.width = 'Width is unrealistically large.';

    if (Object.keys(se).length > 0) {
      stackErrors[stack.id] = se;
    } else {
      numericStacks.push({
        id: stack.id,
        lengthFt: convertLengthToFeet(L.value!, stack.unit),
        heightFt: convertLengthToFeet(H.value!, stack.unit),
        widthFt: convertLengthToFeet(W.value!, stack.unit),
      });
    }
  }

  if (Object.keys(stackErrors).length > 0) {
    errors.stacks = stackErrors;
  }

  let referenceLogLengthIn = 16;
  if (input.logLengthPreset === 'custom') {
    const c = parseNumber(input.customLogLengthIn);
    if (c.blank) errors.customLogLengthIn = 'Enter custom log length (in).';
    else if (c.invalid || c.value === null)
      errors.customLogLengthIn = 'Enter a valid log length.';
    else if (!(c.value > 0))
      errors.customLogLengthIn = 'Log length must be positive.';
    else if (c.value > 48)
      errors.customLogLengthIn = 'Log length seems excessively long.';
    else referenceLogLengthIn = c.value;
  } else {
    const preset = Number(input.logLengthPreset);
    if (!Number.isFinite(preset) || !(preset > 0)) {
      errors.customLogLengthIn = 'Select a valid reference log length.';
    } else {
      referenceLogLengthIn = preset;
    }
  }

  let cost: {
    price: number;
    pricingUnit: CordOfWoodInput['pricingUnit'];
    delivery: number;
    stackingFee: number;
    otherFees: number;
    taxRatePercent: number;
    currency: CordOfWoodInput['currency'];
  } | null = null;

  if (input.showCost) {
    const price = parseNumber(input.price);
    if (price.blank) errors.price = 'Enter a price.';
    else if (price.invalid || price.value === null)
      errors.price = 'Enter a valid price.';
    else if (price.value < 0) errors.price = 'Price cannot be negative.';

    const delivery = parseOptionalNonNeg(input.delivery, 'delivery', errors);
    const stackingFee = parseOptionalNonNeg(
      input.stackingFee,
      'stackingFee',
      errors,
    );
    const otherFees = parseOptionalNonNeg(input.otherFees, 'otherFees', errors);
    const tax = parseOptionalNonNeg(input.taxRate, 'taxRate', errors);
    if (tax != null && tax > 100) {
      errors.taxRate = 'Tax rate cannot exceed 100%.';
    }

    if (
      !errors.price &&
      !errors.delivery &&
      !errors.stackingFee &&
      !errors.otherFees &&
      !errors.taxRate &&
      price.value != null
    ) {
      cost = {
        price: price.value,
        pricingUnit: input.pricingUnit,
        delivery: delivery ?? 0,
        stackingFee: stackingFee ?? 0,
        otherFees: otherFees ?? 0,
        taxRatePercent: tax ?? 0,
        currency: input.currency,
      };
    }
  }

  let weightPerCordLb: number | null = null;
  if (input.showAdvanced) {
    const w = parseNumber(input.weightPerCordLb);
    if (!w.blank) {
      if (w.invalid || w.value === null || !(w.value > 0))
        errors.weightPerCordLb = 'Enter a valid weight per cord (lb).';
      else weightPerCordLb = w.value;
    } else if (input.moisture !== 'custom') {
      weightPerCordLb = ILLUSTRATIVE_WEIGHT_LB_PER_CORD[input.moisture];
    }
  }

  let energy: {
    energyPerCord: number;
    energyUnit: CordOfWoodInput['energyUnit'];
    efficiencyPercent: number | null;
  } | null = null;

  if (input.showEnergy) {
    const e = parseNumber(input.energyPerCord);
    if (e.blank) errors.energyPerCord = 'Enter energy per cord.';
    else if (e.invalid || e.value === null || !(e.value > 0))
      errors.energyPerCord = 'Enter a valid energy per cord.';
    const eff = parseNumber(input.stoveEfficiency);
    let efficiencyPercent: number | null = null;
    if (!eff.blank) {
      if (eff.invalid || eff.value === null || eff.value < 0 || eff.value > 100)
        errors.stoveEfficiency = 'Efficiency must be 0–100%.';
      else efficiencyPercent = eff.value;
    }
    if (!errors.energyPerCord && !errors.stoveEfficiency && e.value != null) {
      energy = {
        energyPerCord: e.value,
        energyUnit: input.energyUnit,
        efficiencyPercent,
      };
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const result = calculateCordWoodResults({
    stacks: numericStacks,
    referenceLogLengthIn,
    cost,
    weightPerCordLb,
    woodType: input.woodType,
    energy,
  });

  if (!result) {
    errors.form = 'Unable to calculate cord volume from these inputs.';
    return { isValid: false, errors, result: null };
  }

  return { isValid: true, errors: {}, result };
}

function parseOptionalNonNeg(
  raw: string,
  key: 'delivery' | 'stackingFee' | 'otherFees' | 'taxRate',
  errors: CordOfWoodFieldErrors,
): number | null {
  const p = parseNumber(raw);
  if (p.blank) return 0;
  if (p.invalid || p.value === null) {
    errors[key] = 'Enter a valid non-negative number.';
    return null;
  }
  if (p.value < 0) {
    errors[key] = 'Cannot be negative.';
    return null;
  }
  return p.value;
}
