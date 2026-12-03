/**
 * Toothpaste — pure durability / consumption / cost engine (no React / I/O).
 */

import {
  formatCurrencyValue,
  type SupportedCurrency,
} from '@/tools/shared/currency';

import {
  DAYS_PER_MONTH,
  DISCLAIMER,
  G_PER_OZ,
  ML_PER_US_FL_OZ,
  MODEL_NOTE,
  PORTION_PRESET_ML,
  type CapacityUnit,
  type PeriodUnit,
  type PortionPreset,
  type PortionUnit,
  type ProductCompareRow,
  type ToothpasteResult,
} from './types';

export function convertToothpasteCapacityToMl(
  amount: number,
  unit: CapacityUnit,
  densityGPerMl: number
): number {
  switch (unit) {
    case 'ml':
      return amount;
    case 'l':
      return amount * 1000;
    case 'us-fl-oz':
      return amount * ML_PER_US_FL_OZ;
    case 'g':
      if (!(densityGPerMl > 0)) throw new Error('Invalid density');
      return amount / densityGPerMl;
    case 'oz':
      if (!(densityGPerMl > 0)) throw new Error('Invalid density');
      return (amount * G_PER_OZ) / densityGPerMl;
  }
}

export function convertToothpastePortionToMl(
  amount: number,
  unit: PortionUnit,
  densityGPerMl: number
): number {
  switch (unit) {
    case 'ml':
      return amount;
    case 'g':
      if (!(densityGPerMl > 0)) throw new Error('Invalid density');
      return amount / densityGPerMl;
    case 'mg':
      if (!(densityGPerMl > 0)) throw new Error('Invalid density');
      return amount / 1000 / densityGPerMl;
  }
}

export function portionMlFromPreset(
  preset: PortionPreset,
  customMl: number
): number {
  if (preset === 'custom') return customMl;
  return PORTION_PRESET_ML[preset];
}

export function calculateUsableToothpaste(
  capacityMl: number,
  wastagePercent: number
): number {
  return capacityMl * (1 - wastagePercent / 100);
}

export function calculateWastedToothpaste(
  capacityMl: number,
  wastagePercent: number
): number {
  return capacityMl * (wastagePercent / 100);
}

export function calculateDailyToothpasteConsumption(
  portionMl: number,
  brushesPerPerson: number,
  people: number
): number {
  return portionMl * brushesPerPerson * people;
}

export function calculateWeeklyToothpasteConsumption(dailyMl: number): number {
  return dailyMl * 7;
}

export function calculateMonthlyToothpasteConsumption(dailyMl: number): number {
  return dailyMl * DAYS_PER_MONTH;
}

export function calculateAnnualToothpasteConsumption(dailyMl: number): number {
  return dailyMl * 365;
}

export function periodToDays(amount: number, unit: PeriodUnit): number {
  switch (unit) {
    case 'days':
      return amount;
    case 'weeks':
      return amount * 7;
    case 'months':
      return amount * DAYS_PER_MONTH;
    case 'years':
      return amount * 365;
  }
}

export function calculateToothpasteTubeDurability(
  usableMl: number,
  dailyMl: number
): number | null {
  if (!(dailyMl > 0)) return null;
  if (!(usableMl > 0)) return null;
  return usableMl / dailyMl;
}

export function calculateToothpasteTubesRequired(
  neededMl: number,
  usableMl: number
): number | null {
  if (!(usableMl > 0)) return null;
  if (!(neededMl > 0)) return 0;
  return Math.ceil(neededMl / usableMl - 1e-12);
}

export function calculateToothpasteCostPerMl(
  price: number,
  capacityMl: number
): number | null {
  if (!(capacityMl > 0)) return null;
  return price / capacityMl;
}

export function calculateToothpasteCostPerUsableMl(
  price: number,
  usableMl: number
): number | null {
  if (!(usableMl > 0)) return null;
  return price / usableMl;
}

export function calculateToothpasteCostPerBrushing(
  price: number,
  portionMl: number,
  usableMl: number
): number | null {
  if (!(usableMl > 0)) return null;
  return (price * portionMl) / usableMl;
}

export function calculateMonthlyToothpasteCost(
  monthlyMl: number,
  costPerMl: number
): number {
  return monthlyMl * costPerMl;
}

export function calculateAnnualToothpasteCost(
  yearlyMl: number,
  costPerMl: number
): number {
  return yearlyMl * costPerMl;
}

