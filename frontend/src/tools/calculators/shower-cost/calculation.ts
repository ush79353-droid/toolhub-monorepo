/**
 * Shower Cost — pure engine (no React / I/O).
 * Thermal model mirrors bath-vs-shower: E_thermal = V×c×ΔT/3600 kWh.
 */

import {
  formatCurrencyValue,
  type SupportedCurrency,
} from '@/tools/shared/currency';

import {
  CP_KJ_PER_KG_C,
  DAYS_PER_AVG_MONTH,
  DAYS_PER_AVG_YEAR,
  DISCLAIMER,
  DURATION_COMPARE_MINUTES,
  LITERS_PER_M3,
  LITERS_PER_US_GAL,
  MODEL_NOTE,
  type DurationRow,
  type DurationUnit,
  type FlowUnit,
  type FrequencyUnit,
  type HeaterType,
  type ShowerCostResult,
  type TempUnit,
  type WaterPriceUnit,
} from './types';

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
  switch (unit) {
    case 'L/min':
      return value;
    case 'gal/min':
      return value * LITERS_PER_US_GAL;
    case 'L/h':
      return value / 60;
    case 'gal/h':
      return (value * LITERS_PER_US_GAL) / 60;
  }
}

export function fromLitersPerMinute(lpm: number, unit: FlowUnit): number {
  switch (unit) {
    case 'L/min':
      return lpm;
    case 'gal/min':
      return lpm / LITERS_PER_US_GAL;
    case 'L/h':
      return lpm * 60;
    case 'gal/h':
      return (lpm * 60) / LITERS_PER_US_GAL;
  }
}

export function toCelsius(value: number, unit: TempUnit): number {
  return unit === 'C' ? value : ((value - 32) * 5) / 9;
}

/** Average showers per calendar day. */
export function normalizeShowerFrequency(
  showers: number,
  unit: FrequencyUnit
): number {
  switch (unit) {
    case 'day':
      return showers;
    case 'week':
      return showers / 7;
    case 'month':
      return showers / DAYS_PER_AVG_MONTH;
  }
}

/** Price → currency per liter. */
export function normalizeWaterPrice(
  price: number,
  unit: WaterPriceUnit
): number {
  switch (unit) {
    case 'per_L':
      return price;
    case 'per_m3':
      return price / LITERS_PER_M3;
    case 'per_gal':
      return price / LITERS_PER_US_GAL;
    case 'per_1000_gal':
      return price / (1000 * LITERS_PER_US_GAL);
  }
}

export function calculateWaterPerShower(
  flowLpm: number,
  durationMinutes: number
): number {
  return flowLpm * durationMinutes;
}

export function calculateDailyHouseholdWater(
  waterPerShowerL: number,
  people: number,
  showersPerPersonPerDay: number
): number {
  return waterPerShowerL * people * showersPerPersonPerDay;
}

export function calculateThermalEnergyKwh(
  volumeLiters: number,
  showerTempC: number,
  inletTempC: number
): number {
  const dT = Math.max(0, showerTempC - inletTempC);
  return (volumeLiters * CP_KJ_PER_KG_C * dT) / 3600;
}

export function calculatePurchasedEnergyKwh(
  thermalKwh: number,
  heaterType: HeaterType,
  efficiencyFraction: number,
  heatPumpCOP: number
): number {
  if (heaterType === 'heat-pump') {
    if (!(heatPumpCOP > 0)) throw new Error('Invalid COP');
    return thermalKwh / heatPumpCOP;
  }
  if (!(efficiencyFraction > 0)) throw new Error('Invalid efficiency');
  return thermalKwh / efficiencyFraction;
}

export function calculateWaterSupplyCost(
  volumeLiters: number,
  pricePerLiter: number
): number {
  return volumeLiters * pricePerLiter;
}

export function calculateWastewaterCost(
  volumeLiters: number,
  pricePerLiter: number
): number {
  return volumeLiters * pricePerLiter;
}

export function calculateEnergyCost(
  purchasedKwh: number,
  pricePerKwh: number
): number {
  return purchasedKwh * pricePerKwh;
}

export function calculateCostPerShower(
  water: number,
  wastewater: number,
  energy: number
): number {
  return water + wastewater + energy;
}

export function calculateWaterSavings(
  currentL: number,
  alternativeL: number
): number {
  return currentL - alternativeL;
}

export function calculatePercentWaterReduction(
  savedL: number,
  currentL: number
): number | null {
  if (!(currentL > 0)) return null;
  return (savedL / currentL) * 100;
}

