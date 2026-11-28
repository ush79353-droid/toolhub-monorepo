/**
 * Electricity Cost – Single Usage — pure one-session kWh / cost math.
 * Reuses power conversion + money formatting from electricity-cost.
 */

import {
  convertPower,
  fmt,
  formatMoney,
} from '../electricity-cost/calculation';
import type { SupportedCurrency } from '@/tools/shared/currency';
import {
  COMPARISON_HOURS,
  type ComparisonRow,
  type EnergyUnit,
  type PowerUnit,
  type SingleUsageInput,
  type SingleUsageResult,
  type TimeUnit,
} from './types';

const J_PER_KWH = 3_600_000;

export function convertPowerToWatts(value: number, unit: PowerUnit): number {
  return convertPower(value, unit, 'W');
}

export function convertWattsToPowerUnit(
  watts: number,
  unit: PowerUnit,
): number {
  return convertPower(watts, 'W', unit);
}

export function convertTimeToHours(value: number, unit: TimeUnit): number {
  if (!Number.isFinite(value)) return NaN;
  const toH: Record<TimeUnit, number> = {
    s: 1 / 3600,
    min: 1 / 60,
    h: 1,
    d: 24,
  };
  return value * toH[unit];
}

export function convertHoursToTimeUnit(
  hours: number,
  unit: TimeUnit,
): number {
  if (!Number.isFinite(hours)) return NaN;
  const fromH: Record<TimeUnit, number> = {
    s: 3600,
    min: 60,
    h: 1,
    d: 1 / 24,
  };
  return hours * fromH[unit];
}

export function convertEnergyToKWh(value: number, unit: EnergyUnit): number {
  if (!Number.isFinite(value)) return NaN;
  const toKWh: Record<EnergyUnit, number> = {
    Wh: 0.001,
    kWh: 1,
    MWh: 1000,
    J: 1 / J_PER_KWH,
    kJ: 1000 / J_PER_KWH,
    MJ: 1_000_000 / J_PER_KWH,
  };
  return value * toKWh[unit];
}

export function convertKWhToEnergyUnit(
  kWh: number,
  unit: EnergyUnit,
): number {
  if (!Number.isFinite(kWh)) return NaN;
  const fromKWh: Record<EnergyUnit, number> = {
    Wh: 1000,
    kWh: 1,
    MWh: 0.001,
    J: J_PER_KWH,
    kJ: J_PER_KWH / 1000,
    MJ: J_PER_KWH / 1_000_000,
  };
  return kWh * fromKWh[unit];
}

export function calculateSingleUsageEnergy(
  powerWatts: number,
  durationHours: number,
): number {
  return (powerWatts * durationHours) / 1000;
}

export function calculateSingleUsageCost(
  energyKWh: number,
  ratePerKWh: number,
): number {
  return energyKWh * ratePerKWh;
}

export function calculatePowerFromEnergy(
  energyKWh: number,
  durationHours: number,
): number {
  if (!(durationHours > 0)) return NaN;
  return (1000 * energyKWh) / durationHours;
}

export function calculateTimeFromEnergy(
  energyKWh: number,
  powerWatts: number,
): number {
  if (!(powerWatts > 0)) return NaN;
  return (1000 * energyKWh) / powerWatts;
}

export function calculateEnergyFromCost(
  cost: number,
  ratePerKWh: number,
): number {
  if (!(ratePerKWh > 0)) return NaN;
  return cost / ratePerKWh;
}

export function calculateRateFromCost(
  cost: number,
  energyKWh: number,
): number {
  if (!(energyKWh > 0)) return NaN;
  return cost / energyKWh;
}

export function resolveDurationHours(input: SingleUsageInput): number | null {
  if (input.timeEntry === 'compound') {
    const h = parseOptional(input.hoursPart, true);
    const m = parseOptional(input.minutesPart, true);
    if (h === null && m === null) return null;
    if (h !== null && Number.isNaN(h)) return NaN;
    if (m !== null && Number.isNaN(m)) return NaN;
    const hours = h ?? 0;
    const mins = m ?? 0;
    if (mins >= 60) return NaN;
    return hours + mins / 60;
  }
  const d = parseOptional(input.duration, true);
  if (d === null) return null;
  if (Number.isNaN(d)) return NaN;
  return convertTimeToHours(d, input.durationUnit);
}

export function generateUsageBreakdown(
  powerWatts: number,
  ratePerKWh: number,
): ComparisonRow[] {
  return COMPARISON_HOURS.map((hours) => {
    const energyKWh = calculateSingleUsageEnergy(powerWatts, hours);
    return {
      label:
        hours < 1
          ? `${Math.round(hours * 60)} minutes`
          : hours === 1
            ? '1 hour'
            : `${hours} hours`,
      hours,
      energyKWh,
      cost: calculateSingleUsageCost(energyKWh, ratePerKWh),
    };
  });
}

export function generateCalculationSteps(opts: {
  powerWatts: number;
  durationHours: number;
  energyKWh: number;
  ratePerKWh: number;
  totalCost: number;
  currency: SupportedCurrency;
  mode: SingleUsageInput['mode'];
}): string[] {
  const {
    powerWatts,
    durationHours,
    energyKWh,
    ratePerKWh,
    totalCost,
    currency,
    mode,
  } = opts;
  const steps: string[] = [];
  if (mode === 'cost') {
    steps.push(`Power = ${fmt(powerWatts, 4)} W`);
    steps.push(`Time = ${fmt(durationHours, 6)} hours`);
    steps.push(`Rate = ${formatMoney(ratePerKWh, currency)}/kWh`);
    steps.push(
      `E = P × t / 1000 = ${fmt(powerWatts, 4)} × ${fmt(durationHours, 6)} / 1000 = ${fmt(energyKWh, 6)} kWh`,
    );
    steps.push(
      `C = E × R = ${fmt(energyKWh, 6)} × ${fmt(ratePerKWh, 4)} = ${formatMoney(totalCost, currency)}`,
    );
  } else if (mode === 'power') {
    steps.push(`P = 1000 × E / t = ${fmt(powerWatts, 4)} W`);
  } else if (mode === 'time') {
    steps.push(`t = 1000 × E / P = ${fmt(durationHours, 6)} h`);
  } else if (mode === 'rate') {
    steps.push(`R = C / E = ${fmt(ratePerKWh, 4)} ${currency}/kWh`);
  } else {
    steps.push(`E = C / R = ${fmt(energyKWh, 6)} kWh`);
  }
  return steps;
}

