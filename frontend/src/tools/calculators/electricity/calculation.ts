/**
 * Electricity cost — effective power, kWh periods, and tariff costs.
 */

import { formatCurrencyValue } from '@/tools/shared/currency';
import type { SupportedCurrency } from '@/tools/shared/currency';
import {
  APPLIANCE_BY_ID,
  DAYS_PER_MONTH,
  DAYS_PER_YEAR,
  DISCLAIMER,
  MODEL_NOTE,
  type ApplianceId,
  type ElectricityApplianceRow,
  type ElectricityCostBreakdown,
  type ElectricityInput,
  type ElectricityResult,
  type PowerUnit,
  type UsagePeriod,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

const POWER_TO_W: Record<PowerUnit, number> = {
  W: 1,
  kW: 1000,
  mW: 0.001,
};

export function convertPowerToWatts(value: number, unit: PowerUnit): number {
  return value * POWER_TO_W[unit];
}

export function convertWattsToUnit(watts: number, unit: PowerUnit): number {
  return watts / POWER_TO_W[unit];
}

export function convertWattsToKilowatts(watts: number): number {
  return watts / 1000;
}

export function convertKilowattsToWatts(kw: number): number {
  return kw * 1000;
}

/** 1 BTU ≈ 0.000293071 kWh */
export function convertBtuToKwh(btu: number): number {
  return btu * 0.000293071;
}

/** 1 mechanical hp = 745.7 W */
export function convertHorsepowerToWatts(
  hp: number,
  kind: 'mechanical' | 'metric' = 'mechanical',
): number {
  return hp * (kind === 'metric' ? 735.5 : 745.7);
}

/** 1 ton of refrigeration ≈ 3517 W */
export function convertTonsToWatts(tons: number): number {
  return tons * 3517;
}

export function convertUsageToDailyHours(
  amount: number,
  period: UsagePeriod,
): number {
  switch (period) {
    case 'hours-per-day':
      return amount;
    case 'minutes-per-day':
      return amount / 60;
    case 'hours-per-week':
      return amount / 7;
    case 'hours-per-month':
      return amount / DAYS_PER_MONTH;
    case 'hours-per-year':
      return amount / DAYS_PER_YEAR;
    default: {
      const _exhaustive: never = period;
      throw new Error(`Unsupported period: ${_exhaustive}`);
    }
  }
}

export function calculateEffectivePower(
  ratedPowerW: number,
  usagePercent: number,
): number {
  return (ratedPowerW * usagePercent) / 100;
}

export function calculateDailyConsumption(
  effectivePowerW: number,
  hoursPerDay: number,
): number {
  return (effectivePowerW * hoursPerDay) / 1000;
}

export function calculateWeeklyConsumption(dailyKwh: number): number {
  return dailyKwh * 7;
}

export function calculateMonthlyConsumption(dailyKwh: number): number {
  return dailyKwh * DAYS_PER_MONTH;
}

export function calculateAnnualConsumption(dailyKwh: number): number {
  return dailyKwh * DAYS_PER_YEAR;
}

export function formatEnergyConsumption(kwh: number): string {
  if (!Number.isFinite(kwh)) return '—';
  if (Math.abs(kwh) >= 1000) return kwh.toLocaleString(undefined, { maximumFractionDigits: 2 });
  if (Math.abs(kwh) >= 10) return kwh.toFixed(2);
  return Number(kwh.toPrecision(4)).toString();
}

export function formatElectricityCost(
  amount: number,
  currency: SupportedCurrency,
): string {
  return formatCurrencyValue(amount, currency);
}

export function formatPowerValue(watts: number): string {
  if (!Number.isFinite(watts)) return '—';
  if (watts >= 1000) return `${formatEnergyConsumption(watts / 1000)} kW`;
  if (watts < 1) return `${formatEnergyConsumption(watts * 1000)} mW`;
  return `${formatEnergyConsumption(watts)} W`;
}

export function applianceLabel(
  applianceId: ApplianceId,
  customName?: string,
): string {
  if (applianceId === 'custom') {
    const name = customName?.trim();
    return name || 'Custom appliance';
  }
  return APPLIANCE_BY_ID[applianceId].label;
}

export function calculateElectricityCost(args: {
  applianceLabel: string;
  power: number;
  powerUnit: PowerUnit;
  usagePercent: number;
  usageAmount: number;
  usagePeriod: UsagePeriod;
  pricePerKwh: number;
  currency: SupportedCurrency;
}): ElectricityCostBreakdown {
  const ratedPowerW = convertPowerToWatts(args.power, args.powerUnit);
  if (!(ratedPowerW > 0)) {
    throw new Error('Appliance power must be greater than zero.');
  }
  if (!(args.usagePercent >= 0) || args.usagePercent > 100) {
    throw new Error('Usage percentage must be between 0 and 100.');
  }
  if (!(args.usageAmount >= 0)) {
    throw new Error('Operating time cannot be negative.');
  }
  if (!(args.pricePerKwh >= 0)) {
    throw new Error('Electricity price cannot be negative.');
  }

  const effectivePowerW = calculateEffectivePower(
    ratedPowerW,
    args.usagePercent,
  );
  const hoursPerDay = convertUsageToDailyHours(
    args.usageAmount,
    args.usagePeriod,
  );
  if (!Number.isFinite(hoursPerDay) || hoursPerDay < 0) {
    throw new Error('Unable to convert usage time.');
  }
  if (hoursPerDay > 24 + 1e-9) {
    throw new Error(
      'Usage averages more than 24 hours per day. Check the time period.',
    );
  }

  const dailyKwh = calculateDailyConsumption(effectivePowerW, hoursPerDay);
  const weeklyKwh = calculateWeeklyConsumption(dailyKwh);
  const monthlyKwh = calculateMonthlyConsumption(dailyKwh);
  const annualKwh = calculateAnnualConsumption(dailyKwh);

  const dailyCost = dailyKwh * args.pricePerKwh;
  const weeklyCost = weeklyKwh * args.pricePerKwh;
  const monthlyCost = monthlyKwh * args.pricePerKwh;
  const annualCost = annualKwh * args.pricePerKwh;

  for (const n of [
    dailyKwh,
    weeklyKwh,
    monthlyKwh,
    annualKwh,
    dailyCost,
    weeklyCost,
    monthlyCost,
    annualCost,
  ]) {
    if (!Number.isFinite(n)) {
      throw new Error('Calculation produced a non-finite result.');
    }
  }

  const formulaText = [
    `Effective power: ${ratedPowerW} × ${args.usagePercent} / 100 = ${effectivePowerW} W`,
    `Daily energy: ${effectivePowerW} × ${hoursPerDay} / 1000 = ${dailyKwh} kWh`,
    `Daily cost: ${dailyKwh} × ${args.pricePerKwh} = ${dailyCost}`,
    `Monthly (×${DAYS_PER_MONTH}): ${monthlyKwh} kWh → ${monthlyCost}`,
    `Annual (×${DAYS_PER_YEAR}): ${annualKwh} kWh → ${annualCost}`,
  ].join('\n');

  return {
    applianceLabel: args.applianceLabel,
    ratedPowerW,
    effectivePowerW,
    usagePercent: args.usagePercent,
    hoursPerDay,
    pricePerKwh: args.pricePerKwh,
    dailyKwh,
    weeklyKwh,
    monthlyKwh,
    annualKwh,
    dailyCost,
    weeklyCost,
    monthlyCost,
    annualCost,
    formulaText,
  };
}

function sumField(
  items: ElectricityCostBreakdown[],
  key: keyof Pick<
    ElectricityCostBreakdown,
    | 'dailyKwh'
    | 'weeklyKwh'
    | 'monthlyKwh'
    | 'annualKwh'
    | 'dailyCost'
    | 'weeklyCost'
    | 'monthlyCost'
    | 'annualCost'
  >,
): number {
  return items.reduce((acc, item) => acc + item[key], 0);
}

export function buildElectricityResult(
  items: ElectricityCostBreakdown[],
  currency: SupportedCurrency,
  mode: 'basic' | 'multi',
): ElectricityResult {
  const totals = {
    dailyKwh: sumField(items, 'dailyKwh'),
    weeklyKwh: sumField(items, 'weeklyKwh'),
    monthlyKwh: sumField(items, 'monthlyKwh'),
    annualKwh: sumField(items, 'annualKwh'),
    dailyCost: sumField(items, 'dailyCost'),
    weeklyCost: sumField(items, 'weeklyCost'),
    monthlyCost: sumField(items, 'monthlyCost'),
    annualCost: sumField(items, 'annualCost'),
  };

  const primary = items[0];
  const summaryText =
    items.length === 1 && primary
      ? `${primary.applianceLabel}: ${formatEnergyConsumption(primary.monthlyKwh)} kWh/mo · ${formatElectricityCost(primary.monthlyCost, currency)}/mo`
      : `${items.length} appliances: ${formatEnergyConsumption(totals.monthlyKwh)} kWh/mo · ${formatElectricityCost(totals.monthlyCost, currency)}/mo`;

  return {
    mode,
    currency,
    items,
    totals,
    assumptionsNote: `Month = ${DAYS_PER_MONTH} days; year = ${DAYS_PER_YEAR} days.`,
    summaryText,
  };
}

export function calculateFromBasicInput(
  input: ElectricityInput,
  parsed: {
    power: number;
    usagePercent: number;
    usageAmount: number;
    pricePerKwh: number;
  },
): ElectricityResult {
  const item = calculateElectricityCost({
    applianceLabel: applianceLabel(input.applianceId),
    power: parsed.power,
    powerUnit: input.powerUnit,
    usagePercent: parsed.usagePercent,
    usageAmount: parsed.usageAmount,
    usagePeriod: input.usagePeriod,
    pricePerKwh: parsed.pricePerKwh,
    currency: input.currency,
  });
  return buildElectricityResult([item], input.currency, 'basic');
}

export function calculateFromMultiRows(
  rows: ElectricityApplianceRow[],
  currency: SupportedCurrency,
  parsedRows: Array<{
    power: number;
    usagePercent: number;
    usageAmount: number;
    pricePerKwh: number;
  }>,
): ElectricityResult {
  const items = rows.map((row, i) => {
    const p = parsedRows[i]!;
    return calculateElectricityCost({
      applianceLabel: applianceLabel(row.applianceId, row.customName),
      power: p.power,
      powerUnit: row.powerUnit,
      usagePercent: p.usagePercent,
      usageAmount: p.usageAmount,
      usagePeriod: row.usagePeriod,
      pricePerKwh: p.pricePerKwh,
      currency,
    });
  });
  return buildElectricityResult(items, currency, 'multi');
}

export function formatResultSummary(
  result: ElectricityResult,
  pageUrl: string,
): string {
  const lines = [
    'Electricity Calculator',
    result.assumptionsNote,
    ...result.items.map(
      (item) =>
        `${item.applianceLabel}: ${formatEnergyConsumption(item.dailyKwh)} kWh/day · ${formatElectricityCost(item.monthlyCost, result.currency)}/mo`,
    ),
    `Total monthly: ${formatEnergyConsumption(result.totals.monthlyKwh)} kWh · ${formatElectricityCost(result.totals.monthlyCost, result.currency)}`,
    pageUrl,
  ];
  return lines.join('\n');
}
