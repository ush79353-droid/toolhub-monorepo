/**
 * Pool Salt Calculator — input validation (pure).
 */

import { isSupportedCurrency } from '@/tools/shared/currency';
import {
  calculatePoolSalt,
  calculatePoolVolumeLiters,
  convertConcentrationToPpm,
  convertVolumeToLiters,
  resolveBagWeightKg,
} from './calculation';
import type {
  PoolSaltFieldErrors,
  PoolSaltInput,
  PoolSaltResult,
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

function requirePositive(raw: string, label: string): string | undefined {
  if (trim(raw) === '') return `${label} is required.`;
  const n = parseNumber(raw);
  if (n === null) return `${label} must be a valid number.`;
  if (n <= 0) return `${label} must be greater than zero.`;
  return undefined;
}

function requireNonNeg(raw: string, label: string): string | undefined {
  if (trim(raw) === '') return `${label} is required.`;
  const n = parseNumber(raw);
  if (n === null) return `${label} must be a valid number.`;
  if (n < 0) return `${label} cannot be negative.`;
  return undefined;
}

export function validatePoolSaltInputs(input: PoolSaltInput): {
  ok: boolean;
  errors: PoolSaltFieldErrors;
} {
  const errors: PoolSaltFieldErrors = {};

  if (!isSupportedCurrency(input.currency)) {
    errors.form = 'Unsupported currency.';
  }

  if (!input.showVolumeHelper) {
    const v = requirePositive(input.volume, 'Pool volume');
    if (v) errors.volume = v;
  } else {
    const d = requirePositive(input.depth, 'Average depth');
    if (d) errors.depth = d;
    if (input.poolShape === 'circular') {
      const diam = requirePositive(input.diameter, 'Diameter');
      if (diam) errors.diameter = diam;
    } else {
      const le = requirePositive(input.length, 'Length');
      if (le) errors.length = le;
      const w = requirePositive(input.width, 'Width');
      if (w) errors.width = w;
    }
  }

  const cur = requireNonNeg(input.currentConc, 'Current salt concentration');
  if (cur) errors.currentConc = cur;
  const tgt = requireNonNeg(input.targetConc, 'Desired salt concentration');
  if (tgt) errors.targetConc = tgt;

  if (input.bagPreset === 'custom') {
    const b = requirePositive(input.customBagKg, 'Bag weight');
    if (b) errors.customBagKg = b;
  }

  if (input.showCost) {
    const p = requireNonNeg(input.pricePerBag, 'Price per bag');
    if (p) errors.pricePerBag = p;
  }

  if (input.showPurity) {
    if (trim(input.purityPercent) === '') {
      errors.purityPercent = 'Purity is required.';
    } else {
      const n = parseNumber(input.purityPercent);
      if (n === null) errors.purityPercent = 'Purity must be a valid number.';
      else if (n <= 0 || n > 100) {
        errors.purityPercent = 'Purity must be greater than 0% and at most 100%.';
      }
    }
  }

  if (input.showInventory) {
    const inv = requireNonNeg(input.inventoryBags, 'Inventory bags');
    if (inv) errors.inventoryBags = inv;
  }

  if (input.showDilution) {
    const rw = requireNonNeg(
      input.replacementWaterPpm,
      'Replacement water salinity'
    );
    if (rw) errors.replacementWaterPpm = rw;
  }

  if (input.showMassBalance && trim(input.addSaltKg) !== '') {
    const a = requireNonNeg(input.addSaltKg, 'Salt to add');
    if (a) errors.addSaltKg = a;
  }

  return { ok: Object.keys(errors).length === 0, errors };
}

export function evaluatePoolSalt(input: PoolSaltInput): {
  errors: PoolSaltFieldErrors;
  result: PoolSaltResult | null;
} {
  const { ok, errors } = validatePoolSaltInputs(input);
  if (!ok) return { errors, result: null };

  const num = (raw: string, fallback = 0) => {
    const n = parseNumber(raw);
    return n === null ? fallback : n;
  };

  let volumeLiters: number;
  let helperVolumeLiters: number | null = null;
  if (input.showVolumeHelper) {
    helperVolumeLiters = calculatePoolVolumeLiters(input.poolShape, {
      length: num(input.length),
      width: num(input.width),
      depth: num(input.depth),
      diameter: num(input.diameter),
      unit: input.lengthUnit,
    });
    volumeLiters = helperVolumeLiters;
  } else {
    volumeLiters = convertVolumeToLiters(num(input.volume), input.volumeUnit);
  }

  const bagWeightKg = resolveBagWeightKg(
    input.bagPreset,
    num(input.customBagKg, 25)
  );

  const result = calculatePoolSalt({
    volumeLiters,
    currentPpm: convertConcentrationToPpm(
      num(input.currentConc),
      input.currentUnit
    ),
    targetPpm: convertConcentrationToPpm(
      num(input.targetConc),
      input.targetUnit
    ),
    bagWeightKg,
    purityPercent: input.showPurity ? num(input.purityPercent, 100) : 100,
    inventoryBags: input.showInventory ? num(input.inventoryBags) : 0,
    pricePerBag: input.showCost ? num(input.pricePerBag) : null,
    currency: input.currency,
    replacementWaterPpm: input.showDilution
      ? num(input.replacementWaterPpm)
      : 0,
    computeDilution: input.showDilution,
    helperVolumeLiters,
    addSaltKg:
      input.showMassBalance && trim(input.addSaltKg) !== ''
        ? num(input.addSaltKg)
        : null,
  });

  return { errors: {}, result };
}
