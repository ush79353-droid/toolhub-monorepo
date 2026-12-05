import { generateBatterySizeResult } from './calculation';
import type {
  BatterySizeInput,
  BatterySizeResult,
  BsFieldErrors,
} from './types';

function parsePositive(
  raw: string,
  label: string
): { value: number | null; error?: string } {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    return { value: null, error: `Enter a valid ${label}.` };
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    return { value: null, error: `Enter a valid ${label}.` };
  }
  if (!(n > 0)) {
    return { value: null, error: `${label} must be greater than zero.` };
  }
  return { value: n };
}

function parseReservePercent(raw: string): {
  value: number | null;
  error?: string;
} {
  const t = raw.trim().replace(/,/g, '').replace(/%/g, '');
  if (t === '') {
    return {
      value: null,
      error: 'Enter a remaining/reserve charge between 0 and 100%.',
    };
  }
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0 || n > 100) {
    return {
      value: null,
      error: 'Remaining charge must be between 0 and 100%.',
    };
  }
  if (n === 100) {
    return {
      value: null,
      error:
        'Reserve cannot be 100% — that leaves no usable discharge (division by zero).',
    };
  }
  return { value: n };
}

export function evaluateBatterySize(input: BatterySizeInput): {
  errors: BsFieldErrors;
  result: BatterySizeResult | null;
} {
  const errors: BsFieldErrors = {};

  const load = parsePositive(input.applicationLoad, 'application load');
  if (load.value == null) errors.applicationLoad = load.error;

  const volt = parsePositive(input.voltage, 'battery voltage');
  if (volt.value == null) errors.voltage = volt.error;

  const dur = parsePositive(input.requiredDuration, 'required duration');
  if (dur.value == null) errors.requiredDuration = dur.error;

  const reserve = parseReservePercent(input.remainingCharge);
  if (reserve.value == null) errors.remainingCharge = reserve.error;

  let nominal: number | null = null;
  if (input.nominalCapacity.trim() !== '') {
    const n = parsePositive(input.nominalCapacity, 'nominal capacity');
    if (n.value == null) {
      errors.nominalCapacity = n.error;
    } else {
      nominal = n.value;
    }
  }

  if (
    errors.applicationLoad ||
    errors.voltage ||
    errors.requiredDuration ||
    errors.remainingCharge ||
    errors.nominalCapacity
  ) {
    return { errors, result: null };
  }

  const result = generateBatterySizeResult({
    batteryType: input.batteryType,
    applicationLoadW: load.value!,
    voltageV: volt.value!,
    requiredDurationH: dur.value!,
    reservePercent: reserve.value!,
    nominalCapacityAh: nominal,
  });

  if (
    !Number.isFinite(result.loadCurrentA) ||
    !Number.isFinite(result.requiredCapacityAh)
  ) {
    errors.form = 'Unable to calculate with the given values.';
    return { errors, result: null };
  }

  return { errors, result };
}