export function generateDurationTable(
  flowLpm: number,
  costPerLiterWater: number,
  costPerLiterWw: number,
  energyPricePerKwh: number,
  heaterType: HeaterType,
  efficiencyFraction: number,
  heatPumpCOP: number,
  inletC: number,
  showerC: number
): DurationRow[] {
  return DURATION_COMPARE_MINUTES.map((minutes) => {
    const waterLiters = calculateWaterPerShower(flowLpm, minutes);
    const thermal = calculateThermalEnergyKwh(waterLiters, showerC, inletC);
    const purchased = calculatePurchasedEnergyKwh(
      thermal,
      heaterType,
      efficiencyFraction,
      heatPumpCOP
    );
    const cost = calculateCostPerShower(
      calculateWaterSupplyCost(waterLiters, costPerLiterWater),
      calculateWastewaterCost(waterLiters, costPerLiterWw),
      calculateEnergyCost(purchased, energyPricePerKwh)
    );
    return { minutes, waterLiters, cost };
  });
}

export interface ShowerCostCalcParams {
  people: number;
  durationMinutes: number;
  showersPerPersonPerDay: number;
  flowLpm: number;
  waterPricePerL: number;
  wastewaterPricePerL: number;
  energyPricePerKwh: number;
  heaterType: HeaterType;
  efficiencyFraction: number;
  heatPumpCOP: number;
  inletC: number;
  showerC: number;
  currency: SupportedCurrency;
  compareEnabled: boolean;
  altDurationMinutes: number;
  altShowersPerPersonPerDay: number;
  altFlowLpm: number;
}

function showerBundle(
  waterL: number,
  waterPricePerL: number,
  wwPricePerL: number,
  energyPricePerKwh: number,
  heaterType: HeaterType,
  efficiencyFraction: number,
  heatPumpCOP: number,
  inletC: number,
  showerC: number
) {
  const thermal = calculateThermalEnergyKwh(waterL, showerC, inletC);
  const purchased = calculatePurchasedEnergyKwh(
    thermal,
    heaterType,
    efficiencyFraction,
    heatPumpCOP
  );
  const waterSupplyCostPerShower = calculateWaterSupplyCost(
    waterL,
    waterPricePerL
  );
  const wastewaterCostPerShower = calculateWastewaterCost(waterL, wwPricePerL);
  const energyCostPerShower = calculateEnergyCost(
    purchased,
    energyPricePerKwh
  );
  const totalCostPerShower = calculateCostPerShower(
    waterSupplyCostPerShower,
    wastewaterCostPerShower,
    energyCostPerShower
  );
  return {
    heatingEnergyKWh: purchased,
    waterSupplyCostPerShower,
    wastewaterCostPerShower,
    energyCostPerShower,
    totalCostPerShower,
  };
}

