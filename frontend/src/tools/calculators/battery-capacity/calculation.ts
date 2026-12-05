/**
 * Battery Capacity — pure engine (no React / HTTP / Mongo).
 * Internal units: V, A, Ah, Wh, hours; SOC/DoD/η as fractions 0–1.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type BatteryCapacityResult,
  type CapacityUnit,
  type CurrentUnit,
  type EnergyUnit,
  type VoltageUnit,
} from './types';

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

export function convertVoltageToVolts(
  value: number,
  unit: VoltageUnit
): number {
  if (unit === 'mV') return value / 1000;
  if (unit === 'kV') return value * 1000;
  return value;
}

export function convertCapacityToAh(
  value: number,
  unit: CapacityUnit
): number {
  return unit === 'mAh' ? value / 1000 : value;
}

export function convertCurrentToAmps(
  value: number,
  unit: CurrentUnit
): number {
  return unit === 'mA' ? value / 1000 : value;
}

export function convertEnergyFromWh(
  wh: number,
  unit: EnergyUnit
): number {
  return unit === 'kWh' ? wh / 1000 : wh;
}

export function calculateStoredEnergy(
  voltageV: number,
  capacityAh: number
): number {
  return clean(voltageV * capacityAh);
}

export function calculateBatteryCapacity(
  energyWh: number,
  voltageV: number
): number {
  if (!(voltageV > 0)) return NaN;
  return clean(energyWh / voltageV);
}

export function calculateMilliampHours(capacityAh: number): number {
  return clean(capacityAh * 1000);
}

export function calculateCRate(
  currentA: number,
  capacityAh: number
): number {
  if (!(capacityAh > 0)) return NaN;
  return clean(currentA / capacityAh);
}

export function calculateDischargeCurrent(
  cRate: number,
  capacityAh: number
): number {
  return clean(cRate * capacityAh);
}

export function calculateChargingCurrent(
  cRate: number,
  capacityAh: number
): number {
  return calculateDischargeCurrent(cRate, capacityAh);
}

/**
 * t = Q × (SOCtarget − SOCinit) / (I × η)
 * SOC and efficiency as fractions 0–1.
 */
export function calculateChargingTime(opts: {
  capacityAh: number;
  initialSoc: number;
  targetSoc: number;
  chargeCurrentA: number;
  efficiency: number;
}): number {
  const {
    capacityAh,
    initialSoc,
    targetSoc,
    chargeCurrentA,
    efficiency,
  } = opts;
  if (!(chargeCurrentA > 0) || !(efficiency > 0)) return NaN;
  const delta = targetSoc - initialSoc;
  if (delta < 0) return NaN;
  return clean((capacityAh * delta) / (chargeCurrentA * efficiency));
}

export function calculateUsableCapacity(
  capacityAh: number,
  depthOfDischarge: number
): number {
  return clean(capacityAh * depthOfDischarge);
}

export function calculateUsableEnergy(
  energyWh: number,
  depthOfDischarge: number
): number {
  return clean(energyWh * depthOfDischarge);
}

export function calculateDischargingTime(
  usableCapacityAh: number,
  dischargeCurrentA: number
): number {
  if (!(dischargeCurrentA > 0)) return NaN;
  return clean(usableCapacityAh / dischargeCurrentA);
}

export function calculateBatteryRuntimeFromCurrent(
  usableCapacityAh: number,
  loadCurrentA: number
): number {
  if (!(loadCurrentA > 0)) return NaN;
  return clean(usableCapacityAh / loadCurrentA);
}

export function calculateBatteryRuntimeFromPower(
  usableEnergyWh: number,
  loadPowerW: number
): number {
  if (!(loadPowerW > 0)) return NaN;
  return clean(usableEnergyWh / loadPowerW);
}

