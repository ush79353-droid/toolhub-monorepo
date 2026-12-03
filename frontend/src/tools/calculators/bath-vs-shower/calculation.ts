import { formatCurrencyValue } from '@/tools/shared/currency';
import type { SupportedCurrency } from '@/tools/shared/currency';
import {
  BATHTUB_CAPACITY_L,
  CP_KJ_PER_KG_C,
  DISCLAIMER,
  LITERS_PER_US_GAL,
  MODEL_NOTE,
  SHOWERHEAD_LPM,
  WEEKS_PER_YEAR,
  type BathVsShowerResult,
  type ComparisonPeriod,
  type DurationUnit,
  type FlowUnit,
  type HeaterType,
  type TempUnit,
  type UsageResult,
  type VolumeUnit,
} from './types';

export function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function round4(n: number): number {
  return Math.round(n * 10000) / 10000;
}

export function toCelsius(value: number, unit: TempUnit): number {
  return unit === 'C' ? value : ((value - 32) * 5) / 9;
}

export function toMinutes(value: number, unit: DurationUnit): number {
  switch (unit) {
    case 'seconds':
      return value / 60;
    case 'minutes':
      return value;
    case 'hours':
      return value * 60;
  }
}

export function toLitersPerMinute(value: number, unit: FlowUnit): number {
  return unit === 'lpm' ? value : value * LITERS_PER_US_GAL;
}

export function toLiters(value: number, unit: VolumeUnit): number {
  return unit === 'L' ? value : value * LITERS_PER_US_GAL;
}

export function litersToDisplay(liters: number, unit: VolumeUnit): number {
  return unit === 'L' ? liters : liters / LITERS_PER_US_GAL;
}

export function calculateShowerWater(
  flowRateLpm: number,
  durationMinutes: number
): number {
  if (!(flowRateLpm >= 0) || !(durationMinutes >= 0)) {
    throw new Error('Invalid shower water inputs');
  }
  return flowRateLpm * durationMinutes;
}

export function calculateBathWaterDirect(volumeLiters: number): number {
  if (!(volumeLiters >= 0)) throw new Error('Invalid bath volume');
  return volumeLiters;
}

export function calculateBathWaterFromFill(
  capacityLiters: number,
  fillPercent: number
): number {
  if (!(capacityLiters >= 0) || !(fillPercent >= 0) || fillPercent > 100) {
    throw new Error('Invalid bath fill inputs');
  }
  return capacityLiters * (fillPercent / 100);
}

export function calculateThermalEnergyKwh(
  volumeLiters: number,
  useTempC: number,
  inletTempC: number
): number {
  if (!(volumeLiters >= 0)) throw new Error('Invalid volume');
  const dT = Math.max(0, useTempC - inletTempC);
  return (volumeLiters * CP_KJ_PER_KG_C * dT) / 3600;
}

export function calculatePurchasedEnergyKwh(
  thermalKwh: number,
  heaterType: HeaterType,
  efficiencyFraction: number,
  heatPumpCOP: number
): number {
  if (!(thermalKwh >= 0)) throw new Error('Invalid thermal energy');
  if (heaterType === 'heat-pump') {
    if (!(heatPumpCOP > 0)) throw new Error('Invalid COP');
    return thermalKwh / heatPumpCOP;
  }
  if (!(efficiencyFraction > 0) || efficiencyFraction > 1) {
    throw new Error('Invalid heater efficiency');
  }
  return thermalKwh / efficiencyFraction;
}

export function calculateWaterCost(
  volumeLiters: number,
  pricePerM3: number
): number {
  if (!(volumeLiters >= 0) || !(pricePerM3 >= 0)) {
    throw new Error('Invalid water cost inputs');
  }
  return (volumeLiters / 1000) * pricePerM3;
}

export function calculateHeatingCost(
  purchasedKwh: number,
  pricePerKwh: number
): number {
  if (!(purchasedKwh >= 0) || !(pricePerKwh >= 0)) {
    throw new Error('Invalid heating cost inputs');
  }
  return purchasedKwh * pricePerKwh;
}

export function scaleUsage(u: UsageResult, events: number): UsageResult {
  const m = Math.max(0, events);
  return {
    waterLiters: u.waterLiters * m,
    thermalEnergyKwh: u.thermalEnergyKwh * m,
    purchasedEnergyKwh: u.purchasedEnergyKwh * m,
    waterCost: u.waterCost * m,
    heatingCost: u.heatingCost * m,
    totalCost: u.totalCost * m,
    emissionsKg:
      u.emissionsKg == null ? null : u.emissionsKg * m,
  };
}