export function calculateToothpasteDepletionDate(
  startDateIso: string,
  durabilityDays: number
): string | null {
  const t = startDateIso.trim();
  if (!t) return null;
  const start = new Date(`${t}T12:00:00`);
  if (Number.isNaN(start.getTime())) return null;
  const end = new Date(
    start.getTime() + Math.floor(durabilityDays * 24 * 60 * 60 * 1000)
  );
  return end.toISOString().slice(0, 10);
}

export function calculateToothpasteProductComparison(params: {
  portionMl: number;
  brushes: number;
  people: number;
  priceA: number;
  capacityA: number;
  wastageA: number;
  labelA: string;
  priceB: number;
  capacityB: number;
  wastageB: number;
  labelB: string;
}): ProductCompareRow[] {
  const daily = calculateDailyToothpasteConsumption(
    params.portionMl,
    params.brushes,
    params.people
  );
  const monthly = calculateMonthlyToothpasteConsumption(daily);
  const yearly = calculateAnnualToothpasteConsumption(daily);

  const build = (
    label: string,
    price: number,
    capacity: number,
    wastage: number
  ): ProductCompareRow => {
    const usable = calculateUsableToothpaste(capacity, wastage);
    const durability =
      calculateToothpasteTubeDurability(usable, daily) ?? 0;
    const monthlyTubes =
      calculateToothpasteTubesRequired(monthly, usable) ?? 0;
    const yearlyTubes =
      calculateToothpasteTubesRequired(yearly, usable) ?? 0;
    return {
      label,
      usableMl: usable,
      pricePerMl: calculateToothpasteCostPerMl(price, capacity) ?? 0,
      pricePerUsableMl:
        calculateToothpasteCostPerUsableMl(price, usable) ?? 0,
      costPerBrushing:
        calculateToothpasteCostPerBrushing(price, params.portionMl, usable) ??
        0,
      durabilityDays: durability,
      monthlyPurchaseCost: monthlyTubes * price,
      yearlyPurchaseCost: yearlyTubes * price,
    };
  };

  return [
    build(params.labelA, params.priceA, params.capacityA, params.wastageA),
    build(params.labelB, params.priceB, params.capacityB, params.wastageB),
  ];
}

export function calculateToothpasteWastageSavings(params: {
  capacityMl: number;
  currentWastage: number;
  improvedWastage: number;
  dailyMl: number;
  price: number;
}): {
  extraUsableMl: number;
  durabilityGainDays: number;
  annualTubesDelta: number;
  annualPurchaseSavings: number;
} {
  const usableNow = calculateUsableToothpaste(
    params.capacityMl,
    params.currentWastage
  );
  const usableImproved = calculateUsableToothpaste(
    params.capacityMl,
    params.improvedWastage
  );
  const extraUsableMl = usableImproved - usableNow;
  const dNow = calculateToothpasteTubeDurability(usableNow, params.dailyMl);
  const dImp = calculateToothpasteTubeDurability(
    usableImproved,
    params.dailyMl
  );
  const durabilityGainDays =
    dNow != null && dImp != null ? dImp - dNow : 0;
  const yearly = calculateAnnualToothpasteConsumption(params.dailyMl);
  const tubesNow = calculateToothpasteTubesRequired(yearly, usableNow) ?? 0;
  const tubesImp =
    calculateToothpasteTubesRequired(yearly, usableImproved) ?? 0;
  const annualTubesDelta = tubesNow - tubesImp;
  return {
    extraUsableMl,
    durabilityGainDays,
    annualTubesDelta,
    annualPurchaseSavings: annualTubesDelta * params.price,
  };
}

export interface ToothpasteCalcParams {
  capacityMl: number;
  wastagePercent: number;
  portionMl: number;
  brushesPerPerson: number;
  people: number;
  periodDays: number;
  includeCost: boolean;
  price: number;
  currency: SupportedCurrency;
  startDate: string;
  includeCompare: boolean;
  productA: {
    name: string;
    capacityMl: number;
    price: number;
    wastagePercent: number;
  };
  productB: {
    name: string;
    capacityMl: number;
    price: number;
    wastagePercent: number;
  };
  includeWastageSavings: boolean;
  improvedWastagePercent: number;
}

