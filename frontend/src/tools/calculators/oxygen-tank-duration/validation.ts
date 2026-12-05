import { generateOxygenTankResult } from './calculation';
import { isTankCode } from './tanks';
import type {
  OxygenTankFieldErrors,
  OxygenTankInput,
  OxygenTankResult,
} from './types';

/** Practical gauge ceiling for validation (psi); cylinders vary by maker. */
export const MAX_PRESSURE_PSI = 4500;
export const MAX_FLOW_LPM = 60;

function parseNonNegNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  if (/infinity|nan/i.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const n = Number(cleaned);
  if (!Number.isFinite(n)) return { value: null, blank: false, invalid: true };
  return { value: n, blank: false, invalid: false };
}

export function evaluateOxygenTank(input: OxygenTankInput): {
  errors: OxygenTankFieldErrors;
  result: OxygenTankResult | null;
} {
  const errors: OxygenTankFieldErrors = {};

  if (!isTankCode(input.tankCode)) {
    errors.tankCode = 'Please select a valid tank size.';
  }

  const pressure = parseNonNegNumber(input.pressurePsi);
  if (pressure.blank) {
    errors.pressurePsi = 'Please enter the tank pressure.';
  } else if (pressure.invalid || pressure.value == null) {
    errors.pressurePsi = 'Please enter a valid pressure.';
  } else if (pressure.value < 0) {
    errors.pressurePsi = 'Pressure cannot be negative.';
  } else if (pressure.value > MAX_PRESSURE_PSI) {
    errors.pressurePsi = `Pressure must be ${MAX_PRESSURE_PSI.toLocaleString('en-US')} psi or less.`;
  }

  const flow = parseNonNegNumber(input.flowLpm);
  if (flow.blank) {
    errors.flowLpm = 'Please enter the continuous flow rate.';
  } else if (flow.invalid || flow.value == null) {
    errors.flowLpm = 'Please enter a valid flow rate.';
  } else if (!(flow.value > 0)) {
    errors.flowLpm = 'Flow rate must be greater than zero.';
  } else if (flow.value > MAX_FLOW_LPM) {
    errors.flowLpm = `Flow rate must be ${MAX_FLOW_LPM} LPM or less.`;
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: generateOxygenTankResult({
        tankCode: input.tankCode,
        pressurePsi: pressure.value!,
        flowLpm: flow.value!,
      }),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate oxygen tank duration.' },
      result: null,
    };
  }
}
