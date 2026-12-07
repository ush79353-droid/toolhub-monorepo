import { calculatePortLength } from './calculation';
import {
  type PortLengthFieldErrors,
  type PortLengthInput,
  type PortLengthResult,
} from './types';

function parsePositiveNumber(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

export function validatePortLengthInput(
  input: PortLengthInput,
): PortLengthFieldErrors {
  const errors: PortLengthFieldErrors = {};

  const countRaw = input.portCount.trim();
  if (!countRaw) {
    errors.portCount = 'Enter the number of ports.';
  } else {
    const n = Number(countRaw);
    if (!Number.isInteger(n) || n <= 0) {
      errors.portCount = 'Number of ports must be a positive integer.';
    }
  }

  if (parsePositiveNumber(input.diameter) == null) {
    errors.diameter = 'Enter a positive vent diameter.';
  }
  if (parsePositiveNumber(input.volume) == null) {
    errors.volume = 'Enter a positive internal box volume.';
  }
  if (parsePositiveNumber(input.tuningHz) == null) {
    errors.tuningHz = 'Enter a positive tuning frequency.';
  }
  if (parsePositiveNumber(input.endCorrection) == null) {
    errors.endCorrection = 'Enter a positive end correction factor K.';
  }

  return errors;
}

export function hasPortLengthErrors(errors: PortLengthFieldErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function evaluatePortLength(input: PortLengthInput): {
  errors: PortLengthFieldErrors;
  result: PortLengthResult | null;
} {
  const errors = validatePortLengthInput(input);
  if (hasPortLengthErrors(errors)) {
    return { errors, result: null };
  }
  try {
    return { errors, result: calculatePortLength(input) };
  } catch (e) {
    return {
      errors: {
        form: e instanceof Error ? e.message : 'Calculation failed.',
      },
      result: null,
    };
  }
}