export function calculateToothpaste(
  params: ToothpasteCalcParams
): ToothpasteResult {
  const usableCapacityMl = calculateUsableToothpaste(
    params.capacityMl,
    params.wastagePercent
  );
  const wastedCapacityMl = calculateWastedToothpaste(
    params.capacityMl,
    params.wastagePercent
  );
  const dailyConsumptionMl = calculateDailyToothpasteConsumption(
    params.portionMl,
    params.brushesPerPerson,
    params.people
  );
  const weeklyConsumptionMl =
    calculateWeeklyToothpasteConsumption(dailyConsumptionMl);
  const monthlyConsumptionMl =
    calculateMonthlyToothpasteConsumption(dailyConsumptionMl);
  const yearlyConsumptionMl =
    calculateAnnualToothpasteConsumption(dailyConsumptionMl);
  const periodConsumptionMl = dailyConsumptionMl * params.periodDays;

  const tubeDurabilityDays = calculateToothpasteTubeDurability(
    usableCapacityMl,
    dailyConsumptionMl
  );
  const tubeDurabilityWeeks =
    tubeDurabilityDays != null ? tubeDurabilityDays / 7 : null;
  const tubeDurabilityMonths =
    tubeDurabilityDays != null ? tubeDurabilityDays / DAYS_PER_MONTH : null;
  const depletionDate =
    tubeDurabilityDays != null
      ? calculateToothpasteDepletionDate(params.startDate, tubeDurabilityDays)
      : null;

  const tubesRequiredPeriod = calculateToothpasteTubesRequired(
    periodConsumptionMl,
    usableCapacityMl
  );
  const monthlyTubesRequired = calculateToothpasteTubesRequired(
    monthlyConsumptionMl,
    usableCapacityMl
  );
  const yearlyTubesRequired = calculateToothpasteTubesRequired(
    yearlyConsumptionMl,
    usableCapacityMl
  );

  const recommendations: string[] = [
    'Pea-sized / rice-grain volumes here are labeled assumptions for math—follow age-appropriate dental guidance on the label or from a clinician.',
    'Purchase costs use whole tubes (ceil); consumption costs prorate usable volume.',
  ];
  if (!(usableCapacityMl > 0)) {
    recommendations.push(
      'Usable capacity is zero (e.g. 100% wastage)—durability and tube counts are unavailable.'
    );
  }

  let costPerBrushing: number | null = null;
  let costPerPersonPerDay: number | null = null;
  let costPerHouseholdPerDay: number | null = null;
  let costPerMl: number | null = null;
  let costPerUsableMl: number | null = null;
  let monthlyConsumptionCost: number | null = null;
  let yearlyConsumptionCost: number | null = null;
  let periodPurchaseCost: number | null = null;
  let monthlyPurchaseCost: number | null = null;
  let yearlyPurchaseCost: number | null = null;
  let wastageCostShare: number | null = null;

  if (params.includeCost) {
    costPerMl = calculateToothpasteCostPerMl(
      params.price,
      params.capacityMl
    );
    costPerUsableMl = calculateToothpasteCostPerUsableMl(
      params.price,
      usableCapacityMl
    );
    costPerBrushing = calculateToothpasteCostPerBrushing(
      params.price,
      params.portionMl,
      usableCapacityMl
    );
    if (costPerBrushing != null) {
      costPerPersonPerDay = costPerBrushing * params.brushesPerPerson;
      costPerHouseholdPerDay = costPerPersonPerDay * params.people;
    }
    if (costPerUsableMl != null) {
      monthlyConsumptionCost = calculateMonthlyToothpasteCost(
        monthlyConsumptionMl,
        costPerUsableMl
      );
      yearlyConsumptionCost = calculateAnnualToothpasteCost(
        yearlyConsumptionMl,
        costPerUsableMl
      );
    }
    if (tubesRequiredPeriod != null) {
      periodPurchaseCost = tubesRequiredPeriod * params.price;
    }
    if (monthlyTubesRequired != null) {
      monthlyPurchaseCost = monthlyTubesRequired * params.price;
    }
    if (yearlyTubesRequired != null) {
      yearlyPurchaseCost = yearlyTubesRequired * params.price;
    }
    if (costPerMl != null) {
      wastageCostShare = wastedCapacityMl * costPerMl;
    }
  }

  let compare: ProductCompareRow[] | null = null;
  if (params.includeCompare) {
    compare = calculateToothpasteProductComparison({
      portionMl: params.portionMl,
      brushes: params.brushesPerPerson,
      people: params.people,
      labelA: params.productA.name,
      priceA: params.productA.price,
      capacityA: params.productA.capacityMl,
      wastageA: params.productA.wastagePercent,
      labelB: params.productB.name,
      priceB: params.productB.price,
      capacityB: params.productB.capacityMl,
      wastageB: params.productB.wastagePercent,
    });
  }

  let savingsExtraUsableMl: number | null = null;
  let savingsDurabilityGainDays: number | null = null;
  let savingsAnnualTubesDelta: number | null = null;
  let savingsAnnualPurchase: number | null = null;
  if (params.includeWastageSavings && params.includeCost) {
    const s = calculateToothpasteWastageSavings({
      capacityMl: params.capacityMl,
      currentWastage: params.wastagePercent,
      improvedWastage: params.improvedWastagePercent,
      dailyMl: dailyConsumptionMl,
      price: params.price,
    });
    savingsExtraUsableMl = s.extraUsableMl;
    savingsDurabilityGainDays = s.durabilityGainDays;
    savingsAnnualTubesDelta = s.annualTubesDelta;
    savingsAnnualPurchase = s.annualPurchaseSavings;
  }

  return {
    capacityMl: params.capacityMl,
    usableCapacityMl,
    wastedCapacityMl,
    toothpastePerBrushingMl: params.portionMl,
    dailyConsumptionMl,
    weeklyConsumptionMl,
    monthlyConsumptionMl,
    yearlyConsumptionMl,
    periodDays: params.periodDays,
    periodConsumptionMl,
    tubeDurabilityDays,
    tubeDurabilityWeeks,
    tubeDurabilityMonths,
    depletionDate,
    tubesRequiredPeriod,
    monthlyTubesRequired,
    yearlyTubesRequired,
    costPerBrushing,
    costPerPersonPerDay,
    costPerHouseholdPerDay,
    costPerMl,
    costPerUsableMl,
    monthlyConsumptionCost,
    yearlyConsumptionCost,
    periodPurchaseCost,
    monthlyPurchaseCost,
    yearlyPurchaseCost,
    wastageCostShare,
    compare,
    savingsExtraUsableMl,
    savingsDurabilityGainDays,
    savingsAnnualTubesDelta,
    savingsAnnualPurchase,
    recommendations,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
    currency: params.currency,
  };
}

