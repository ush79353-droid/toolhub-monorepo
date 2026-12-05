import { generateDroneFlightResult } from './calculation';
import type {
  DftFieldErrors,
  DroneFlightInput,
  DroneFlightResult,
} from './types';

function parsePositive(
  raw: string,
  label: string
): { value: number | null; error?: string } {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') return { value: null };
  const n = Number(t);
  if (!Number.isFinite(n)) {
    return { value: null, error: `Please enter a valid numeric ${label}.` };
  }
  if (!(n > 0)) {
    return { value: null, error: `${label} must be greater than zero.` };
  }
  return { value: n };
}

function parseDischarge(
  raw: string
): { value: number | null; error?: string } {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    return { value: null, error: 'Please enter battery discharge %.' };
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    return { value: null, error: 'Please enter a valid discharge percentage.' };
  }
  if (!(n > 0) || n > 100) {
    return {
      value: null,
      error: 'Discharge must be greater than 0 and at most 100%.',
    };
  }
  return { value: n };
}

export function evaluateDroneFlight(input: DroneFlightInput): {
  errors: DftFieldErrors;
  result: DroneFlightResult | null;
} {
  const errors: DftFieldErrors = {};

  if (
    !input.capacityAh.trim() &&
    !input.voltageV.trim() &&
    !input.auwKg.trim() &&
    !input.measuredFlightMin.trim() &&
    !input.powerWPerKg.trim()
  ) {
    return { errors, result: null };
  }

  const capacity = parsePositive(input.capacityAh, 'battery capacity');
  if (input.capacityAh.trim() === '') {
    errors.capacityAh = 'Please enter battery capacity.';
  } else if (capacity.value == null) {
    errors.capacityAh = capacity.error;
  }

  const discharge = parseDischarge(input.dischargePercent);
  if (discharge.value == null) errors.dischargePercent = discharge.error;

  const voltage = parsePositive(input.voltageV, 'battery voltage');
  if (input.voltageV.trim() === '') {
    errors.voltageV = 'Please enter battery voltage.';
  } else if (voltage.value == null) {
    errors.voltageV = voltage.error;
  }

  let auwKg: number | null = null;
  if (input.auwKg.trim() !== '') {
    const auw = parsePositive(input.auwKg, 'all-up weight');
    if (auw.value == null) errors.auwKg = auw.error;
    else auwKg = auw.value;
  }

  let measuredFlightMin: number | null = null;
  if (input.measuredFlightMin.trim() !== '') {
    const ft = parsePositive(input.measuredFlightMin, 'drone flight time');
    if (ft.value == null) errors.measuredFlightMin = ft.error;
    else measuredFlightMin = ft.value;
  }

  let powerWPerKg: number | null = null;
  if (input.powerWPerKg.trim() !== '') {
    const p = parsePositive(input.powerWPerKg, 'estimated power consumption');
    if (p.value == null) errors.powerWPerKg = p.error;
    else powerWPerKg = p.value;
  }

  if (
    errors.capacityAh ||
    errors.dischargePercent ||
    errors.voltageV ||
    errors.auwKg ||
    errors.measuredFlightMin ||
    errors.powerWPerKg
  ) {
    return { errors, result: null };
  }

  if (capacity.value == null || discharge.value == null || voltage.value == null) {
    return { errors, result: null };
  }

  // Weight estimate needs AUW + W/kg when no measured flight
  if (measuredFlightMin == null) {
    if (auwKg == null || powerWPerKg == null) {
      // Still return partial energy/usable capacity results
      const partial = generateDroneFlightResult({
        capacityAh: capacity.value,
        dischargePercent: discharge.value,
        voltageV: voltage.value,
        auwKg: null,
        measuredFlightMin: null,
        powerWPerKg: null,
      });
      return { errors, result: partial };
    }
  }

  const result = generateDroneFlightResult({
    capacityAh: capacity.value,
    dischargePercent: discharge.value,
    voltageV: voltage.value,
    auwKg,
    measuredFlightMin,
    powerWPerKg,
  });

  return { errors, result };
}
