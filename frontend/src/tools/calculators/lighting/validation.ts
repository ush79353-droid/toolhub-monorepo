/**
 * Lighting Calculator — input validation (pure).
 */

import { isSupportedCurrency } from '@/tools/shared/currency';
import { calculateLighting } from './calculation';
import type {
  LightingFieldErrors,
  LightingInput,
  LightingResult,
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

function requireNonNeg(
  raw: string,
  label: string,
  allowEmpty: boolean
): string | undefined {
  if (trim(raw) === '') {
    return allowEmpty ? undefined : `${label} is required.`;
  }
  const n = parseNumber(raw);
  if (n === null) return `${label} must be a valid number.`;
  if (n < 0) return `${label} cannot be negative.`;
  return undefined;
}

function requireFactor(raw: string, label: string): string | undefined {
  if (trim(raw) === '') return `${label} is required.`;
  const n = parseNumber(raw);
  if (n === null) return `${label} must be a valid number.`;
  if (n <= 0 || n > 1) return `${label} must be greater than 0 and at most 1.`;
  return undefined;
}

export function validateLightingInputs(input: LightingInput): {
  ok: boolean;
  errors: LightingFieldErrors;
} {
  const errors: LightingFieldErrors = {};

  if (!isSupportedCurrency(input.currency)) {
    errors.form = 'Unsupported currency.';
  }

  const ill = requireNonNeg(input.targetIllum, 'Required illumination', false);
  if (ill) errors.targetIllum = ill;

  if (input.areaSource === 'dimensions') {
    const le = requirePositive(input.length, 'Length');
    if (le) errors.length = le;
    const we = requirePositive(input.width, 'Width');
    if (we) errors.width = we;
  } else {
    const ae = requirePositive(input.area, 'Area');
    if (ae) errors.area = ae;
  }

  if (input.showAdvanced) {
    const uf = requireFactor(input.utilizationFactor, 'Utilization factor');
    if (uf) errors.utilizationFactor = uf;
    const mf = requireFactor(input.maintenanceFactor, 'Maintenance factor');
    if (mf) errors.maintenanceFactor = mf;
  }

  if (input.bulbLumenMode === 'from-efficacy') {
    const e = requirePositive(input.efficacy, 'Luminous efficacy');
    if (e) errors.efficacy = e;
    const w = requirePositive(input.wattsPerBulb, 'Bulb wattage');
    if (w) errors.wattsPerBulb = w;
  } else {
    const l = requirePositive(input.lumensPerBulb, 'Lumens per bulb');
    if (l) errors.lumensPerBulb = l;
    if (trim(input.wattsPerBulb) !== '') {
      const w = requirePositive(input.wattsPerBulb, 'Bulb wattage');
      if (w) errors.wattsPerBulb = w;
    }
  }

  if (input.mode === 'reverse') {
    if (trim(input.reverseBulbs) === '') {
      errors.reverseBulbs = 'Number of bulbs is required.';
    } else {
      const n = parseNumber(input.reverseBulbs);
      if (n === null || !Number.isInteger(n)) {
        errors.reverseBulbs = 'Bulb count must be a whole number.';
      } else if (n < 0) {
        errors.reverseBulbs = 'Bulb count cannot be negative.';
      } else if (n > 100_000) {
        errors.reverseBulbs = 'Bulb count is too large.';
      }
    }
  }

  if (input.showEnergy) {
    if (trim(input.hoursPerDay) === '') {
      errors.hoursPerDay = 'Daily usage hours are required.';
    } else {
      const h = parseNumber(input.hoursPerDay);
      if (h === null) errors.hoursPerDay = 'Hours must be a valid number.';
      else if (h < 0) errors.hoursPerDay = 'Hours cannot be negative.';
      else if (h > 24) errors.hoursPerDay = 'Hours cannot exceed 24.';
    }
    const r = requireNonNeg(input.electricityRate, 'Electricity rate', false);
    if (r) errors.electricityRate = r;
    const d = requirePositive(input.daysPerMonth, 'Days per month');
    if (d) errors.daysPerMonth = d;
    else {
      const dn = parseNumber(input.daysPerMonth);
      if (dn != null && dn > 31) {
        errors.daysPerMonth = 'Days per month cannot exceed 31.';
      }
    }
  }

  return { ok: !hasLightingErrors(errors), errors };
}

export function hasLightingErrors(errors: LightingFieldErrors): boolean {
  return Object.keys(errors).some(
    (k) => !!(errors as Record<string, unknown>)[k]
  );
}

export function evaluateLighting(input: LightingInput): {
  errors: LightingFieldErrors;
  result: LightingResult | null;
} {
  const { errors, ok } = validateLightingInputs(input);
  if (!ok) return { errors, result: null };

  const result = calculateLighting(input);

  if (
    input.mode === 'design' &&
    result.breakdown.lumensPerBulb <= 0
  ) {
    return {
      errors: {
        ...errors,
        form: 'Lumens per bulb must be greater than zero to size fixtures.',
      },
      result: null,
    };
  }

  if (result.breakdown.roomAreaM2 <= 0) {
    return {
      errors: {
        ...errors,
        form: 'Room area must be greater than zero.',
      },
      result: null,
    };
  }

  return { errors, result };
}
