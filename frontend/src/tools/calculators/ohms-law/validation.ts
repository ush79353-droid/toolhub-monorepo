import {
  calculateOhmsLaw,
  detectOhmsPair,
  inputHasAnyValue,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type OhmsLawFieldErrors,
  type OhmsLawInput,
  type OhmsLawResult,
} from './types';

function isFilled(raw: string): boolean {
  return raw.trim() !== '';
}

function parseOptionalNumber(
  raw: string,
  label: string,
):
  | { ok: true; value: number | null }
  | { ok: false; error: string } {
  if (!isFilled(raw)) return { ok: true, value: null };
  if (!/^-?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(raw.trim())) {
    return { ok: false, error: `Please enter a valid numerical value for ${label}.` };
  }
  const n = Number(raw.trim());
  if (!Number.isFinite(n)) {
    return { ok: false, error: `Please enter a valid numerical value for ${label}.` };
  }
  return { ok: true, value: n };
}

export function evaluateOhmsLaw(input: OhmsLawInput): {
  errors: OhmsLawFieldErrors;
  result: OhmsLawResult | null;
  incomplete: boolean;
} {
  if (!inputHasAnyValue(input)) {
    return { errors: {}, result: null, incomplete: true };
  }

  const errors: OhmsLawFieldErrors = {};
  const vP = parseOptionalNumber(input.voltage, 'voltage');
  if (!vP.ok) errors.voltage = vP.error;
  else if (vP.value != null && vP.value < 0) {
    errors.voltage = 'Voltage cannot be negative for this calculator.';
  }

  const iP = parseOptionalNumber(input.current, 'current');
  if (!iP.ok) errors.current = iP.error;
  else if (iP.value != null && iP.value < 0) {
    errors.current = 'Current cannot be negative for this calculator.';
  }

  const rP = parseOptionalNumber(input.resistance, 'resistance');
  if (!rP.ok) errors.resistance = rP.error;
  else if (rP.value != null && rP.value < 0) {
    errors.resistance = 'Resistance must be greater than zero.';
  } else if (rP.value != null && rP.value === 0) {
    errors.resistance = 'Resistance must be greater than zero.';
  }

  const pP = parseOptionalNumber(input.power, 'power');
  if (!pP.ok) errors.power = pP.error;
  else if (pP.value != null && pP.value < 0) {
    errors.power = 'Power cannot be negative.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  const filled = {
    V: vP.ok && vP.value != null,
    I: iP.ok && iP.value != null,
    R: rP.ok && rP.value != null,
    P: pP.ok && pP.value != null,
  };

  const detected = detectOhmsPair(filled);
  if (!detected.ok) {
    return {
      errors: { form: detected.error },
      result: null,
      incomplete: true,
    };
  }

  try {
    const result = calculateOhmsLaw({
      pair: detected.pair,
      known: detected.known,
      calculated: detected.calculated,
      voltage: vP.ok && vP.value != null ? vP.value : undefined,
      voltageUnit: input.voltageUnit,
      current: iP.ok && iP.value != null ? iP.value : undefined,
      currentUnit: input.currentUnit,
      resistance: rP.ok && rP.value != null ? rP.value : undefined,
      resistanceUnit: input.resistanceUnit,
      power: pP.ok && pP.value != null ? pP.value : undefined,
      powerUnit: input.powerUnit,
    });
    return { errors: {}, result, incomplete: false };
  } catch (err) {
    return {
      errors: {
        form:
          err instanceof Error
            ? err.message
            : 'These values cannot produce a valid passive resistive circuit solution.',
      },
      result: null,
      incomplete: false,
    };
  }
}

export function resetOhmsLawCalculator(): OhmsLawInput {
  return createDefaultInput();
}

export function clearOhmsLawCalculator(): OhmsLawInput {
  return createBlankInput();
}
