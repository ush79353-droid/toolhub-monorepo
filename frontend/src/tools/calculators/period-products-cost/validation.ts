/**
 * Period Products Cost Calculator — input validation (pure).
 */

import { isSupportedCurrency } from '@/tools/shared/currency';
import {
  calculatePeriodProductsCost,
  calculateProductCost,
  productLabel,
  resolveCategory,
} from './calculation';
import type {
  PeriodProductSideInput,
  PeriodProductsCostInput,
  PeriodProductsCostResult,
  PeriodProductsFieldErrors,
} from './types';

function trim(s: string): string {
  return s.trim();
}

function parseNumber(raw: string): number | null {
  const t = trim(raw);
  if (t === '') return null;
  if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

function requirePositive(
  raw: string,
  label: string
): string | undefined {
  if (trim(raw) === '') return `${label} is required.`;
  const n = parseNumber(raw);
  if (n === null) return `${label} must be a valid number.`;
  if (n <= 0) return `${label} must be greater than zero.`;
  return undefined;
}

function requireNonNeg(
  raw: string,
  label: string,
  allowEmpty = false
): string | undefined {
  if (trim(raw) === '') {
    return allowEmpty ? undefined : `${label} is required.`;
  }
  const n = parseNumber(raw);
  if (n === null) return `${label} must be a valid number.`;
  if (n < 0) return `${label} cannot be negative.`;
  return undefined;
}

function categoryOf(side: PeriodProductSideInput) {
  return resolveCategory(side.product, side.customCategory);
}

function validateSide(
  side: PeriodProductSideInput,
  prefix: 'primary' | 'secondary',
  errors: PeriodProductsFieldErrors
): void {
  const cat = categoryOf(side);
  if (cat === 'disposable') {
    const u = requireNonNeg(
      side.unitsPerPeriod,
      'Units per period',
      false
    );
    if (u) {
      errors[
        prefix === 'primary' ? 'primaryUnitsPerPeriod' : 'secondaryUnitsPerPeriod'
      ] = u;
    }
    const pkg = requirePositive(side.unitsPerPackage, 'Units per package');
    if (pkg) {
      errors[
        prefix === 'primary'
          ? 'primaryUnitsPerPackage'
          : 'secondaryUnitsPerPackage'
      ] = pkg;
    }
    const price = requireNonNeg(side.packagePrice, 'Package price', false);
    if (price) {
      errors[
        prefix === 'primary' ? 'primaryPackagePrice' : 'secondaryPackagePrice'
      ] = price;
    }
    const extra = requireNonNeg(side.extraUnitsPerPeriod, 'Extra units', true);
    if (extra) {
      errors[
        prefix === 'primary' ? 'primaryExtraUnits' : 'secondaryExtraUnits'
      ] = extra;
    }
    const waste = requireNonNeg(side.wastePercent, 'Waste percent', true);
    if (waste) {
      errors[
        prefix === 'primary' ? 'primaryWastePercent' : 'secondaryWastePercent'
      ] = waste;
    } else if (trim(side.wastePercent) !== '') {
      const w = parseNumber(side.wastePercent);
      if (w !== null && w > 100) {
        errors[
          prefix === 'primary' ? 'primaryWastePercent' : 'secondaryWastePercent'
        ] = 'Waste percent cannot exceed 100.';
      }
    }
  } else {
    const q = requirePositive(side.quantity, 'Quantity');
    if (q) {
      errors[prefix === 'primary' ? 'primaryQuantity' : 'secondaryQuantity'] = q;
    }
    const up = requireNonNeg(side.unitPrice, 'Unit price', false);
    if (up) {
      errors[
        prefix === 'primary' ? 'primaryUnitPrice' : 'secondaryUnitPrice'
      ] = up;
    }
    const life = requirePositive(side.lifespanYears, 'Lifespan (years)');
    if (life) {
      errors[
        prefix === 'primary' ? 'primaryLifespanYears' : 'secondaryLifespanYears'
      ] = life;
    }
    const maint = requireNonNeg(side.maintenanceAnnual, 'Maintenance', true);
    if (maint) {
      errors[
        prefix === 'primary' ? 'primaryMaintenance' : 'secondaryMaintenance'
      ] = maint;
    }
  }
}

export function validatePeriodProductsInputs(
  input: PeriodProductsCostInput
): { ok: boolean; errors: PeriodProductsFieldErrors } {
  const errors: PeriodProductsFieldErrors = {};

  if (!isSupportedCurrency(input.currency)) {
    errors.form = 'Unsupported currency.';
  }

  const cycle = requirePositive(input.cycleLengthDays, 'Cycle length');
  if (cycle) errors.cycleLengthDays = cycle;

  const duration = requirePositive(
    input.periodDurationDays,
    'Period duration'
  );
  if (duration) errors.periodDurationDays = duration;

  const cycleN = parseNumber(input.cycleLengthDays);
  const durN = parseNumber(input.periodDurationDays);
  if (
    cycleN !== null &&
    durN !== null &&
    cycleN > 0 &&
    durN > cycleN
  ) {
    errors.periodDurationDays =
      'Period duration cannot exceed cycle length.';
  }

  if (input.horizonPreset === 'custom') {
    const y = requirePositive(input.customYears, 'Custom years');
    if (y) errors.customYears = y;
  }

  if (input.showInflation) {
    const r = requireNonNeg(input.inflationRatePercent, 'Inflation rate', false);
    if (r) errors.inflationRatePercent = r;
  }
  if (input.showTax) {
    const t = requireNonNeg(input.taxPercent, 'Tax percent', false);
    if (t) errors.taxPercent = t;
  }
  if (input.showDiscount) {
    const d = requireNonNeg(input.discountPercent, 'Discount percent', false);
    if (d) errors.discountPercent = d;
    else {
      const dn = parseNumber(input.discountPercent);
      if (dn !== null && dn > 100) {
        errors.discountPercent = 'Discount cannot exceed 100%.';
      }
    }
  }

  const emerg = requireNonNeg(input.emergencyAnnual, 'Emergency spend', true);
  if (emerg) errors.emergencyAnnual = emerg;

  if (input.showBackup) {
    const bu = requireNonNeg(
      input.backupUnitsPerPeriod,
      'Backup units',
      false
    );
    if (bu) errors.backupUnitsPerPeriod = bu;
    const bc = requireNonNeg(input.backupUnitCost, 'Backup unit cost', false);
    if (bc) errors.backupUnitCost = bc;
  }

  validateSide(input.primary, 'primary', errors);
  if (input.showComparison) {
    validateSide(input.secondary, 'secondary', errors);
  }

  return { ok: Object.keys(errors).length === 0, errors };
}

function num(raw: string, fallback = 0): number {
  const n = parseNumber(raw);
  return n === null ? fallback : n;
}

function horizonYears(input: PeriodProductsCostInput): number {
  if (input.horizonPreset === 'custom') return num(input.customYears, 10);
  return Number(input.horizonPreset);
}

function sideToCalc(
  side: PeriodProductSideInput,
  shared: {
    cycleLengthDays: number;
    emergencyAnnual: number;
    backupUnitsPerPeriod: number;
    backupUnitCost: number;
    taxPercent: number;
    discountPercent: number;
    inflationRate: number;
    horizonYears: number;
  }
) {
  return calculateProductCost({
    label: productLabel(side.product, side.customName),
    category: categoryOf(side),
    cycleLengthDays: shared.cycleLengthDays,
    unitsPerPeriod: num(side.unitsPerPeriod),
    extraUnitsPerPeriod: num(side.extraUnitsPerPeriod),
    wastePercent: num(side.wastePercent),
    unitsPerPackage: num(side.unitsPerPackage, 1),
    packagePrice: num(side.packagePrice),
    quantity: num(side.quantity, 1),
    unitPrice: num(side.unitPrice),
    lifespanYears: num(side.lifespanYears, 1),
    maintenanceAnnual: num(side.maintenanceAnnual),
    emergencyAnnual: shared.emergencyAnnual,
    backupUnitsPerPeriod: shared.backupUnitsPerPeriod,
    backupUnitCost: shared.backupUnitCost,
    taxPercent: shared.taxPercent,
    discountPercent: shared.discountPercent,
    inflationRate: shared.inflationRate,
    horizonYears: shared.horizonYears,
  });
}

export function evaluatePeriodProductsCost(
  input: PeriodProductsCostInput
): { errors: PeriodProductsFieldErrors; result: PeriodProductsCostResult | null } {
  const { ok, errors } = validatePeriodProductsInputs(input);
  if (!ok) return { errors, result: null };

  const shared = {
    cycleLengthDays: num(input.cycleLengthDays, 28),
    emergencyAnnual: num(input.emergencyAnnual),
    backupUnitsPerPeriod: input.showBackup
      ? num(input.backupUnitsPerPeriod)
      : 0,
    backupUnitCost: input.showBackup ? num(input.backupUnitCost) : 0,
    taxPercent: input.showTax ? num(input.taxPercent) : 0,
    discountPercent: input.showDiscount ? num(input.discountPercent) : 0,
    inflationRate: input.showInflation
      ? num(input.inflationRatePercent) / 100
      : 0,
    horizonYears: horizonYears(input),
  };

  const primary = sideToCalc(input.primary, shared);
  const secondary = input.showComparison
    ? sideToCalc(input.secondary, shared)
    : null;

  return {
    errors: {},
    result: calculatePeriodProductsCost({
      currency: input.currency,
      primary,
      secondary,
    }),
  };
}