export function calculateShowerCost(
  params: ShowerCostCalcParams
): ShowerCostResult {
  const waterPerShowerLiters = calculateWaterPerShower(
    params.flowLpm,
    params.durationMinutes
  );
  const dailyWaterLiters = calculateDailyHouseholdWater(
    waterPerShowerLiters,
    params.people,
    params.showersPerPersonPerDay
  );
  const weeklyWaterLiters = dailyWaterLiters * 7;
  const annualWaterLiters = dailyWaterLiters * DAYS_PER_AVG_YEAR;
  const monthlyWaterLiters = dailyWaterLiters * DAYS_PER_AVG_MONTH;

  const primary = showerBundle(
    waterPerShowerLiters,
    params.waterPricePerL,
    params.wastewaterPricePerL,
    params.energyPricePerKwh,
    params.heaterType,
    params.efficiencyFraction,
    params.heatPumpCOP,
    params.inletC,
    params.showerC
  );

  const dailyHouseholdCost =
    primary.totalCostPerShower *
    params.people *
    params.showersPerPersonPerDay;
  const weeklyHouseholdCost = dailyHouseholdCost * 7;
  const annualHouseholdCost = dailyHouseholdCost * DAYS_PER_AVG_YEAR;
  const monthlyHouseholdCost = dailyHouseholdCost * DAYS_PER_AVG_MONTH;

  let waterSavedPerShowerLiters: number | null = null;
  let waterSavedDailyLiters: number | null = null;
  let waterSavedMonthlyLiters: number | null = null;
  let waterSavedAnnualLiters: number | null = null;
  let costSavedDaily: number | null = null;
  let costSavedAnnual: number | null = null;
  let percentWaterReduction: number | null = null;
  let alternativeUsesMore = false;

  if (params.compareEnabled) {
    const altWater = calculateWaterPerShower(
      params.altFlowLpm,
      params.altDurationMinutes
    );
    const altDaily = calculateDailyHouseholdWater(
      altWater,
      params.people,
      params.altShowersPerPersonPerDay
    );
    const altBundle = showerBundle(
      altWater,
      params.waterPricePerL,
      params.wastewaterPricePerL,
      params.energyPricePerKwh,
      params.heaterType,
      params.efficiencyFraction,
      params.heatPumpCOP,
      params.inletC,
      params.showerC
    );
    const altDailyCost =
      altBundle.totalCostPerShower *
      params.people *
      params.altShowersPerPersonPerDay;

    waterSavedPerShowerLiters = calculateWaterSavings(
      waterPerShowerLiters,
      altWater
    );
    waterSavedDailyLiters = dailyWaterLiters - altDaily;
    waterSavedMonthlyLiters = waterSavedDailyLiters * DAYS_PER_AVG_MONTH;
    waterSavedAnnualLiters = waterSavedDailyLiters * DAYS_PER_AVG_YEAR;
    costSavedDaily = dailyHouseholdCost - altDailyCost;
    costSavedAnnual = costSavedDaily * DAYS_PER_AVG_YEAR;
    percentWaterReduction = calculatePercentWaterReduction(
      waterSavedPerShowerLiters,
      waterPerShowerLiters
    );
    alternativeUsesMore = waterSavedPerShowerLiters < 0;
  }

  const durationTable = generateDurationTable(
    params.flowLpm,
    params.waterPricePerL,
    params.wastewaterPricePerL,
    params.energyPricePerKwh,
    params.heaterType,
    params.efficiencyFraction,
    params.heatPumpCOP,
    params.inletC,
    params.showerC
  );

  const recommendations: string[] = [];
  if (params.flowLpm === 0 || params.durationMinutes === 0) {
    recommendations.push('Zero flow or duration → no water or energy for the shower.');
  }
  if (params.showerC <= params.inletC) {
    recommendations.push(
      'Shower temperature ≤ inlet → modeled heating energy is zero (no negative ΔT).'
    );
  }
  if (params.compareEnabled && waterSavedAnnualLiters != null) {
    if (alternativeUsesMore) {
      recommendations.push(
        'Alternative scenario uses more water than current — labeled as increased consumption, not savings.'
      );
    } else if (waterSavedAnnualLiters > 0) {
      recommendations.push(
        `Alternative plan saves ≈ ${waterSavedAnnualLiters.toFixed(0)} L/year under these assumptions.`
      );
    }
  }
  if (recommendations.length === 0) {
    recommendations.push(
      'Shorter showers or lower flow often cut both water and heating costs—enter your real tariffs for better estimates.'
    );
  }

  return {
    waterPerShowerLiters,
    showersPerPersonPerDay: params.showersPerPersonPerDay,
    dailyWaterLiters,
    weeklyWaterLiters,
    monthlyWaterLiters,
    annualWaterLiters,
    heatingEnergyKWh: primary.heatingEnergyKWh,
    waterSupplyCostPerShower: primary.waterSupplyCostPerShower,
    wastewaterCostPerShower: primary.wastewaterCostPerShower,
    energyCostPerShower: primary.energyCostPerShower,
    totalCostPerShower: primary.totalCostPerShower,
    dailyHouseholdCost,
    weeklyHouseholdCost,
    monthlyHouseholdCost,
    annualHouseholdCost,
    waterSavedPerShowerLiters,
    waterSavedDailyLiters,
    waterSavedMonthlyLiters,
    waterSavedAnnualLiters,
    costSavedDaily,
    costSavedAnnual,
    percentWaterReduction,
    alternativeUsesMore,
    durationTable,
    recommendations: recommendations.slice(0, 5),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
    currency: params.currency,
  };
}

export function formatMoney(
  amount: number,
  currency: SupportedCurrency
): string {
  return formatCurrencyValue(amount, currency);
}

export function formatLiters(liters: number): string {
  if (Math.abs(liters) >= 1000) return `${(liters / 1000).toFixed(2)} m³`;
  const n =
    Math.abs(liters) >= 100
      ? liters.toFixed(0)
      : Math.abs(liters) >= 10
        ? liters.toFixed(1)
        : liters.toFixed(2);
  return `${n} L`;
}

export function formatResultSummary(
  result: ShowerCostResult,
  pageUrl: string
): string {
  const c = result.currency;
  const lines = [
    'Shower Cost Calculator — Omega Calculators',
    `Per shower: ${formatLiters(result.waterPerShowerLiters)} · ${formatMoney(result.totalCostPerShower, c)}`,
    `Household daily: ${formatLiters(result.dailyWaterLiters)} · ${formatMoney(result.dailyHouseholdCost, c)}`,
    `Annual: ${formatLiters(result.annualWaterLiters)} · ${formatMoney(result.annualHouseholdCost, c)}`,
  ];
  if (result.waterSavedAnnualLiters != null) {
    lines.push(
      result.alternativeUsesMore
        ? `Alt uses more water (~${formatLiters(Math.abs(result.waterSavedAnnualLiters))}/yr)`
        : `Alt saves ~${formatLiters(result.waterSavedAnnualLiters)}/yr · ${formatMoney(result.costSavedAnnual ?? 0, c)}`
    );
  }
  lines.push(result.modelNote, result.disclaimer, pageUrl);
  return lines.join('\n');
}
