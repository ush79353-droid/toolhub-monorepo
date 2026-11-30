/**
 * Appliance wattage / kWh / cost — pure functions.
 * E_day = P_W × Q × H × D / 1000
 * E_month = E_day × N_days
 * C_month = E_month × R
 * Average calendar-day kWh = Σ E_month / N_billing
 */

import {
  getCurrencyFractionDigits,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import type {
  ApplianceEnergyResult,
  ApplianceWattageResult,
  PowerUnit,
} from './types';

export function convertWattsToKilowatts(watts: number): number {
  return watts / 1000;
}

export function convertKilowattsToWatts(kW: number): number {
  return kW * 1000;
}

export function toWatts(power: number, unit: PowerUnit): number {
  return unit === 'kW' ? convertKilowattsToWatts(power) : power;
}

export function normalizeHoursPerDay(
  hours: number,
  minutes: number,
): number {
  return hours + minutes / 60;
}

/**
 * Active daily energy (kWh) for one appliance line.
 * Does not include standby.
 */
export function calculateDailyEnergy(args: {
  powerWatts: number;
  quantity: number;
  hoursPerDay: number;
  dutyCycleFraction: number;
}): number {
  const { powerWatts, quantity, hoursPerDay, dutyCycleFraction } = args;
  return (
    (powerWatts * quantity * hoursPerDay * dutyCycleFraction) / 1000
  );
}

/**
 * Standby energy for hours not in active operation, capped so
 * activeHours + standbyHours ≤ 24.
 */
export function calculateStandbyConsumption(args: {
  standbyWatts: number;
  quantity: number;
  activeHoursPerDay: number;
  dutyCycleFraction: number;
}): number {
  const activeOn =
    args.activeHoursPerDay * Math.max(0, Math.min(1, args.dutyCycleFraction));
  const standbyHours = Math.max(0, 24 - activeOn);
  return (args.standbyWatts * args.quantity * standbyHours) / 1000;
}

export function calculateMonthlyEnergy(
  dailyKWh: number,
  daysPerMonth: number,
): number {
  return dailyKWh * daysPerMonth;
}

export function calculateAnnualEnergy(monthlyKWh: number): number {
  return monthlyKWh * 12;
}

export function calculateApplianceCost(
  monthlyKWh: number,
  pricePerKWh: number,
): number {
  return monthlyKWh * pricePerKWh;
}

export function fmt(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return '—';
  const rounded = Number(n.toFixed(digits));
  if (Object.is(rounded, -0) || rounded === 0) return '0';
  return String(rounded);
}

export function formatEnergy(kWh: number, digits = 2): string {
  return `${fmt(kWh, digits)} kWh`;
}

export function formatMoney(
  amount: number,
  currency: SupportedCurrency,
): string {
  const digits = Math.max(2, getCurrencyFractionDigits(currency));
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    }).format(amount);
  } catch {
    return `${amount.toFixed(digits)} ${currency}`;
  }
}

export function calculateApplianceLine(args: {
  id: string;
  name: string;
  powerWatts: number;
  quantity: number;
  hoursPerDay: number;
  daysPerMonth: number;
  dutyCyclePercent: number;
  standbyWatts: number;
  useStandby: boolean;
  pricePerKWh: number;
}): ApplianceEnergyResult {
  const duty = Math.max(0, Math.min(100, args.dutyCyclePercent)) / 100;
  let daily = calculateDailyEnergy({
    powerWatts: args.powerWatts,
    quantity: args.quantity,
    hoursPerDay: args.hoursPerDay,
    dutyCycleFraction: duty,
  });
  if (args.useStandby && args.standbyWatts > 0) {
    daily += calculateStandbyConsumption({
      standbyWatts: args.standbyWatts,
      quantity: args.quantity,
      activeHoursPerDay: args.hoursPerDay,
      dutyCycleFraction: duty,
    });
  }
  const monthlyKWh = calculateMonthlyEnergy(daily, args.daysPerMonth);
  const annualKWh = calculateAnnualEnergy(monthlyKWh);
  const monthlyCost = calculateApplianceCost(monthlyKWh, args.pricePerKWh);
  return {
    applianceId: args.id,
    name: args.name,
    powerWatts: args.powerWatts,
    quantity: args.quantity,
    hoursPerDay: args.hoursPerDay,
    daysPerMonth: args.daysPerMonth,
    dutyCyclePercent: args.dutyCyclePercent,
    runningWatts: args.powerWatts * args.quantity,
    dailyKWh: daily,
    monthlyKWh,
    annualKWh,
    monthlyCost,
  };
}

