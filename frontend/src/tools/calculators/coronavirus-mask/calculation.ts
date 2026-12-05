/**
 * Coronavirus Mask — pure quantity/budget engine (no React / I/O).
 * Not medical advice; not infection-risk estimation.
 */

import { addDaysToIsoDate, isValidIsoDate } from '@/tools/calculators/edd/calculation';
import {
  formatCurrencyValue,
  type SupportedCurrency,
} from '@/tools/shared/currency';

import {
  DAYS_PER_AVG_MONTH,
  DAYS_PER_YEAR,
  DISCLAIMER,
  MODEL_NOTE,
  WEEKS_PER_YEAR,
  type BoxPlanResult,
  type CoronavirusMaskResult,
  type MaskType,
  type MaskUsageModel,
  type PlanningUnit,
  type ReusablePlanResult,
} from './types';

export function planningAmountToDays(
  amount: number,
  unit: PlanningUnit
): number {
  switch (unit) {
    case 'days':
      return amount;
    case 'weeks':
      return amount * 7;
    case 'months':
      return amount * DAYS_PER_AVG_MONTH;
    case 'years':
      return amount * DAYS_PER_YEAR;
  }
}

/** Inclusive calendar days between ISO dates (UTC date-only). */
export function inclusiveDaysBetween(startIso: string, endIso: string): number {
  if (!isValidIsoDate(startIso) || !isValidIsoDate(endIso)) {
    throw new Error('Invalid date range');
  }
  if (endIso < startIso) throw new Error('End date before start date');
  const [ys, ms, ds] = startIso.split('-').map(Number);
  const [ye, me, de] = endIso.split('-').map(Number);
  const a = Date.UTC(ys!, ms! - 1, ds!);
  const b = Date.UTC(ye!, me! - 1, de!);
  return Math.floor((b - a) / 86_400_000) + 1;
}

/**
 * Active usage days from calendar span × (activeDaysPerWeek / 7).
 * Labeled as an estimate when derived from weekly frequency only.
 */
export function calculateActiveUsageDays(
  planningDays: number,
  activeDaysPerWeek: number
): number {
  if (!(planningDays >= 0) || !(activeDaysPerWeek >= 0)) {
    return Number.NaN;
  }
  return planningDays * (activeDaysPerWeek / 7);
}

export function calculateMasksPerActiveDayFromHours(
  wearHours: number,
  hoursPerMask: number
): number {
  if (!(hoursPerMask > 0) || !(wearHours >= 0)) return Number.NaN;
  return Math.ceil(wearHours / hoursPerMask);
}

export function calculateDisposableMasksNeeded(
  activeUsageDays: number,
  masksPerActiveDay: number
): number {
  if (!(activeUsageDays >= 0) || !(masksPerActiveDay >= 0)) return Number.NaN;
  return activeUsageDays * masksPerActiveDay;
}

export function calculateAdditionalMasksToBuy(
  needed: number,
  available: number
): number {
  const wholeNeeded = needed <= 0 ? 0 : Math.ceil(needed - 1e-12);
  return Math.max(0, wholeNeeded - available);
}

export function calculateMaskPurchaseCost(
  masksToBuy: number,
  pricePerMask: number
): number {
  return masksToBuy * pricePerMask;
}

export function calculateMaskConsumptionValue(
  masksNeeded: number,
  pricePerMask: number
): number {
  return masksNeeded * pricePerMask;
}

export function calculateWeeklyMaskUsage(
  masksPerActiveDay: number,
  activeDaysPerWeek: number
): number {
  return masksPerActiveDay * activeDaysPerWeek;
}

export function calculateAnnualMaskUsage(weeklyUsage: number): number {
  return weeklyUsage * WEEKS_PER_YEAR;
}

export function calculateMonthlyMaskUsage(annualUsage: number): number {
  return annualUsage / 12;
}

export function calculateBoxesRequired(
  masksToBuy: number,
  masksPerBox: number,
  existingBoxes: number
): BoxPlanResult {
  const fromInventory = Math.max(0, Math.floor(existingBoxes)) * masksPerBox;
  const stillNeed = Math.max(0, masksToBuy - fromInventory);
  const boxesToBuy =
    masksPerBox > 0 && stillNeed > 0
      ? Math.ceil(stillNeed / masksPerBox - 1e-12)
      : 0;
  const masksFromBoxes = boxesToBuy * masksPerBox + fromInventory;
  const surplusMasks = Math.max(0, masksFromBoxes - masksToBuy);
  return {
    boxesToBuy,
    masksFromBoxes,
    surplusMasks,
    boxPurchaseCost: 0, // filled by caller with price
    effectivePricePerMask: null,
  };
}

/**
 * Inventory to sustain continuous use with cleaning turnaround.
 * simultaneous × people + spares, scaled by how many "slots" are dirty at once.
 * ponytail: simple rotation model — upgrade path = explicit weekday laundry calendar.
 */
