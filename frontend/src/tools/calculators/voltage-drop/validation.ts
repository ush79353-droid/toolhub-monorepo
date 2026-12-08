import { calculateVoltageDrop, isNecWireSize } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type CalcMode,
  type VoltageDropFieldErrors,
  type VoltageDropInput,
  type VoltageDropResult,
} from './types';

function isFilled(raw: string): boolean {
  return raw.trim() !== '';
}

function parsePositive(
  raw: string,
  emptyMsg: string,
): { ok: true; value: number } | { ok: false; error: string } {
  if (!isFilled(raw)) return { ok: false, error: emptyMsg };
  const n = Number(raw.trim());
  if (!Number.isFinite(n) || n <= 0) return { ok: false, error: emptyMsg };
  return { ok: true, value: n };
}

function parseNonNeg(
  raw: string,
  emptyMsg: string,
): { ok: true; value: number } | { ok: false; error: string } {
  if (!isFilled(raw)) return { ok: false, error: emptyMsg };
  const n = Number(raw.trim());
  if (!Number.isFinite(n) || n < 0) return { ok: false, error: emptyMsg };
  return { ok: true, value: n };
}

export function evaluateVoltageDrop(input: VoltageDropInput): {
  errors: VoltageDropFieldErrors;
  result: VoltageDropResult | null;
  incomplete: boolean;
} {
  const errors: VoltageDropFieldErrors = {};

  const voltageP = parsePositive(input.voltage, 'Please enter a valid voltage.');
  if (!voltageP.ok) errors.voltage = voltageP.error;

  const distanceP = parsePositive(
    input.distance,
    'Please enter a valid distance.',
  );
  if (!distanceP.ok) errors.distance = distanceP.error;

  const currentP = parseNonNeg(
    input.loadCurrent,
    'Please enter a valid load current.',
  );
  if (!currentP.ok) errors.loadCurrent = currentP.error;

  if (input.phase !== 'dc') {
    if (!isFilled(input.powerFactor)) {
      errors.powerFactor = 'Please enter a valid power factor.';
    } else {
      const pf = Number(input.powerFactor.trim());
      if (!Number.isFinite(pf) || pf < -1 || pf > 1 || pf === 0) {
        errors.powerFactor = 'Please enter a valid power factor.';
      }
    }
  }

  if (input.mode === 'nec') {
    if (!isNecWireSize(input.wireSize)) {
      errors.wireSize =
        'Selected conductor data is unavailable. Choose a NEC Table size or Estimated resistance.';
    } else if (input.material === 'aluminum' && input.wireSize === '14') {
      errors.wireSize =
        'Selected conductor data is unavailable. Aluminum 14 AWG is not in NEC Table 9.';
    }
  } else if (input.mode === 'estimated') {
    const awg = Number(input.wireSize);
    if (!Number.isInteger(awg) || awg < -3 || awg > 40) {
      errors.wireSize = 'Please select a supported wire size.';
    }
    if (isFilled(input.temperatureC)) {
      const t = Number(input.temperatureC);
      if (!Number.isFinite(t) || t < -40 || t > 200) {
        errors.temperatureC = 'Please enter a valid operating temperature.';
      }
    }
  } else {
    const rP = parseNonNeg(
      input.customResistance,
      'Please provide valid resistance data.',
    );
    if (!rP.ok) errors.customResistance = rP.error;
    if (isFilled(input.customReactance)) {
      const x = Number(input.customReactance);
      if (!Number.isFinite(x) || x < 0) {
        errors.customReactance = 'Please provide valid resistance data.';
      }
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: false };
  }

  try {
    const result = calculateVoltageDrop(input);
    return { errors: {}, result, incomplete: false };
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : 'Selected conductor data is unavailable.';
    return { errors: { form: message }, result: null, incomplete: false };
  }
}

export function resetVoltageDropCalculator(
  mode: CalcMode = 'nec',
): VoltageDropInput {
  return { ...createDefaultInput(), mode };
}

export function clearVoltageDropCalculator(
  mode: CalcMode = 'nec',
): VoltageDropInput {
  return createBlankInput(mode);
}
