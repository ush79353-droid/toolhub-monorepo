/**
 * Appliance Depreciation Calculator — validation.
 */

import { ageToYears, calculateApplianceDepreciation } from './calculation';
import type {
  ApplianceDepreciationFieldErrors,
  ApplianceDepreciationInput,
  ApplianceDepreciationResult,
} from './types';

const MAX_COST = 1e9;
const MAX_AGE_YEARS = 100;

function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function validateApplianceDepreciationInputs(
  input: ApplianceDepreciationInput,
): {
  errors: ApplianceDepreciationFieldErrors;
  result: ApplianceDepreciationResult | null;
} {
  const errors: ApplianceDepreciationFieldErrors = {};

  const cost = parseNumber(input.replacementCost);
  if (input.replacementCost.trim() === '') {
    errors.replacementCost = 'Enter replacement cost when new.';
  } else if (cost == null) {
    errors.replacementCost = 'Enter a valid replacement cost.';
  } else if (cost < 0) {
    errors.replacementCost = 'Replacement cost cannot be negative.';
  } else if (cost === 0) {
    errors.replacementCost = 'Replacement cost must be greater than zero.';
  } else if (cost > MAX_COST) {
    errors.replacementCost = 'Replacement cost is unrealistically large.';
  }

  const ageRaw = parseNumber(input.age);
  if (input.age.trim() === '') {
    errors.age = 'Enter appliance age.';
  } else if (ageRaw == null) {
    errors.age = 'Enter a valid age.';
  } else if (ageRaw < 0) {
    errors.age = 'Age cannot be negative.';
  }

  let ageYears = 0;
  if (ageRaw != null && ageRaw >= 0) {
    ageYears = ageToYears(ageRaw, input.ageUnit);
    if (ageYears > MAX_AGE_YEARS) {
      errors.age = 'Age is outside a useful guidance range.';
    }
  }

  const ratePct = parseNumber(input.annualRatePercent);
  if (input.annualRatePercent.trim() === '') {
    errors.annualRatePercent = 'Enter annual depreciation rate.';
  } else if (ratePct == null) {
    errors.annualRatePercent = 'Enter a valid rate.';
  } else if (ratePct < 0 || ratePct > 100) {
    errors.annualRatePercent = 'Rate must be 0–100%.';
  }

  let usefulLife = 10;
  const lifeRaw = parseNumber(input.usefulLifeYears);
  if (input.showAdvanced || input.method === 'straight-line') {
    if (input.usefulLifeYears.trim() === '') {
      errors.usefulLifeYears = 'Enter useful life in years.';
    } else if (lifeRaw == null || lifeRaw <= 0) {
      errors.usefulLifeYears = 'Useful life must be greater than zero.';
    } else if (lifeRaw > MAX_AGE_YEARS) {
      errors.usefulLifeYears = 'Useful life is unrealistically large.';
    } else {
      usefulLife = lifeRaw;
    }
  } else if (lifeRaw != null && lifeRaw > 0) {
    usefulLife = lifeRaw;
  }

  let residual = 0;
  if (input.residualValue.trim() !== '') {
    const r = parseNumber(input.residualValue);
    if (r == null) {
      errors.residualValue = 'Enter a valid residual value.';
    } else if (r < 0) {
      errors.residualValue = 'Residual value cannot be negative.';
    } else if (cost != null && r > cost) {
      errors.residualValue =
        'Residual value cannot exceed replacement cost.';
    } else {
      residual = r;
    }
  }

  let originalPurchase: number | null = null;
  if (input.originalPurchasePrice.trim() !== '') {
    const o = parseNumber(input.originalPurchasePrice);
    if (o == null) {
      errors.originalPurchasePrice = 'Enter a valid purchase price.';
    } else if (o < 0) {
      errors.originalPurchasePrice = 'Purchase price cannot be negative.';
    } else {
      originalPurchase = o;
    }
  }

  if (Object.keys(errors).length > 0 || cost == null || ratePct == null) {
    return { errors, result: null };
  }

  const result = calculateApplianceDepreciation({
    applianceType: input.applianceType,
    method: input.method,
    startingValue: cost,
    ageYears,
    annualRatePercent: ratePct,
    usefulLifeYears: usefulLife,
    residualValue: residual,
    originalPurchasePrice: originalPurchase,
    condition: input.condition,
    currency: input.currency,
  });

  return { errors: {}, result };
}
