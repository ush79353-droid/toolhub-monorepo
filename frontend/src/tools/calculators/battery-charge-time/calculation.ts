import {
  BATTERY_EFFICIENCY,
  type BatteryChargeTimeResult,
  type BatteryType,
  type CapacityUnit,
  type CurrentUnit,
  type TimeDisplayUnit,
  DISCLAIMER,
  MODEL_NOTE,
} from './types';

export function normalizeCapacityToAh(
  capacity: number,
  unit: CapacityUnit
): number {
  if (!Number.isFinite(capacity) || !(capacity > 0)) {
    throw new Error('Please enter a valid battery capacity.');
  }
  return unit === 'mAh' ? capacity / 1000 : capacity;
}

export function normalizeCurrentToAmps(
  current: number,
  unit: CurrentUnit
): number {
  if (!Number.isFinite(current) || !(current > 0)) {
    throw new Error('Please enter a valid charging current.');
  }
  return unit === 'mA' ? current / 1000 : current;
}

export function calculateRemainingCapacity(
  capacityAh: number,
  stateOfCharge: number
): number {
  if (!Number.isFinite(stateOfCharge) || stateOfCharge < 0 || stateOfCharge > 100) {
    throw new Error('State of charge must be between 0% and 100%.');
  }
  return capacityAh * (1 - stateOfCharge / 100);
}

export function getChargingEfficiency(batteryType: BatteryType): number {
  const e = BATTERY_EFFICIENCY[batteryType];
  if (!(e > 0) || e > 1) {
    throw new Error('Invalid charging efficiency configuration.');
  }
  return e;
}

export function calculateEffectiveCurrent(
  currentA: number,
  efficiency: number
): number {
  if (!(currentA > 0) || !(efficiency > 0)) {
    throw new Error('Invalid effective current inputs.');
  }
  return currentA * efficiency;
}

export function calculateChargingTime(
  remainingCapacityAh: number,
  effectiveCurrentA: number
): number {
  if (!(effectiveCurrentA > 0)) {
    throw new Error('Effective charging current must be greater than zero.');
  }
  if (remainingCapacityAh < 0) {
    throw new Error('Remaining capacity cannot be negative.');
  }
  if (remainingCapacityAh === 0) return 0;
  return remainingCapacityAh / effectiveCurrentA;
}

/** Nearest-minute formatting; rolls 60 minutes into an extra hour. */
export function formatChargingTime(
  hours: number,
  display: TimeDisplayUnit = 'hours-and-minutes'
): string {
  if (!Number.isFinite(hours) || hours < 0) return '—';
  const totalMinutes = Math.round(hours * 60);
  let h = Math.floor(totalMinutes / 60);
  let m = totalMinutes % 60;
  if (m === 60) {
    h += 1;
    m = 0;
  }

  if (display === 'hours') {
    const rounded = Math.round(hours * 1000) / 1000;
    return `${rounded} hour${rounded === 1 ? '' : 's'}`;
  }
  if (display === 'minutes') {
    return `${totalMinutes} minute${totalMinutes === 1 ? '' : 's'}`;
  }
  if (h === 0 && m === 0) return '0 minutes';
  if (h === 0) return `${m} minute${m === 1 ? '' : 's'}`;
  if (m === 0) return `${h} hour${h === 1 ? '' : 's'}`;
  return `${h} hour${h === 1 ? '' : 's'} ${m} minute${m === 1 ? '' : 's'}`;
}

function fmt(n: number, digits = 4): string {
  if (!Number.isFinite(n)) return '—';
  const r = Math.round(n * 10 ** digits) / 10 ** digits;
  return r.toLocaleString('en-US', { maximumFractionDigits: digits });
}

export function calculateBatteryChargeTime(input: {
  batteryCapacity: number;
  capacityUnit: CapacityUnit;
  chargingCurrent: number;
  currentUnit: CurrentUnit;
  stateOfCharge: number;
  batteryType: BatteryType;
  timeDisplayUnit: TimeDisplayUnit;
}): BatteryChargeTimeResult {
  const normalizedCapacityAh = normalizeCapacityToAh(
    input.batteryCapacity,
    input.capacityUnit
  );
  const normalizedCurrentA = normalizeCurrentToAmps(
    input.chargingCurrent,
    input.currentUnit
  );
  const remainingCapacityAh = calculateRemainingCapacity(
    normalizedCapacityAh,
    input.stateOfCharge
  );
  const chargingEfficiency = getChargingEfficiency(input.batteryType);
  const effectiveChargingCurrentA = calculateEffectiveCurrent(
    normalizedCurrentA,
    chargingEfficiency
  );
  const estimatedHours = calculateChargingTime(
    remainingCapacityAh,
    effectiveChargingCurrentA
  );
  const estimatedTotalMinutes = estimatedHours * 60;
  const formattedTime = formatChargingTime(
    estimatedHours,
    input.timeDisplayUnit
  );

  return {
    normalizedCapacityAh,
    normalizedCurrentA,
    remainingCapacityAh,
    chargingEfficiency,
    effectiveChargingCurrentA,
    estimatedHours,
    estimatedTotalMinutes,
    formattedTime,
    primaryLabel: formattedTime,
    secondaryLines: [
      `Battery capacity: ${fmt(normalizedCapacityAh)} Ah`,
      `Current charge: ${fmt(input.stateOfCharge, 2)}%`,
      `Remaining capacity: ${fmt(remainingCapacityAh)} Ah`,
      `Charging current: ${fmt(normalizedCurrentA)} A`,
      `Charging efficiency: ${fmt(chargingEfficiency * 100, 1)}%`,
      `Effective charging current: ${fmt(effectiveChargingCurrentA)} A`,
      `Estimated charging time: ${formattedTime}`,
    ],
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  input: {
    batteryCapacity: string;
    capacityUnit: string;
    chargingCurrent: string;
    currentUnit: string;
    stateOfCharge: string;
    batteryType: string;
  },
  result: BatteryChargeTimeResult,
  pageUrl: string
): string {
  return [
    'Battery Charge Time Calculator — Omega Calculators',
    '',
    `Capacity: ${input.batteryCapacity} ${input.capacityUnit}`,
    `Current: ${input.chargingCurrent} ${input.currentUnit}`,
    `SOC: ${input.stateOfCharge}%`,
    `Battery type: ${input.batteryType}`,
    ...result.secondaryLines,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