export function calculateReusableMaskInventory(params: {
  people: number;
  simultaneousPerPerson: number;
  masksWornPerActiveDay: number;
  cleaningIntervalDays: number;
  cleaningTurnaroundDays: number;
  spareReserve: number;
}): number {
  const {
    people,
    simultaneousPerPerson,
    masksWornPerActiveDay,
    cleaningIntervalDays,
    cleaningTurnaroundDays,
    spareReserve,
  } = params;

  const baseWorn = Math.max(
    simultaneousPerPerson,
    masksWornPerActiveDay
  );
  const dirtyPipeline =
    cleaningIntervalDays > 0
      ? Math.ceil(cleaningTurnaroundDays / cleaningIntervalDays)
      : cleaningTurnaroundDays > 0
        ? 1
        : 0;
  const perPerson = baseWorn * Math.max(1, dirtyPipeline) + spareReserve;
  return Math.ceil(people * perPerson - 1e-12);
}

export function calculateHouseholdMaskNeeds(
  perPersonNeeded: number,
  people: number
): number {
  return perPersonNeeded * people;
}

export interface CoronavirusMaskCalcParams {
  maskType: MaskType;
  usageModel: MaskUsageModel;
  masksPerActiveDay: number;
  activeDaysPerWeek: number;
  planningDays: number;
  isEstimateFromWeekly: boolean;
  pricePerMask: number;
  currency: SupportedCurrency;
  existingInventory: number;
  bulkEnabled: boolean;
  masksPerBox: number;
  pricePerBox: number;
  existingBoxes: number;
  householdEnabled: boolean;
  householdPeople: number;
  /** reusable */
  peopleCount: number;
  simultaneousMasks: number;
  cleaningIntervalDays: number;
  cleaningTurnaroundDays: number;
  spareReserve: number;
  filterReplacements: number | null;
  filterPriceEach: number | null;
}

export function calculateCoronavirusMask(
  params: CoronavirusMaskCalcParams
): CoronavirusMaskResult {
  const activeUsageDays = calculateActiveUsageDays(
    params.planningDays,
    params.activeDaysPerWeek
  );
  const weeklyUsage = calculateWeeklyMaskUsage(
    params.masksPerActiveDay,
    params.activeDaysPerWeek
  );
  const annualUsage = calculateAnnualMaskUsage(weeklyUsage);
  const monthlyUsage = calculateMonthlyMaskUsage(annualUsage);
  const dailyUsage =
    params.activeDaysPerWeek > 0
      ? weeklyUsage / 7
      : 0;

  let totalMaskUsage = 0;
  let reusable: ReusablePlanResult | null = null;

  if (params.usageModel === 'disposable') {
    let needed = calculateDisposableMasksNeeded(
      activeUsageDays,
      params.masksPerActiveDay
    );
    if (params.householdEnabled && params.householdPeople > 1) {
      needed = calculateHouseholdMaskNeeds(needed, params.householdPeople);
    }
    totalMaskUsage = needed;
  } else {
    const inventory = calculateReusableMaskInventory({
      people: params.peopleCount,
      simultaneousPerPerson: params.simultaneousMasks,
      masksWornPerActiveDay: params.masksPerActiveDay,
      cleaningIntervalDays: params.cleaningIntervalDays,
      cleaningTurnaroundDays: params.cleaningTurnaroundDays,
      spareReserve: params.spareReserve,
    });
    const buy = Math.max(0, inventory - params.existingInventory);
    const filterCost =
      params.filterReplacements != null &&
      params.filterPriceEach != null &&
      params.filterReplacements >= 0 &&
      params.filterPriceEach >= 0
        ? params.filterReplacements * params.filterPriceEach
        : null;
    reusable = {
      inventoryNeeded: inventory,
      initialPurchaseMasks: buy,
      initialPurchaseCost: buy * params.pricePerMask + (filterCost ?? 0),
      filterCostInPeriod: filterCost,
      rotationNote:
        'Reusable inventory follows your cleaning interval and turnaround—not a certified maximum reuse count. Follow manufacturer care instructions.',
    };
    totalMaskUsage = inventory;
  }

  const roundedNeeded =
    params.usageModel === 'disposable'
      ? totalMaskUsage <= 0
        ? 0
        : Math.ceil(totalMaskUsage - 1e-12)
      : totalMaskUsage;

  const additionalMasksToBuy =
    params.usageModel === 'disposable'
      ? calculateAdditionalMasksToBuy(
          totalMaskUsage,
          params.existingInventory
        )
      : reusable!.initialPurchaseMasks;

  const totalPurchaseCost =
    params.usageModel === 'disposable'
      ? calculateMaskPurchaseCost(additionalMasksToBuy, params.pricePerMask)
      : reusable!.initialPurchaseCost;

  const totalConsumptionValue =
    params.usageModel === 'disposable'
      ? calculateMaskConsumptionValue(roundedNeeded, params.pricePerMask)
      : reusable!.inventoryNeeded * params.pricePerMask;

  const weeklyCost = weeklyUsage * params.pricePerMask;
  const annualCost = annualUsage * params.pricePerMask;
  const monthlyCost = annualCost / 12;
  const dailyCost = dailyUsage * params.pricePerMask;

  let boxPlan: BoxPlanResult | null = null;
  if (
    params.usageModel === 'disposable' &&
    params.bulkEnabled &&
    params.masksPerBox > 0
  ) {
    const base = calculateBoxesRequired(
      additionalMasksToBuy,
      params.masksPerBox,
      params.existingBoxes
    );
    boxPlan = {
      ...base,
      boxPurchaseCost: base.boxesToBuy * params.pricePerBox,
      effectivePricePerMask:
        base.boxesToBuy > 0
          ? params.pricePerBox / params.masksPerBox
          : null,
    };
  }

  const householdPeople = params.householdEnabled
    ? params.householdPeople
    : params.usageModel === 'reusable'
      ? params.peopleCount
      : 1;

  const perPersonUsage =
    householdPeople > 1 && params.usageModel === 'disposable'
      ? roundedNeeded / householdPeople
      : null;

  let disposableVsReusableNote: string | null = null;
  if (params.usageModel === 'reusable' && reusable) {
    disposableVsReusableNote =
      'Reusable initial purchase is inventory, not period consumption. Compare only when you also model disposable burn-rate separately—protection levels may differ.';
  }

  const recommendations: string[] = [];
  if (params.masksPerActiveDay === 0 || params.activeDaysPerWeek === 0) {
    recommendations.push(
      'Zero usage schedule — no masks are required under these inputs.'
    );
  }
  if (params.maskType === 'disposable-respirator') {
    recommendations.push(
      'Disposable respirators: do not invent reuse limits; follow manufacturer and workplace protocols.'
    );
  }
  if (params.maskType === 'cloth') {
    recommendations.push(
      'Cloth masks are not equivalent to a properly fitted, approved respirator.'
    );
  }
  if (params.usageModel === 'disposable' && additionalMasksToBuy === 0) {
    recommendations.push(
      'Existing inventory covers planned usage — purchase cost is $0 under these inputs.'
    );
  }
  if (boxPlan && boxPlan.surplusMasks > 0) {
    recommendations.push(
      `Bulk purchase leaves ~${boxPlan.surplusMasks} surplus mask(s) after covering the buy gap.`
    );
  }
  if (params.isEstimateFromWeekly) {
    recommendations.push(
      'Active days are estimated from days/week × period — not an exact weekday calendar.'
    );
  }
  if (recommendations.length === 0) {
    recommendations.push(
      'Replace masks earlier when damaged, wet, soiled, or hard to breathe through—regardless of the plan count.'
    );
  }

  return {
    usageModel: params.usageModel,
    maskType: params.maskType,
    masksPerActiveDay: params.masksPerActiveDay,
    activeUsageDays,
    planningDays: params.planningDays,
    isEstimateFromWeekly: params.isEstimateFromWeekly,
    totalMaskUsage: roundedNeeded,
    existingInventory: params.existingInventory,
    additionalMasksToBuy,
    totalPurchaseCost,
    totalConsumptionValue,
    estimatedDailyUsage: dailyUsage,
    estimatedWeeklyUsage: weeklyUsage,
    estimatedMonthlyUsage: monthlyUsage,
    estimatedAnnualUsage: annualUsage,
    estimatedDailyCost: dailyCost,
    estimatedWeeklyCost: weeklyCost,
    estimatedMonthlyCost: monthlyCost,
    estimatedAnnualCost: annualCost,
    boxPlan,
    reusable,
    householdPeople,
    perPersonUsage,
    disposableVsReusableNote,
    recommendations: recommendations.slice(0, 6),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
    currency: params.currency,
  };
}

