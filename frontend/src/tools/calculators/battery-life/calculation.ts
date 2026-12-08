/**
 * Battery Life — pure engine (no React / HTTP / Mongo).
 * Internal: mAh, mA, V, Wh, W, hours; safety as fraction.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type BatteryLifeResult,
  type CapacityUnit,
  type ConsumptionMode,
  type OperatingMode,
  type TimeUnit,
} from './types';

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

export function convertCapacityToMah(
  value: number,
  unit: CapacityUnit
): number {
  return unit === 'Ah' ? value * 1000 : value;
}

export function convertMahToAh(mah: number): number {
  return mah / 1000;
}

export function convertTimeToHours(value: number, unit: TimeUnit): number {
  if (unit === 's') return value / 3600;
  if (unit === 'min') return value / 60;
  return value;
}

export function calculateUsableCapacity(
  capacityMah: number,
  dischargeSafetyFraction: number
): number {
  return clean(capacityMah * (1 - dischargeSafetyFraction));
}

export function calculateBatteryEnergy(
  capacityAh: number,
  voltageV: number
): number {
  return clean(capacityAh * voltageV);
}

export function calculateAverageCurrent(
  awakeCurrentMa: number,
  awakeHours: number,
  sleepCurrentMa: number,
  sleepHours: number
): number {
  const total = awakeHours + sleepHours;
  if (!(total > 0)) return NaN;
  return clean(
    (awakeCurrentMa * awakeHours + sleepCurrentMa * sleepHours) / total
  );
}

export function calculateAveragePower(
  awakePowerW: number,
  awakeHours: number,
  sleepPowerW: number,
  sleepHours: number
): number {
  const total = awakeHours + sleepHours;
  if (!(total > 0)) return NaN;
  return clean(
    (awakePowerW * awakeHours + sleepPowerW * sleepHours) / total
  );
}

export function calculateBatteryLifeFromCurrent(
  usableCapacityMah: number,
  averageCurrentMa: number
): number {
  if (!(averageCurrentMa > 0)) return NaN;
  return clean(usableCapacityMah / averageCurrentMa);
}

export function calculateBatteryLifeFromPower(
  usableEnergyWh: number,
  averagePowerW: number
): number {
  if (!(averagePowerW > 0)) return NaN;
  return clean(usableEnergyWh / averagePowerW);
}

export function calculateDeviceCurrentFromPower(
  powerW: number,
  voltageV: number
): number {
  if (!(voltageV > 0)) return NaN;
  return clean(powerW / voltageV);
}

/** Human-readable days / hours / minutes from fractional hours. */
export function formatBatteryLifeResult(hours: number): string {
  if (!Number.isFinite(hours) || hours < 0) return '—';
  if (hours === 0) return '0 minutes';

  const totalMinutes = Math.round(hours * 60);
  if (totalMinutes < 60) {
    return `${totalMinutes} minute${totalMinutes === 1 ? '' : 's'}`;
  }

  let days = Math.floor(hours / 24);
  const remHours = hours - days * 24;
  // Round remaining to nearest minute for display parts
  let remMinutes = Math.round((remHours % 1) * 60);
  let wholeHours = Math.floor(remHours);
  if (remMinutes === 60) {
    wholeHours += 1;
    remMinutes = 0;
  }
  if (wholeHours === 24) {
    days += 1;
    wholeHours = 0;
  }

  const parts: string[] = [];
  if (days > 0) parts.push(`${days} day${days === 1 ? '' : 's'}`);
  if (wholeHours > 0)
    parts.push(`${wholeHours} hour${wholeHours === 1 ? '' : 's'}`);
  if (remMinutes > 0 && days === 0)
    parts.push(`${remMinutes} minute${remMinutes === 1 ? '' : 's'}`);
  // For multi-day, show hours only unless no hours
  if (days > 0 && wholeHours === 0 && remMinutes > 0 && parts.length === 1) {
    parts.push(`${remMinutes} minute${remMinutes === 1 ? '' : 's'}`);
  }
  if (parts.length === 0) {
    const h = Number(hours.toPrecision(6));
    return `${h} hour${h === 1 ? '' : 's'}`;
  }
  return parts.join(', ');
}

export function generateBatteryLifeResult(opts: {
  capacityMah: number;
  dischargeSafetyFraction: number;
  operatingMode: OperatingMode;
  consumptionMode: ConsumptionMode;
  averageCurrentMa: number | null;
  averagePowerW: number | null;
  usableEnergyWh: number | null;
  lifeHours: number;
}): BatteryLifeResult {
  const usableCapacityMah = calculateUsableCapacity(
    opts.capacityMah,
    opts.dischargeSafetyFraction
  );
  const safetyPct = clean(opts.dischargeSafetyFraction * 100);
  const lifeFormatted = formatBatteryLifeResult(opts.lifeHours);

  const modeLabel =
    opts.operatingMode === 'continuous'
      ? 'no sleep mode'
      : 'awake/sleep modes';
  const consLabel =
    opts.consumptionMode === 'current' ? 'current draw' : 'wattage rating';

  let explanation: string;
  if (opts.consumptionMode === 'current' && opts.averageCurrentMa != null) {
    explanation = `Usable ${usableCapacityMah} mAh ÷ average ${opts.averageCurrentMa} mA (${modeLabel}) ≈ ${lifeFormatted}.`;
  } else if (
    opts.consumptionMode === 'wattage' &&
    opts.averagePowerW != null &&
    opts.usableEnergyWh != null
  ) {
    explanation = `Usable ${opts.usableEnergyWh} Wh ÷ average ${opts.averagePowerW} W (${modeLabel}) ≈ ${lifeFormatted}.`;
  } else {
    explanation = `Estimated battery life: ${lifeFormatted}.`;
  }

  const lines = [
    `Battery Life Calculator`,
    `Capacity: ${opts.capacityMah} mAh`,
    `Discharge safety: ${safetyPct}%`,
    `Usable capacity: ${usableCapacityMah} mAh`,
    `Mode: ${modeLabel} · ${consLabel}`,
  ];
  if (opts.averageCurrentMa != null)
    lines.push(`Average current: ${opts.averageCurrentMa} mA`);
  if (opts.averagePowerW != null)
    lines.push(`Average power: ${opts.averagePowerW} W`);
  if (opts.usableEnergyWh != null)
    lines.push(`Usable energy: ${opts.usableEnergyWh} Wh`);
  lines.push(`Estimated life: ${lifeFormatted} (${opts.lifeHours} h)`);

  return {
    capacityMah: opts.capacityMah,
    usableCapacityMah,
    dischargeSafetyPercent: safetyPct,
    operatingMode: opts.operatingMode,
    consumptionMode: opts.consumptionMode,
    averageCurrentMa: opts.averageCurrentMa,
    averagePowerW: opts.averagePowerW,
    usableEnergyWh: opts.usableEnergyWh,
    lifeHours: opts.lifeHours,
    lifeFormatted,
    explanation,
    summaryText: lines.join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: BatteryLifeResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}
