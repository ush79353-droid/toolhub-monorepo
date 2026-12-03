import { calculateBatteryChargeTime } from './calculation';
import type {
  BatteryChargeTimeFieldErrors,
  BatteryChargeTimeInput,
  BatteryChargeTimeResult,
} from './types';

function parsePositive(
  raw: string
): { ok: true; value: number } | { ok: false; empty: boolean } {
  const t = raw.trim();
  if (!t) return { ok: false, empty: true };
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) return { ok: false, empty: false };
  return { ok: true, value: n };
}

function parseSoc(
  raw: string
): { ok: true; value: number } | { ok: false; empty: boolean } {
  const t = raw.trim();
  if (!t) return { ok: false, empty: true };
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0 || n > 100) {
    return { ok: false, empty: false };
  }
  return { ok: true, value: n };
}

export function evaluateBatteryChargeTime(input: BatteryChargeTimeInput): {
  errors: BatteryChargeTimeFieldErrors;
  result: BatteryChargeTimeResult | null;
} {
  const errors: BatteryChargeTimeFieldErrors = {};

  const cap = parsePositive(input.batteryCapacity);
  if (!cap.ok) {
    errors.batteryCapacity = 'Please enter a valid battery capacity.';
  }

  const cur = parsePositive(input.chargingCurrent);
  if (!cur.ok) {
    errors.chargingCurrent = 'Please enter a valid charging current.';
  }

  const soc = parseSoc(input.stateOfCharge);
  if (!soc.ok) {
    errors.stateOfCharge = 'State of charge must be between 0% and 100%.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    return {
      errors: {},
      result: calculateBatteryChargeTime({
        batteryCapacity: (cap as { ok: true; value: number }).value,
        capacityUnit: input.capacityUnit,
        chargingCurrent: (cur as { ok: true; value: number }).value,
        currentUnit: input.currentUnit,
        stateOfCharge: (soc as { ok: true; value: number }).value,
        batteryType: input.batteryType,
        timeDisplayUnit: input.timeDisplayUnit,
      }),
    };
  } catch (e) {
    return {
      errors: {
        form: e instanceof Error ? e.message : 'Calculation failed.',
      },
      result: null,
    };
  }
}