export function formatHoursMinutes(hours: number): string {
  if (!Number.isFinite(hours) || hours < 0) return '—';
  const totalMinutes = Math.round(hours * 60);
  let h = Math.floor(totalMinutes / 60);
  let m = totalMinutes % 60;
  if (m === 60) {
    h += 1;
    m = 0;
  }
  if (h === 0 && m === 0) return '0 min';
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h} h`;
  return `${h} h ${m} min`;
}

export function formatEnergy(wh: number, unit: EnergyUnit): string {
  const v = convertEnergyFromWh(wh, unit);
  if (!Number.isFinite(v)) return '—';
  const s = Number.isInteger(v)
    ? String(v)
    : String(Number(v.toPrecision(8)));
  return `${s} ${unit}`;
}

export function generateBatteryCapacityResult(opts: {
  voltageV: number;
  capacityAh: number;
  energyUnit: EnergyUnit;
  currentA: number | null;
  cRateInput: number | null;
  chargeCurrentA: number | null;
  initialSoc: number | null;
  targetSoc: number | null;
  efficiency: number | null;
  dischargeCurrentA: number | null;
  depthOfDischarge: number | null;
  loadCurrentA: number | null;
  loadPowerW: number | null;
  runtimeMode: 'current' | 'power';
}): BatteryCapacityResult {
  const storedEnergyWh = calculateStoredEnergy(
    opts.voltageV,
    opts.capacityAh
  );
  const displayEnergy = convertEnergyFromWh(
    storedEnergyWh,
    opts.energyUnit
  );
  const displayEnergyText = formatEnergy(storedEnergyWh, opts.energyUnit);

  let cRate: number | null = null;
  if (opts.currentA != null && opts.capacityAh > 0) {
    cRate = calculateCRate(opts.currentA, opts.capacityAh);
  }

  let dischargeCurrentA: number | null = null;
  if (opts.cRateInput != null) {
    dischargeCurrentA = calculateDischargeCurrent(
      opts.cRateInput,
      opts.capacityAh
    );
  }

  let chargingTimeHours: number | null = null;
  let chargingTimeText: string | null = null;
  if (
    opts.chargeCurrentA != null &&
    opts.initialSoc != null &&
    opts.targetSoc != null &&
    opts.efficiency != null
  ) {
    chargingTimeHours = calculateChargingTime({
      capacityAh: opts.capacityAh,
      initialSoc: opts.initialSoc,
      targetSoc: opts.targetSoc,
      chargeCurrentA: opts.chargeCurrentA,
      efficiency: opts.efficiency,
    });
    if (Number.isFinite(chargingTimeHours)) {
      chargingTimeText = formatHoursMinutes(chargingTimeHours);
    } else {
      chargingTimeHours = null;
    }
  }

  const dod = opts.depthOfDischarge ?? 1;
  const usableCapacityAh = calculateUsableCapacity(opts.capacityAh, dod);
  const usableEnergyWh = calculateUsableEnergy(storedEnergyWh, dod);

  let dischargeTimeHours: number | null = null;
  let dischargeTimeText: string | null = null;
  if (opts.dischargeCurrentA != null) {
    dischargeTimeHours = calculateDischargingTime(
      usableCapacityAh,
      opts.dischargeCurrentA
    );
    if (Number.isFinite(dischargeTimeHours)) {
      dischargeTimeText = formatHoursMinutes(dischargeTimeHours);
    } else {
      dischargeTimeHours = null;
    }
  }

  let runtimeHours: number | null = null;
  let runtimeText: string | null = null;
  if (opts.runtimeMode === 'current' && opts.loadCurrentA != null) {
    runtimeHours = calculateBatteryRuntimeFromCurrent(
      usableCapacityAh,
      opts.loadCurrentA
    );
  } else if (opts.runtimeMode === 'power' && opts.loadPowerW != null) {
    runtimeHours = calculateBatteryRuntimeFromPower(
      usableEnergyWh,
      opts.loadPowerW
    );
  }
  if (runtimeHours != null && Number.isFinite(runtimeHours)) {
    runtimeText = formatHoursMinutes(runtimeHours);
  } else {
    runtimeHours = null;
  }

  const lines = [
    `Battery Capacity`,
    `Voltage: ${opts.voltageV} V`,
    `Capacity: ${opts.capacityAh} Ah (${calculateMilliampHours(opts.capacityAh)} mAh)`,
    `Stored energy: ${displayEnergyText}`,
  ];
  if (cRate != null) lines.push(`C-rate: ${cRate}C`);
  if (dischargeCurrentA != null)
    lines.push(`Current from C-rate: ${dischargeCurrentA} A`);
  if (chargingTimeHours != null)
    lines.push(`Charging time: ${chargingTimeText} (${chargingTimeHours} h)`);
  if (dischargeTimeHours != null)
    lines.push(
      `Discharge time: ${dischargeTimeText} (${dischargeTimeHours} h)`
    );
  if (runtimeHours != null)
    lines.push(`Runtime: ${runtimeText} (${runtimeHours} h)`);

  return {
    voltageV: opts.voltageV,
    capacityAh: opts.capacityAh,
    storedEnergyWh,
    displayEnergy,
    energyUnit: opts.energyUnit,
    displayEnergyText,
    cRate,
    dischargeCurrentA,
    chargingTimeHours,
    chargingTimeText,
    dischargeTimeHours,
    dischargeTimeText,
    usableCapacityAh,
    usableEnergyWh,
    runtimeHours,
    runtimeText,
    summaryText: lines.join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: BatteryCapacityResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}