function parseOptional(raw: string, allowZero: boolean): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return NaN;
  if (n < 0) return NaN;
  if (!allowZero && n === 0) return NaN;
  if (n > 1e15) return NaN;
  return n;
}

export function calculateSingleUsage(
  input: SingleUsageInput,
): SingleUsageResult | null {
  const currency = input.currency;
  const warnings: string[] = [
    'Single-session estimate only — not a recurring monthly bill.',
    'Preset wattages are illustrative; use the label rating when available.',
    'Currency labels amounts only; values are not FX-converted.',
  ];

  let powerWatts = 0;
  let durationHours = 0;
  let energyKWh = 0;
  let ratePerKWh = 0;
  let totalCost = 0;

  if (input.mode === 'cost') {
    const p = parseOptional(input.power, false);
    const r = parseOptional(input.rate, true);
    const t = resolveDurationHours(input);
    if (
      p == null ||
      r == null ||
      t == null ||
      Number.isNaN(p) ||
      Number.isNaN(r) ||
      Number.isNaN(t)
    ) {
      return null;
    }
    powerWatts = convertPowerToWatts(p, input.powerUnit);
    durationHours = t;
    ratePerKWh = r;
    energyKWh = calculateSingleUsageEnergy(powerWatts, durationHours);
    totalCost = calculateSingleUsageCost(energyKWh, ratePerKWh);
  } else if (input.mode === 'power') {
    const e = parseOptional(input.energy, false);
    const t = resolveDurationHours(input);
    if (e == null || t == null || Number.isNaN(e) || Number.isNaN(t) || t === 0) {
      return null;
    }
    energyKWh = convertEnergyToKWh(e, input.energyUnit);
    durationHours = t;
    powerWatts = calculatePowerFromEnergy(energyKWh, durationHours);
    if (!Number.isFinite(powerWatts)) return null;
    const r = parseOptional(input.rate, true);
    ratePerKWh = r != null && !Number.isNaN(r) ? r : 0;
    totalCost = calculateSingleUsageCost(energyKWh, ratePerKWh);
  } else if (input.mode === 'time') {
    const e = parseOptional(input.energy, false);
    const p = parseOptional(input.power, false);
    if (e == null || p == null || Number.isNaN(e) || Number.isNaN(p)) {
      return null;
    }
    energyKWh = convertEnergyToKWh(e, input.energyUnit);
    powerWatts = convertPowerToWatts(p, input.powerUnit);
    durationHours = calculateTimeFromEnergy(energyKWh, powerWatts);
    if (!Number.isFinite(durationHours)) return null;
    const r = parseOptional(input.rate, true);
    ratePerKWh = r != null && !Number.isNaN(r) ? r : 0;
    totalCost = calculateSingleUsageCost(energyKWh, ratePerKWh);
  } else if (input.mode === 'rate') {
    const c = parseOptional(input.cost, true);
    const e = parseOptional(input.energy, false);
    if (c == null || e == null || Number.isNaN(c) || Number.isNaN(e)) {
      return null;
    }
    energyKWh = convertEnergyToKWh(e, input.energyUnit);
    totalCost = c;
    ratePerKWh = calculateRateFromCost(c, energyKWh);
    if (!Number.isFinite(ratePerKWh)) return null;
    const p = parseOptional(input.power, true);
    const t = resolveDurationHours(input);
    if (p != null && !Number.isNaN(p)) {
      powerWatts = convertPowerToWatts(p, input.powerUnit);
    }
    if (t != null && !Number.isNaN(t)) durationHours = t;
  } else if (input.mode === 'energy-from-cost') {
    const c = parseOptional(input.cost, true);
    const r = parseOptional(input.rate, false);
    if (c == null || r == null || Number.isNaN(c) || Number.isNaN(r)) {
      return null;
    }
    totalCost = c;
    ratePerKWh = r;
    energyKWh = calculateEnergyFromCost(c, r);
    if (!Number.isFinite(energyKWh)) return null;
  } else {
    return null;
  }

  const comparisons =
    powerWatts > 0 && ratePerKWh >= 0
      ? generateUsageBreakdown(powerWatts, ratePerKWh)
      : [];

  const formulaSteps = generateCalculationSteps({
    powerWatts,
    durationHours,
    energyKWh,
    ratePerKWh,
    totalCost,
    currency,
    mode: input.mode,
  });

  return {
    mode: input.mode,
    currency,
    powerWatts,
    durationHours,
    energyKWh,
    energyWh: convertKWhToEnergyUnit(energyKWh, 'Wh'),
    energyKJ: convertKWhToEnergyUnit(energyKWh, 'kJ'),
    ratePerKWh,
    totalCost,
    comparisons,
    explanation: `Session: ${fmt(energyKWh, 4)} kWh → ${formatMoney(totalCost, currency)} at ${formatMoney(ratePerKWh, currency)}/kWh.`,
    warnings,
    formulaSteps,
  };
}

export { fmt, formatMoney };
