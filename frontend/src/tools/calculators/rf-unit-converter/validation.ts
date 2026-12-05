import { convertRfUnit } from './calculation';
import type { RfFieldErrors, RfUnitInput, RfUnitResult } from './types';

export function validateRFInputs(input: RfUnitInput): RfFieldErrors {
  const errors: RfFieldErrors = {};

  const zRaw = input.impedance.trim();
  if (zRaw === '') {
    errors.impedance = 'Impedance is required.';
  } else {
    const z = Number(zRaw);
    if (!Number.isFinite(z)) {
      errors.impedance = 'Impedance must be a finite number.';
    } else if (!(z > 0)) {
      errors.impedance = 'Impedance must be greater than zero.';
    }
  }

  const vRaw = input.voltage.trim();
  if (vRaw === '') {
    errors.voltage = 'Voltage is required.';
  } else {
    const v = Number(vRaw);
    if (!Number.isFinite(v)) {
      errors.voltage = 'Voltage must be a finite number.';
    } else if (v < 0) {
      errors.voltage = 'Voltage cannot be negative.';
    }
  }

  return errors;
}

export function evaluateRfUnit(input: RfUnitInput): {
  errors: RfFieldErrors;
  result: RfUnitResult | null;
} {
  const errors = validateRFInputs(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const converted = convertRfUnit(input);
  if ('error' in converted) {
    errors.form = converted.error;
    return { errors, result: null };
  }

  return { errors, result: converted };
}