export function compareMaskCosts(
  disposablePeriodCost: number,
  reusableUpfrontCost: number
): { cheaper: 'disposable' | 'reusable' | 'tie'; diff: number } {
  const diff = Math.abs(disposablePeriodCost - reusableUpfrontCost);
  if (diff < 1e-9) return { cheaper: 'tie', diff: 0 };
  return {
    cheaper:
      disposablePeriodCost < reusableUpfrontCost ? 'disposable' : 'reusable',
    diff,
  };
}

export function formatMoney(
  amount: number,
  currency: SupportedCurrency
): string {
  return formatCurrencyValue(amount, currency);
}

export function formatResultSummary(
  result: CoronavirusMaskResult,
  pageUrl: string
): string {
  const c = result.currency;
  const lines = [
    'Coronavirus Mask Calculator — Omega Calculators',
    result.usageModel === 'disposable'
      ? `Planned usage: ${result.totalMaskUsage} masks · buy ${result.additionalMasksToBuy} · purchase ${formatMoney(result.totalPurchaseCost, c)}`
      : `Reusable inventory: ${result.reusable?.inventoryNeeded ?? '—'} · buy ${result.additionalMasksToBuy} · ${formatMoney(result.totalPurchaseCost, c)}`,
    `Weekly usage (schedule): ${result.estimatedWeeklyUsage.toFixed(1)} · monthly avg ${result.estimatedMonthlyUsage.toFixed(1)} · annual ${result.estimatedAnnualUsage.toFixed(1)}`,
    result.modelNote,
    result.disclaimer,
    pageUrl,
  ];
  return lines.join('\n');
}

export { addDaysToIsoDate, isValidIsoDate };