export function periodEventCounts(
  period: ComparisonPeriod,
  showersPerWeek: number,
  bathsPerWeek: number
): { shower: number; bath: number; label: string } {
  switch (period) {
    case 'per_use':
      return { shower: 1, bath: 1, label: 'per use' };
    case 'week':
      return {
        shower: showersPerWeek,
        bath: bathsPerWeek,
        label: 'weekly (habit frequencies)',
      };
    case 'month':
      return {
        shower: (showersPerWeek * WEEKS_PER_YEAR) / 12,
        bath: (bathsPerWeek * WEEKS_PER_YEAR) / 12,
        label: 'monthly (52/12 weeks)',
      };
    case 'year':
      return {
        shower: showersPerWeek * WEEKS_PER_YEAR,
        bath: bathsPerWeek * WEEKS_PER_YEAR,
        label: 'yearly (×52 weeks)',
      };
  }
}

export function substitutionEventCount(
  period: ComparisonPeriod,
  bathsPerWeek: number
): number {
  switch (period) {
    case 'per_use':
      return 1;
    case 'week':
      return bathsPerWeek;
    case 'month':
      return (bathsPerWeek * WEEKS_PER_YEAR) / 12;
    case 'year':
      return bathsPerWeek * WEEKS_PER_YEAR;
  }
}

function pickWinner(
  a: number,
  b: number,
  eps = 1e-6
): 'shower' | 'bath' | 'tie' {
  if (Math.abs(a - b) <= eps) return 'tie';
  return a < b ? 'shower' : 'bath';
}

export interface EngineInput {
  period: ComparisonPeriod;
  currency: SupportedCurrency;
  flowRateLpm: number;
  durationMinutes: number;
  showerTempC: number;
  showersPerWeek: number;
  bathVolumeL: number;
  bathTempC: number;
  bathsPerWeek: number;
  waterPricePerM3: number;
  inletTempC: number;
  heaterType: HeaterType;
  heaterEfficiencyFraction: number;
  heatPumpCOP: number;
  electricityPricePerKwh: number;
  gasPricePerKwh: number;
  electricEmissionsKgPerKwh: number | null;
  gasEmissionsKgPerKwh: number | null;
}

function buildUsage(
  volumeL: number,
  useTempC: number,
  input: EngineInput
): UsageResult {
  const thermal = calculateThermalEnergyKwh(
    volumeL,
    useTempC,
    input.inletTempC
  );
  const purchased = calculatePurchasedEnergyKwh(
    thermal,
    input.heaterType,
    input.heaterEfficiencyFraction,
    input.heatPumpCOP
  );
  const waterCost = calculateWaterCost(volumeL, input.waterPricePerM3);
  const energyPrice =
    input.heaterType === 'gas'
      ? input.gasPricePerKwh
      : input.electricityPricePerKwh;
  const heatingCost = calculateHeatingCost(purchased, energyPrice);
  const ef =
    input.heaterType === 'gas'
      ? input.gasEmissionsKgPerKwh
      : input.electricEmissionsKgPerKwh;
  return {
    waterLiters: round2(volumeL),
    thermalEnergyKwh: round4(thermal),
    purchasedEnergyKwh: round4(purchased),
    waterCost: round4(waterCost),
    heatingCost: round4(heatingCost),
    totalCost: round4(waterCost + heatingCost),
    emissionsKg: ef == null ? null : round4(purchased * ef),
  };
}

export function buildRecommendations(input: {
  durationMinutes: number;
  flowRateLpm: number;
  bathVolumeL: number;
  showerTempC: number;
  bathTempC: number;
  waterDiffPerUseL: number;
}): string[] {
  const tips: string[] = [];
  if (input.durationMinutes > 10) {
    tips.push(
      'Your shower duration is over 10 minutes—shortening it often cuts water and heating use more than changing fixtures alone.'
    );
  }
  if (input.flowRateLpm >= 12) {
    tips.push(
      'High flow rates use water quickly. A labeled water-saving showerhead (if compatible) can reduce liters per minute.'
    );
  }
  if (input.bathVolumeL >= 150) {
    tips.push(
      'Large bath fills use a lot of water. Lowering fill level reduces volume without changing tub size.'
    );
  }
  if (input.showerTempC > 42 || input.bathTempC > 42) {
    tips.push(
      'Hotter setpoints raise heating energy. Small temperature reductions can trim costs while staying comfortable and safe.'
    );
  }
  if (input.waterDiffPerUseL < 0) {
    tips.push(
      'Under these assumptions the bath uses less water per event than the shower—duration and flow dominate the comparison.'
    );
  }
  if (tips.length === 0) {
    tips.push(
      'Compare equal-frequency substitution savings separately from current habit totals when weekly frequencies differ.'
    );
  }
  return tips;
}

