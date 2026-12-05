import {
  calculateAverageCurrent,
  calculateAveragePower,
  calculateBatteryEnergy,
  calculateBatteryLifeFromCurrent,
  calculateBatteryLifeFromPower,
  calculateUsableCapacity,
  convertCapacityToMah,
  convertMahToAh,
  convertTimeToHours,
  generateBatteryLifeResult,
} from './calculation';
import type {
  BatteryLifeInput,
  BatteryLifeResult,
  BlFieldErrors,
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

function parseNonNegative(
  raw: string,
  label: string
): { value: number | null; error?: string } {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    return { value: null, error: `Enter a valid ${label}.` };
  }
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) {
    return { value: null, error: `Enter a valid ${label}.` };
  }
  return { value: n };
}

function parseSafetyPercent(raw: string): {
  value: number | null;
  error?: string;
} {
  const t = raw.trim().replace(/,/g, '').replace(/%/g, '');
  if (t === '') {
    return {
      value: null,
      error: 'Enter a discharge safety between 0 and 100%.',
    };
  }
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0 || n > 100) {
    return {
      value: null,
      error: 'Discharge safety must be between 0 and 100%.',
    };
  }
  return { value: n / 100 };
}

export function evaluateBatteryLife(input: BatteryLifeInput): {
  errors: BlFieldErrors;
  result: BatteryLifeResult | null;
} {
  const errors: BlFieldErrors = {};

  const cap = parsePositive(input.capacity, 'battery capacity');
  if (cap.value == null) errors.capacity = cap.error;

  const safety = parseSafetyPercent(input.dischargeSafety);
  if (safety.value == null) errors.dischargeSafety = safety.error;

  if (errors.capacity || errors.dischargeSafety) {
    return { errors, result: null };
  }

  const capacityMah = convertCapacityToMah(
    cap.value!,
    input.capacityUnit
  );
  const safetyFrac = safety.value!;

  let averageCurrentMa: number | null = null;
  let averagePowerW: number | null = null;
  let usableEnergyWh: number | null = null;
  let lifeHours = NaN;

  if (input.consumptionMode === 'current') {
    if (input.operatingMode === 'continuous') {
      const cur = parsePositive(
        input.deviceCurrentMa,
        'device current draw'
      );
      if (cur.value == null) {
        errors.deviceCurrentMa = cur.error;
        return { errors, result: null };
      }
      averageCurrentMa = cur.value;
      const usable = calculateUsableCapacity(capacityMah, safetyFrac);
      lifeHours = calculateBatteryLifeFromCurrent(usable, averageCurrentMa);
    } else {
      const awakeT = parseNonNegative(input.awakeTime, 'awake time');
      if (awakeT.value == null) errors.awakeTime = awakeT.error;
      const sleepT = parseNonNegative(input.sleepTime, 'sleep time');
      if (sleepT.value == null) errors.sleepTime = sleepT.error;

      const awakeC = parseNonNegative(
        input.awakeCurrentMa,
        'awake current'
      );
      if (awakeC.value == null) errors.awakeCurrentMa = awakeC.error;
      const sleepC = parseNonNegative(
        input.sleepCurrentMa,
        'sleep current'
      );
      if (sleepC.value == null) errors.sleepCurrentMa = sleepC.error;

      if (
        errors.awakeTime ||
        errors.sleepTime ||
        errors.awakeCurrentMa ||
        errors.sleepCurrentMa
      ) {
        return { errors, result: null };
      }

      const awakeH = convertTimeToHours(
        awakeT.value!,
        input.awakeTimeUnit
      );
      const sleepH = convertTimeToHours(
        sleepT.value!,
        input.sleepTimeUnit
      );
      if (!(awakeH + sleepH > 0)) {
        errors.form =
          'Awake and sleep durations cannot both be zero.';
        return { errors, result: null };
      }

      averageCurrentMa = calculateAverageCurrent(
        awakeC.value!,
        awakeH,
        sleepC.value!,
        sleepH
      );
      if (!(averageCurrentMa > 0)) {
        errors.form =
          'Average current must be greater than zero.';
        return { errors, result: null };
      }
      const usable = calculateUsableCapacity(capacityMah, safetyFrac);
      lifeHours = calculateBatteryLifeFromCurrent(
        usable,
        averageCurrentMa
      );
    }
  } else {
    // wattage
    const volt = parsePositive(input.batteryVoltage, 'battery voltage');
    if (volt.value == null) {
      errors.batteryVoltage = volt.error;
      return { errors, result: null };
    }

    const capacityAh = convertMahToAh(capacityMah);
    const energyWh = calculateBatteryEnergy(capacityAh, volt.value);
    usableEnergyWh = calculateUsableCapacity(energyWh, safetyFrac);
    // calculateUsableCapacity works for any positive quantity × (1-safety)

    if (input.operatingMode === 'continuous') {
      const pwr = parsePositive(
        input.devicePowerW,
        'device power consumption'
      );
      if (pwr.value == null) {
        errors.devicePowerW = pwr.error;
        return { errors, result: null };
      }
      averagePowerW = pwr.value;
      lifeHours = calculateBatteryLifeFromPower(
        usableEnergyWh,
        averagePowerW
      );
    } else {
      const awakeT = parseNonNegative(input.awakeTime, 'awake time');
      if (awakeT.value == null) errors.awakeTime = awakeT.error;
      const sleepT = parseNonNegative(input.sleepTime, 'sleep time');
      if (sleepT.value == null) errors.sleepTime = sleepT.error;

      const awakeP = parseNonNegative(input.awakePowerW, 'awake power');
      if (awakeP.value == null) errors.awakePowerW = awakeP.error;
      const sleepP = parseNonNegative(input.sleepPowerW, 'sleep power');
      if (sleepP.value == null) errors.sleepPowerW = sleepP.error;

      if (
        errors.awakeTime ||
        errors.sleepTime ||
        errors.awakePowerW ||
        errors.sleepPowerW
      ) {
        return { errors, result: null };
      }

      const awakeH = convertTimeToHours(
        awakeT.value!,
        input.awakeTimeUnit
      );
      const sleepH = convertTimeToHours(
        sleepT.value!,
        input.sleepTimeUnit
      );
      if (!(awakeH + sleepH > 0)) {
        errors.form =
          'Awake and sleep durations cannot both be zero.';
        return { errors, result: null };
      }

      averagePowerW = calculateAveragePower(
        awakeP.value!,
        awakeH,
        sleepP.value!,
        sleepH
      );
      if (!(averagePowerW > 0)) {
        errors.form = 'Average power must be greater than zero.';
        return { errors, result: null };
      }
      lifeHours = calculateBatteryLifeFromPower(
        usableEnergyWh,
        averagePowerW
      );
    }
  }

  if (!Number.isFinite(lifeHours) || lifeHours < 0) {
    errors.form = 'Unable to calculate battery life with the given values.';
    return { errors, result: null };
  }

  return {
    errors,
    result: generateBatteryLifeResult({
      capacityMah,
      dischargeSafetyFraction: safetyFrac,
      operatingMode: input.operatingMode,
      consumptionMode: input.consumptionMode,
      averageCurrentMa,
      averagePowerW,
      usableEnergyWh,
      lifeHours,
    }),
  };
}
