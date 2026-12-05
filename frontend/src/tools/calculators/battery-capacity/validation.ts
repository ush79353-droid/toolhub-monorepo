import {
  convertCapacityToAh,
  convertCurrentToAmps,
  convertVoltageToVolts,
  generateBatteryCapacityResult,
} from './calculation';
import type {
  BatteryCapacityInput,
  BatteryCapacityResult,
  BcFieldErrors,
} from './types';

function parsePositive(raw: string, label: string): {
  value: number | null;
  error?: string;
} {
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

function parsePercentFraction(
  raw: string,
  label: string,
  required: boolean
): { value: number | null; error?: string } {
  const t = raw.trim().replace(/,/g, '').replace(/%/g, '');
  if (t === '') {
    return required
      ? { value: null, error: `Enter a valid ${label}.` }
      : { value: null };
  }
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0 || n > 100) {
    return {
      value: null,
      error: `${label} must be between 0 and 100%.`,
    };
  }
  return { value: n / 100 };
}

export function evaluateBatteryCapacity(input: BatteryCapacityInput): {
  errors: BcFieldErrors;
  result: BatteryCapacityResult | null;
} {
  const errors: BcFieldErrors = {};

  const vRaw = parsePositive(input.voltage, 'voltage');
  if (vRaw.value == null) errors.voltage = vRaw.error;

  const cRaw = parsePositive(input.capacity, 'battery capacity');
  if (cRaw.value == null) errors.capacity = cRaw.error;

  if (errors.voltage || errors.capacity) {
    return { errors, result: null };
  }

  const voltageV = convertVoltageToVolts(vRaw.value!, input.voltageUnit);
  const capacityAh = convertCapacityToAh(cRaw.value!, input.capacityUnit);

  if (!(voltageV > 0)) {
    errors.voltage = 'Voltage must be greater than zero.';
    return { errors, result: null };
  }

  // Optional further-parameter validation (only when section open / fields filled)
  let currentA: number | null = null;
  const curRaw = input.current.trim();
  if (curRaw !== '') {
    const p = parsePositive(input.current, 'current');
    if (p.value == null) {
      errors.current = p.error;
    } else {
      currentA = convertCurrentToAmps(p.value, input.currentUnit);
    }
  }

  let cRateInput: number | null = null;
  if (input.cRate.trim() !== '') {
    const p = parsePositive(input.cRate, 'C-rate');
    if (p.value == null) {
      errors.cRate = p.error;
    } else {
      cRateInput = p.value;
    }
  }

  let chargeCurrentA: number | null = null;
  if (input.chargeCurrent.trim() !== '') {
    const p = parsePositive(input.chargeCurrent, 'charging current');
    if (p.value == null) {
      errors.chargeCurrent = p.error;
    } else {
      chargeCurrentA = convertCurrentToAmps(
        p.value,
        input.chargeCurrentUnit
      );
    }
  }

  const initSoc = parsePercentFraction(
    input.initialSoc,
    'Initial SOC',
    input.chargeCurrent.trim() !== ''
  );
  if (initSoc.error) errors.initialSoc = initSoc.error;

  const tgtSoc = parsePercentFraction(
    input.targetSoc,
    'Target SOC',
    input.chargeCurrent.trim() !== ''
  );
  if (tgtSoc.error) errors.targetSoc = tgtSoc.error;

  if (
    initSoc.value != null &&
    tgtSoc.value != null &&
    tgtSoc.value < initSoc.value
  ) {
    errors.targetSoc = 'Target SOC must be ≥ initial SOC.';
  }

  let efficiency: number | null = null;
  if (input.efficiency.trim() !== '' || input.chargeCurrent.trim() !== '') {
    const e = parsePercentFraction(
      input.efficiency === '' ? '100' : input.efficiency,
      'Efficiency',
      true
    );
    if (e.error || e.value == null) {
      errors.efficiency = e.error ?? 'Enter a valid efficiency.';
    } else if (!(e.value > 0) || e.value > 1) {
      errors.efficiency = 'Efficiency must be between 0 and 100%.';
    } else {
      efficiency = e.value;
    }
  }

  let dischargeCurrentA: number | null = null;
  if (input.dischargeCurrent.trim() !== '') {
    const p = parsePositive(input.dischargeCurrent, 'discharge current');
    if (p.value == null) {
      errors.dischargeCurrent = p.error;
    } else {
      dischargeCurrentA = convertCurrentToAmps(
        p.value,
        input.dischargeCurrentUnit
      );
    }
  }

  let depthOfDischarge: number | null = null;
  if (input.depthOfDischarge.trim() !== '') {
    const d = parsePercentFraction(
      input.depthOfDischarge,
      'Depth of discharge',
      true
    );
    if (d.error || d.value == null) {
      errors.depthOfDischarge = d.error;
    } else if (!(d.value > 0)) {
      errors.depthOfDischarge = 'Depth of discharge must be greater than 0%.';
    } else {
      depthOfDischarge = d.value;
    }
  }

  let loadCurrentA: number | null = null;
  if (input.runtimeMode === 'current' && input.loadCurrent.trim() !== '') {
    const p = parsePositive(input.loadCurrent, 'load current');
    if (p.value == null) {
      errors.loadCurrent = p.error;
    } else {
      loadCurrentA = convertCurrentToAmps(p.value, input.loadCurrentUnit);
    }
  }

  let loadPowerW: number | null = null;
  if (input.runtimeMode === 'power' && input.loadPower.trim() !== '') {
    const p = parsePositive(input.loadPower, 'load power');
    if (p.value == null) {
      errors.loadPower = p.error;
    } else {
      loadPowerW = p.value;
    }
  }

  // Soft: still show core energy if optional fields have errors
  const hasBlocking =
    errors.voltage ||
    errors.capacity ||
    (input.otherOpen &&
      (errors.current ||
        errors.cRate ||
        errors.chargeCurrent ||
        errors.initialSoc ||
        errors.targetSoc ||
        errors.efficiency ||
        errors.dischargeCurrent ||
        errors.depthOfDischarge ||
        errors.loadCurrent ||
        errors.loadPower));

  if (hasBlocking && (errors.voltage || errors.capacity)) {
    return { errors, result: null };
  }

  // If optional errors exist, still compute core + valid optionals
  const result = generateBatteryCapacityResult({
    voltageV,
    capacityAh,
    energyUnit: input.energyUnit,
    currentA: errors.current ? null : currentA,
    cRateInput: errors.cRate ? null : cRateInput,
    chargeCurrentA:
      errors.chargeCurrent ||
      errors.initialSoc ||
      errors.targetSoc ||
      errors.efficiency
        ? null
        : chargeCurrentA,
    initialSoc: errors.initialSoc ? null : initSoc.value,
    targetSoc: errors.targetSoc ? null : tgtSoc.value,
    efficiency: errors.efficiency ? null : efficiency,
    dischargeCurrentA: errors.dischargeCurrent
      ? null
      : dischargeCurrentA,
    depthOfDischarge: errors.depthOfDischarge
      ? null
      : depthOfDischarge,
    loadCurrentA: errors.loadCurrent ? null : loadCurrentA,
    loadPowerW: errors.loadPower ? null : loadPowerW,
    runtimeMode: input.runtimeMode,
  });

  if (
    !Number.isFinite(result.storedEnergyWh) ||
    !(result.storedEnergyWh >= 0)
  ) {
    errors.form = 'Unable to calculate with the given values.';
    return { errors, result: null };
  }

  return { errors, result };
}