export function formatMl(n: number): string {
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: n >= 10 ? 1 : 3,
  }).format(n);
}

export function formatDays(n: number): string {
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 1,
  }).format(n);
}

export function formatResultSummary(
  result: ToothpasteResult,
  pageUrl: string
): string {
  const lines = [
    'Toothpaste Calculator — Omega Calculators',
    '',
    `Toothpaste capacity: ${formatMl(result.capacityMl)} mL`,
    `Wasted: ${formatMl(result.wastedCapacityMl)} mL · Usable: ${formatMl(result.usableCapacityMl)} mL`,
    `Amount per brushing: ${formatMl(result.toothpastePerBrushingMl)} mL`,
    `Daily household consumption: ${formatMl(result.dailyConsumptionMl)} mL`,
    `Monthly (30d): ${formatMl(result.monthlyConsumptionMl)} mL · Yearly: ${formatMl(result.yearlyConsumptionMl)} mL`,
    result.tubeDurabilityDays != null
      ? `Estimated tube durability: ${formatDays(result.tubeDurabilityDays)} days`
      : 'Estimated tube durability: unavailable',
    result.tubesRequiredPeriod != null
      ? `Tubes for selected period: ${result.tubesRequiredPeriod}`
      : null,
  ];

  if (result.costPerBrushing != null) {
    lines.push(
      `Cost per brushing: ${formatCurrencyValue(result.costPerBrushing, result.currency)}`,
      result.monthlyPurchaseCost != null
        ? `Monthly purchase (whole tubes): ${formatCurrencyValue(result.monthlyPurchaseCost, result.currency)}`
        : null,
      result.yearlyPurchaseCost != null
        ? `Annual purchase (whole tubes): ${formatCurrencyValue(result.yearlyPurchaseCost, result.currency)}`
        : null
    );
  }

  lines.push('', result.modelNote, result.disclaimer, '', pageUrl);
  return lines.filter((l): l is string => l != null).join('\n');
}