export function calculateBathVsShower(input: EngineInput): BathVsShowerResult {
  const showerL = calculateShowerWater(
    input.flowRateLpm,
    input.durationMinutes
  );
  const bathL = calculateBathWaterDirect(input.bathVolumeL);

  const showerPerUse = buildUsage(showerL, input.showerTempC, input);
  const bathPerUse = buildUsage(bathL, input.bathTempC, input);

  const waterDiff = bathPerUse.waterLiters - showerPerUse.waterLiters;
  const energyDiff =
    bathPerUse.purchasedEnergyKwh - showerPerUse.purchasedEnergyKwh;
  const costDiff = bathPerUse.totalCost - showerPerUse.totalCost;

  const counts = periodEventCounts(
    input.period,
    input.showersPerWeek,
    input.bathsPerWeek
  );
  const showerPeriod = scaleUsage(showerPerUse, counts.shower);
  const bathPeriod = scaleUsage(bathPerUse, counts.bath);

  const subN = substitutionEventCount(input.period, input.bathsPerWeek);
  const substitutionSavings = costDiff * subN;
  const substitutionWaterSavedL = waterDiff * subN;
  const substitutionEnergySavedKwh = energyDiff * subN;

  return {
    showerPerUse,
    bathPerUse,
    waterDiffPerUseL: round2(waterDiff),
    energyDiffPerUseKwh: round4(energyDiff),
    costDiffPerUse: round4(costDiff),
    showerPeriod: {
      ...showerPeriod,
      waterLiters: round2(showerPeriod.waterLiters),
      thermalEnergyKwh: round4(showerPeriod.thermalEnergyKwh),
      purchasedEnergyKwh: round4(showerPeriod.purchasedEnergyKwh),
      waterCost: round4(showerPeriod.waterCost),
      heatingCost: round4(showerPeriod.heatingCost),
      totalCost: round4(showerPeriod.totalCost),
      emissionsKg:
        showerPeriod.emissionsKg == null
          ? null
          : round4(showerPeriod.emissionsKg),
    },
    bathPeriod: {
      ...bathPeriod,
      waterLiters: round2(bathPeriod.waterLiters),
      thermalEnergyKwh: round4(bathPeriod.thermalEnergyKwh),
      purchasedEnergyKwh: round4(bathPeriod.purchasedEnergyKwh),
      waterCost: round4(bathPeriod.waterCost),
      heatingCost: round4(bathPeriod.heatingCost),
      totalCost: round4(bathPeriod.totalCost),
      emissionsKg:
        bathPeriod.emissionsKg == null ? null : round4(bathPeriod.emissionsKg),
    },
    periodLabel: counts.label,
    periodEventsShower: round4(counts.shower),
    periodEventsBath: round4(counts.bath),
    substitutionEvents: round4(subN),
    substitutionSavings: round4(substitutionSavings),
    substitutionWaterSavedL: round2(substitutionWaterSavedL),
    substitutionEnergySavedKwh: round4(substitutionEnergySavedKwh),
    waterWinner: pickWinner(showerPerUse.waterLiters, bathPerUse.waterLiters),
    costWinner: pickWinner(showerPerUse.totalCost, bathPerUse.totalCost),
    recommendations: buildRecommendations({
      durationMinutes: input.durationMinutes,
      flowRateLpm: input.flowRateLpm,
      bathVolumeL: bathL,
      showerTempC: input.showerTempC,
      bathTempC: input.bathTempC,
      waterDiffPerUseL: waterDiff,
    }),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
    currency: input.currency,
  };
}

export function formatMoney(
  amount: number,
  currency: SupportedCurrency
): string {
  return formatCurrencyValue(amount, currency);
}

export function formatResultSummary(
  result: BathVsShowerResult,
  pageUrl: string
): string {
  const c = result.currency;
  return [
    'Bath vs Shower Calculator — Omega Calculators',
    `Shower / use: ${result.showerPerUse.waterLiters} L · ${formatMoney(result.showerPerUse.totalCost, c)}`,
    `Bath / use: ${result.bathPerUse.waterLiters} L · ${formatMoney(result.bathPerUse.totalCost, c)}`,
    `Water difference / use: ${result.waterDiffPerUseL} L (bath − shower)`,
    `Period (${result.periodLabel}): shower ${result.showerPeriod.waterLiters} L / bath ${result.bathPeriod.waterLiters} L`,
    `Equal-frequency substitution (${result.substitutionEvents} events): savings ${formatMoney(result.substitutionSavings, c)}`,
    result.modelNote,
    result.disclaimer,
    pageUrl,
  ].join('\n');
}

export function showerheadPresetLpm(
  type: keyof typeof SHOWERHEAD_LPM | 'custom',
  customLpm: number
): number {
  if (type === 'custom') return customLpm;
  return SHOWERHEAD_LPM[type];
}

export function bathtubPresetCapacityL(
  type: keyof typeof BATHTUB_CAPACITY_L | 'custom',
  customL: number
): number {
  if (type === 'custom') return customL;
  return BATHTUB_CAPACITY_L[type];
}
