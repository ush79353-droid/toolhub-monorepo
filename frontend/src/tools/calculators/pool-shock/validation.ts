/**
 * Pool Shock Calculator — input validation (pure).
 */

import { isSupportedCurrency } from '@/tools/shared/currency';
import {
  availableChlorineGLFromPercentDensity,
  calculateBreakpointDemandPpm,
  calculateCombinedChlorine,
  calculatePoolShock,
  calculatePoolVolumeLiters,
  convertVolumeToLiters,
} from './calculation';
import type {
  PoolShockFieldErrors,
  PoolShockInput,
  PoolShockResult,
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

export function validatePoolShockInputs(input: PoolShockInput): {
  ok: boolean;
  errors: PoolShockFieldErrors;
} {
  const errors: PoolShockFieldErrors = {};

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

  const tac = requireNonNeg(input.tac, 'Total chlorine');
  if (tac) errors.tac = tac;
  const fac = requireNonNeg(input.fac, 'Free chlorine');
  if (fac) errors.fac = fac;

  const tacN = parseNumber(input.tac);
  const facN = parseNumber(input.fac);
  if (tacN !== null && facN !== null && tacN < facN) {
    errors.tac = 'Total chlorine must be greater than or equal to free chlorine.';
  }

  if (input.shockType === 'cal-hypo') {
    if (trim(input.granularPercent) === '') {
      errors.granularPercent = 'Available chlorine % is required.';
    } else {
      const p = parseNumber(input.granularPercent);
      if (p === null) {
        errors.granularPercent = 'Available chlorine % must be a valid number.';
      } else if (p <= 0 || p > 100) {
        errors.granularPercent =
          'Available chlorine % must be greater than 0 and at most 100.';
      }
    }
  } else if (input.liquidStrengthMode === 'gL') {
    const g = requirePositive(
      input.liquidAvailableGL,
      'Available chlorine (g/L)'
    );
    if (g) errors.liquidAvailableGL = g;
  } else {
    if (trim(input.liquidPercent) === '') {
      errors.liquidPercent = 'Liquid chlorine % is required.';
    } else {
      const p = parseNumber(input.liquidPercent);
      if (p === null) errors.liquidPercent = 'Must be a valid number.';
      else if (p <= 0 || p > 100) {
        errors.liquidPercent = 'Percent must be greater than 0 and at most 100.';
      }
    }
    const dens = requirePositive(input.liquidDensityGL, 'Solution density');
    if (dens) errors.liquidDensityGL = dens;
  }

  if (input.mode === 'breakpoint') {
    const f = requirePositive(input.breakpointFactor, 'Breakpoint factor');
    if (f) errors.breakpointFactor = f;
  } else {
    const d = requireNonNeg(
      input.desiredIncreasePpm,
      'Desired chlorine increase'
    );
    if (d) errors.desiredIncreasePpm = d;
  }

  if (input.showCost) {
    const size = requirePositive(input.packageSize, 'Package size');
    if (size) errors.packageSize = size;
    const price = requireNonNeg(input.pricePerPackage, 'Price per package');
    if (price) errors.pricePerPackage = price;
    if (input.shockType === 'cal-hypo' && !['kg', 'g'].includes(input.packageUnit)) {
      errors.packageSize = 'Use kg or g packages for granular shock.';
    }
    if (
      input.shockType === 'liquid-chlorine' &&
      !['L', 'mL'].includes(input.packageUnit)
    ) {
      errors.packageSize = 'Use L or mL packages for liquid shock.';
    }
  }

  if (input.showCyaInfo) {
    const c = requireNonNeg(input.cyaPpm, 'CYA');
    if (c) errors.cyaPpm = c;
  }
  if (input.showTempInfo) {
    const t = parseNumber(input.waterTempC);
    if (trim(input.waterTempC) === '' || t === null) {
      errors.waterTempC = 'Temperature must be a valid number.';
    }
  }

  return { ok: Object.keys(errors).length === 0, errors };
}

export function evaluatePoolShock(input: PoolShockInput): {
  errors: PoolShockFieldErrors;
  result: PoolShockResult | null;
} {
  const { ok, errors } = validatePoolShockInputs(input);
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

  const tacPpm = num(input.tac);
  const facPpm = num(input.fac);
  const cac = calculateCombinedChlorine(tacPpm, facPpm);

  const chlorineIncreasePpm =
    input.mode === 'breakpoint'
      ? calculateBreakpointDemandPpm(cac, num(input.breakpointFactor, 10))
      : num(input.desiredIncreasePpm);

  let liquidAvailableGL = num(input.liquidAvailableGL, 100);
  if (
    input.shockType === 'liquid-chlorine' &&
    input.liquidStrengthMode === 'percent-density'
  ) {
    liquidAvailableGL = availableChlorineGLFromPercentDensity(
      num(input.liquidPercent),
      num(input.liquidDensityGL)
    );
  }

  const result = calculatePoolShock({
    mode: input.mode,
    shockType: input.shockType,
    volumeLiters,
    tacPpm,
    facPpm,
    chlorineIncreasePpm,
    granularPercent: num(input.granularPercent, 65),
    liquidAvailableGL,
    currency: input.currency,
    packageSize: num(input.packageSize, 1),
    packageUnit: input.packageUnit,
    pricePerPackage: input.showCost ? num(input.pricePerPackage) : null,
    helperVolumeLiters,
  });

  return { errors: {}, result };
}
