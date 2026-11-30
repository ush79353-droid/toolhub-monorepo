import { calculateDryerComparison } from './calculation';
import type {
  DryerComparisonResult,
  DryerCostInput,
  DryerFieldErrors,
} from './types';

function parseNum(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : NaN;
}

export function validateDryerInputs(
  input: DryerCostInput,
): DryerFieldErrors {
  const errors: DryerFieldErrors = {};

  const dur = parseNum(input.cycleDuration);
  if (dur === null) errors.cycleDuration = 'Cycle duration is required.';
  else if (Number.isNaN(dur) || dur < 0)
    errors.cycleDuration = 'Cycle duration cannot be negative.';
  else if (dur > 1e6) errors.cycleDuration = 'Cycle duration is too large.';

  const loads = parseNum(input.loadsPerWeek);
  if (loads === null) errors.loadsPerWeek = 'Loads per week are required.';
  else if (Number.isNaN(loads) || loads < 0)
    errors.loadsPerWeek = 'Loads per week cannot be negative.';
  else if (loads > 1e5) errors.loadsPerWeek = 'Loads per week is too large.';

  const price = parseNum(input.electricityPrice);
  if (price === null) errors.electricityPrice = 'Electricity price is required.';
  else if (Number.isNaN(price) || price < 0)
    errors.electricityPrice = 'Electricity price cannot be negative.';

  const gasPrice = parseNum(input.gasPrice);
  if (gasPrice === null) errors.gasPrice = 'Gas price is required.';
  else if (Number.isNaN(gasPrice) || gasPrice < 0)
    errors.gasPrice = 'Gas price cannot be negative.';

  if (input.electricMode === 'from-power') {
    const p = parseNum(input.electricPower);
    if (p === null) errors.electricPower = 'Electric dryer power is required.';
    else if (Number.isNaN(p) || p < 0)
      errors.electricPower = 'Power cannot be negative.';
    if (
      dur != null &&
      !Number.isNaN(dur) &&
      dur === 0 &&
      loads != null &&
      loads > 0 &&
      p != null &&
      p > 0
    ) {
      errors.cycleDuration =
        'Cycle duration must be greater than zero when deriving consumption from power.';
    }
  } else {
    const k = parseNum(input.electricKWhPerLoad);
    if (k === null)
      errors.electricKWhPerLoad = 'Electricity per load is required.';
    else if (Number.isNaN(k) || k < 0)
      errors.electricKWhPerLoad = 'Consumption cannot be negative.';
  }

  if (input.gasElecMode === 'from-power') {
    const p = parseNum(input.gasElectricalPower);
    if (p === null)
      errors.gasElectricalPower = 'Gas dryer electrical power is required.';
    else if (Number.isNaN(p) || p < 0)
      errors.gasElectricalPower = 'Power cannot be negative.';
  } else {
    const k = parseNum(input.gasElecKWhPerLoad);
    if (k === null)
      errors.gasElecKWhPerLoad = 'Gas dryer electricity per load is required.';
    else if (Number.isNaN(k) || k < 0)
      errors.gasElecKWhPerLoad = 'Consumption cannot be negative.';
  }

  if (input.gasThermalMode === 'from-power') {
    const p = parseNum(input.gasThermalPower);
    if (p === null)
      errors.gasThermalPower = 'Gas thermal input rating is required.';
    else if (Number.isNaN(p) || p < 0)
      errors.gasThermalPower = 'Thermal input cannot be negative.';
  } else {
    const k = parseNum(input.gasEnergyPerLoad);
    if (k === null)
      errors.gasEnergyPerLoad = 'Gas energy per load is required.';
    else if (Number.isNaN(k) || k < 0)
      errors.gasEnergyPerLoad = 'Gas energy cannot be negative.';
  }

  if (input.showPurchase) {
    for (const [key, label] of [
      ['electricPurchase', 'Electric purchase price'],
      ['gasPurchase', 'Gas purchase price'],
    ] as const) {
      const n = parseNum(input[key]);
      if (n === null) errors[key] = `${label} is required.`;
      else if (Number.isNaN(n) || n < 0)
        errors[key] = `${label} cannot be negative.`;
    }
    if (input.gasInstallExtra.trim()) {
      const n = parseNum(input.gasInstallExtra);
      if (n === null || Number.isNaN(n) || n < 0)
        errors.gasInstallExtra = 'Install cost cannot be negative.';
    }
  }

  return errors;
}

export function hasDryerErrors(errors: DryerFieldErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function evaluateDryer(input: DryerCostInput): {
  errors: DryerFieldErrors;
  result: DryerComparisonResult | null;
} {
  const errors = validateDryerInputs(input);
  if (hasDryerErrors(errors)) {
    return { errors, result: null };
  }
  const result = calculateDryerComparison(input);
  if (!result) {
    return {
      errors: { form: 'Unable to calculate with the current inputs.' },
      result: null,
    };
  }
  return { errors: {}, result };
}