export function calculateHouseholdEnergy(
  lines: ApplianceEnergyResult[],
): number {
  return lines.reduce((s, a) => s + a.monthlyKWh, 0);
}

export function calculateHouseholdCost(
  monthlyKWh: number,
  pricePerKWh: number,
  fixedMonthlyCharges: number,
): { energyCost: number; totalCost: number } {
  const energyCost = monthlyKWh * pricePerKWh;
  return {
    energyCost,
    totalCost: energyCost + Math.max(0, fixedMonthlyCharges),
  };
}

export function calculateApplianceWattage(args: {
  lines: Omit<
    Parameters<typeof calculateApplianceLine>[0],
    'pricePerKWh'
  >[];
  pricePerKWh: number;
  billingDays: number;
  fixedMonthlyCharges: number;
  currency: SupportedCurrency;
}): ApplianceWattageResult {
  const applianceResults = args.lines.map((line) =>
    calculateApplianceLine({ ...line, pricePerKWh: args.pricePerKWh }),
  );

  const monthlyKWh = calculateHouseholdEnergy(applianceResults);
  const annualKWh = calculateAnnualEnergy(monthlyKWh);
  const billingDays = Math.max(1, args.billingDays);
  const averageDailyKWh = monthlyKWh / billingDays;
  const costs = calculateHouseholdCost(
    monthlyKWh,
    args.pricePerKWh,
    args.fixedMonthlyCharges,
  );
  const totalRunningWatts = applianceResults.reduce(
    (s, a) => s + a.runningWatts,
    0,
  );

  let highest: ApplianceEnergyResult | null = null;
  for (const a of applianceResults) {
    if (!highest || a.monthlyKWh > highest.monthlyKWh) highest = a;
  }

  const warnings: string[] = [
    'Estimates use entered wattage × time × duty cycle — not a utility meter reading.',
    'Flat ¢/kWh tariffs may omit tiers, taxes, demand charges, and fees on a real bill.',
  ];
  if (args.fixedMonthlyCharges > 0) {
    warnings.push(
      'Fixed monthly charges are shown separately from energy-only cost.',
    );
  }

  const formulaSteps = [
    'E_day = P_W × Q × H × (duty/100) / 1000',
    'E_month = E_day × days_used',
    'Average calendar-day kWh = Σ E_month / billing_days',
    'E_year = 12 × E_month (same monthly pattern assumed)',
    `Total monthly energy ≈ ${fmt(monthlyKWh, 2)} kWh`,
  ];

  return {
    applianceResults,
    totalRunningWatts,
    averageDailyKWh,
    monthlyKWh,
    annualKWh,
    monthlyEnergyCost: costs.energyCost,
    fixedMonthlyCharges: Math.max(0, args.fixedMonthlyCharges),
    monthlyTotalCost: costs.totalCost,
    dailyEnergyCost: costs.energyCost / billingDays,
    annualEnergyCost: costs.energyCost * 12,
    highestConsumerId: highest?.applianceId ?? null,
    highestConsumerName: highest?.name ?? null,
    activeCount: applianceResults.length,
    currency: args.currency,
    pricePerKWh: args.pricePerKWh,
    billingDays,
    explanation: `${applianceResults.length} appliance(s): ≈ ${formatEnergy(monthlyKWh)} / month → energy cost ${formatMoney(costs.energyCost, args.currency)} at ${fmt(args.pricePerKWh, 4)} / kWh.`,
    warnings,
    formulaSteps,
  };
}
