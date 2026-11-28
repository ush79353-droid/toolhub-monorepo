import { calculateEui } from './calculation';
import type { EuiFieldErrors, EuiInput, EuiResult } from './types';

function parseNum(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : NaN;
}

export function validateEUIInputs(input: EuiInput): EuiFieldErrors {
  const errors: EuiFieldErrors = {};
  const mode = input.mode;

  if (mode === 'eui' || mode === 'area') {
    const n = parseNum(input.annualEnergy);
    if (n === null) errors.annualEnergy = 'Annual energy is required.';
    else if (Number.isNaN(n) || n < 0)
      errors.annualEnergy = 'Annual energy cannot be negative.';
    else if (n > 1e18) errors.annualEnergy = 'Annual energy is too large.';
  }

  if (mode === 'eui' || mode === 'energy') {
    const n = parseNum(input.floorArea);
    if (n === null) errors.floorArea = 'Floor area is required.';
    else if (Number.isNaN(n) || n < 0)
      errors.floorArea = 'Floor area cannot be negative.';
    else if (n === 0) errors.floorArea = 'Floor area must be greater than zero.';
    else if (n > 1e15) errors.floorArea = 'Floor area is too large.';
  }

  if (mode === 'energy' || mode === 'area') {
    const n = parseNum(input.eui);
    if (n === null) errors.eui = 'EUI is required.';
    else if (Number.isNaN(n) || n < 0) errors.eui = 'EUI cannot be negative.';
    else if (mode === 'area' && n === 0)
      errors.eui = 'EUI must be greater than zero to calculate area.';
    else if (n > 1e12) errors.eui = 'EUI is too large.';
  }

  if (input.showComparison) {
    for (const [key, label] of [
      ['energyA', 'Building A energy'],
      ['areaA', 'Building A area'],
      ['energyB', 'Building B energy'],
      ['areaB', 'Building B area'],
    ] as const) {
      const n = parseNum(input[key]);
      if (n === null) errors[key] = `${label} is required.`;
      else if (Number.isNaN(n) || n < 0)
        errors[key] = `${label} cannot be negative.`;
      else if ((key === 'areaA' || key === 'areaB') && n === 0)
        errors[key] = `${label} must be greater than zero.`;
    }
  }

  if (input.showSavings) {
    const cur = parseNum(input.currentEui);
    const tgt = parseNum(input.targetEui);
    const area = parseNum(input.savingsArea);
    if (cur === null || Number.isNaN(cur) || cur < 0)
      errors.currentEui = 'Current EUI must be a non-negative number.';
    if (tgt === null || Number.isNaN(tgt) || tgt < 0)
      errors.targetEui = 'Target EUI must be a non-negative number.';
    if (area === null || Number.isNaN(area) || area <= 0)
      errors.savingsArea = 'Savings floor area must be greater than zero.';
  }

  return errors;
}

export function hasEuiErrors(errors: EuiFieldErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function evaluateEui(input: EuiInput): {
  errors: EuiFieldErrors;
  result: EuiResult | null;
} {
  const errors = validateEUIInputs(input);
  if (hasEuiErrors(errors)) {
    return { errors, result: null };
  }
  const result = calculateEui(input);
  if (!result) {
    return {
      errors: { form: 'Unable to calculate with the current inputs.' },
      result: null,
    };
  }
  return { errors: {}, result };
}
