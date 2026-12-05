/**
 * Toilet paper — pure consumption / stock / cost engine (no React / I/O).
 */

import {
  formatCurrencyValue,
  type SupportedCurrency,
} from '@/tools/shared/currency';

import {
  DAYS_PER_MONTH,
  DISCLAIMER,
  MODEL_NOTE,
  REFERENCE_SHEETS_PER_ROLL,
  USAGE_ROLLS_PER_MONTH,
  type CalculationMode,
  type CustomUsageKind,
  type ProductCompareRow,
  type ToiletPaperResult,
  type UsageLevel,
} from './types';

export function sheetsPerPersonPerDayFromPreset(
  level: Exclude<UsageLevel, 'custom'>
): number {
  return (
    (USAGE_ROLLS_PER_MONTH[level] * REFERENCE_SHEETS_PER_ROLL) / DAYS_PER_MONTH
  );
}

export function calculateSheetsPerPersonPerDay(
  usageLevel: UsageLevel,
  customKind: CustomUsageKind,
  customSheetsPerDay: number,
  customRollsPerMonth: number
): number {
  if (usageLevel !== 'custom') {
    return sheetsPerPersonPerDayFromPreset(usageLevel);
  }
  if (customKind === 'sheets-per-day') {
    return customSheetsPerDay;
  }
  return (customRollsPerMonth * REFERENCE_SHEETS_PER_ROLL) / DAYS_PER_MONTH;
}

export function calculateHouseholdDailyConsumption(
  people: number,
  sheetsPerPersonPerDay: number
): number {
  return people * sheetsPerPersonPerDay;
}

export function calculateWeeklyConsumption(daily: number): number {
  return daily * 7;
}

export function calculateMonthlyConsumption(daily: number): number {
  return daily * DAYS_PER_MONTH;
}

export function calculateYearlyConsumption(daily: number): number {
  return daily * 365;
}

export function calculateRequiredSheets(
  people: number,
  sheetsPerPersonPerDay: number,
  days: number
): number {
  return people * sheetsPerPersonPerDay * days;
}

export function calculateSafetyStock(
  baselineSheets: number,
  reserveFraction: number
): { reserveSheets: number; totalSheets: number } {
  const reserveSheets = baselineSheets * reserveFraction;
  return {
    reserveSheets,
    totalSheets: baselineSheets + reserveSheets,
  };
}

export function calculateRequiredRolls(
  totalSheets: number,
  sheetsPerRoll: number
): { exact: number; whole: number } {
  if (!(sheetsPerRoll > 0)) throw new Error('Invalid sheets per roll');
  const exact = totalSheets / sheetsPerRoll;
  return { exact, whole: Math.ceil(exact - 1e-12) };
}

export function calculateRequiredPacks(
  rollsNeeded: number,
  rollsPerPack: number
): number {
  if (!(rollsPerPack > 0)) throw new Error('Invalid rolls per pack');
  if (!(rollsNeeded > 0)) return 0;
  return Math.ceil(rollsNeeded / rollsPerPack - 1e-12);
}

export function calculateAvailableSheets(params: {
  fullRolls: number;
  partialRolls: number;
  partialFraction: number;
  unopenedPacks: number;
  rollsPerPack: number;
  sheetsPerRoll: number;
}): number {
  const {
    fullRolls,
    partialRolls,
    partialFraction,
    unopenedPacks,
    rollsPerPack,
    sheetsPerRoll,
  } = params;
  return (
    fullRolls * sheetsPerRoll +
    partialRolls * partialFraction * sheetsPerRoll +
    unopenedPacks * rollsPerPack * sheetsPerRoll
  );
}

export function calculateSupplyDuration(
  availableSheets: number,
  householdSheetsPerDay: number
): number {
  if (!(householdSheetsPerDay > 0)) throw new Error('Invalid daily usage');
  return availableSheets / householdSheetsPerDay;
}

export function calculateDepletionDate(
  startDateIso: string,
  durationDays: number
): string | null {
  const t = startDateIso.trim();
  if (!t) return null;
  const start = new Date(`${t}T12:00:00`);
  if (Number.isNaN(start.getTime())) return null;
  const ms = Math.floor(durationDays * 24 * 60 * 60 * 1000);
  const end = new Date(start.getTime() + ms);
  return end.toISOString().slice(0, 10);
}

export function calculateRemainingSheets(
  purchasedSheets: number,
  requiredSheets: number
): number {
  return Math.max(0, purchasedSheets - requiredSheets);
}

export function calculatePricePerRoll(
  pricePerPack: number,
  rollsPerPack: number
): number {
  if (!(rollsPerPack > 0)) throw new Error('Invalid rolls per pack');
  return pricePerPack / rollsPerPack;
}

export function calculatePricePer100Sheets(
  pricePerPack: number,
  rollsPerPack: number,
  sheetsPerRoll: number
): number {
  const sheetsPerPack = rollsPerPack * sheetsPerRoll;
  if (!(sheetsPerPack > 0)) throw new Error('Invalid sheets per pack');
  return (pricePerPack / sheetsPerPack) * 100;
}

export function calculatePurchaseCost(
  packsRequired: number,
  pricePerPack: number
): number {
  return packsRequired * pricePerPack;
}

export function compareToiletPaperProducts(params: {
  sheetsNeeded: number | null;
  a: { sheetsPerRoll: number; rollsPerPack: number; pricePerPack: number };
  b: { sheetsPerRoll: number; rollsPerPack: number; pricePerPack: number };
}): { rows: ProductCompareRow[]; savings: number | null } {
  const build = (
    label: string,
    p: { sheetsPerRoll: number; rollsPerPack: number; pricePerPack: number }
  ): ProductCompareRow => {
    const sheetsPerPack = p.sheetsPerRoll * p.rollsPerPack;
    const pricePerRoll = calculatePricePerRoll(p.pricePerPack, p.rollsPerPack);
    const pricePer100Sheets = calculatePricePer100Sheets(
      p.pricePerPack,
      p.rollsPerPack,
      p.sheetsPerRoll
    );
    let packsNeeded: number | null = null;
    let totalCost: number | null = null;
    if (params.sheetsNeeded != null && sheetsPerPack > 0) {
      packsNeeded = Math.ceil(params.sheetsNeeded / sheetsPerPack - 1e-12);
      totalCost = packsNeeded * p.pricePerPack;
    }
    return {
      label,
      sheetsPerPack,
      pricePerRoll,
      pricePer100Sheets,
      packsNeeded,
      totalCost,
    };
  };

  const rows = [build('Product A', params.a), build('Product B', params.b)];
  let savings: number | null = null;
  if (rows[0].totalCost != null && rows[1].totalCost != null) {
    savings = Math.abs(rows[0].totalCost - rows[1].totalCost);
  }
  return { rows, savings };
}

export interface ToiletPaperCalcParams {
  mode: CalculationMode;
  people: number;
  usageLevel: UsageLevel;
  customUsageKind: CustomUsageKind;
  customSheetsPerPersonPerDay: number;
  customRollsPerPersonPerMonth: number;
  daysToCalculate: number;
  sheetsPerRoll: number;
  rollsPerPack: number;
  availableFullRolls: number;
  availablePartialRolls: number;
  partialRollRemainingFraction: number;
  availableUnopenedPacks: number;
  safetyStockFraction: number;
  startDate: string;
  includeCost: boolean;
  pricePerPack: number;
  currency: SupportedCurrency;
  includeCompare: boolean;
  productA: { sheetsPerRoll: number; rollsPerPack: number; pricePerPack: number };
  productB: { sheetsPerRoll: number; rollsPerPack: number; pricePerPack: number };
  includeEnvironment: boolean;
  massPerSheetGrams: number;
  waterLitersPerGramPaper: number;
  woodKgPerGramPaper: number;
}

export function calculateToiletPaper(
  params: ToiletPaperCalcParams
): ToiletPaperResult {
  const sheetsPerPersonPerDay = calculateSheetsPerPersonPerDay(
    params.usageLevel,
    params.customUsageKind,
    params.customSheetsPerPersonPerDay,
    params.customRollsPerPersonPerMonth
  );
  const householdSheetsPerDay = calculateHouseholdDailyConsumption(
    params.people,
    sheetsPerPersonPerDay
  );
  const sheetsPerWeek = calculateWeeklyConsumption(householdSheetsPerDay);
  const sheetsPerMonth = calculateMonthlyConsumption(householdSheetsPerDay);
  const sheetsPerYear = calculateYearlyConsumption(householdSheetsPerDay);

  const recommendations: string[] = [
    'Presets use a 200-sheet reference roll to set sheets/day; larger rolls mean fewer physical rolls for the same sheet demand.',
    'Round purchase counts up—fractional packs are not buyable as fractions.',
  ];

  let estimatedSheetsRequired: number | null = null;
  let reserveSheets: number | null = null;
  let totalSheetsIncludingReserve: number | null = null;
  let rollsRequiredExact: number | null = null;
  let rollsRequired: number | null = null;
  let packsRequired: number | null = null;
  let totalSheetsPurchased: number | null = null;
  let leftoverSheets: number | null = null;
  let leftoverRolls: number | null = null;

  let availableSheets: number | null = null;
  let availableRollsEquivalent: number | null = null;
  let supplyDurationDays: number | null = null;
  let supplyDurationWeeks: number | null = null;
  let supplyDurationMonths: number | null = null;
  let estimatedDepletionDate: string | null = null;

  if (params.mode === 'rolls-needed') {
    estimatedSheetsRequired = calculateRequiredSheets(
      params.people,
      sheetsPerPersonPerDay,
      params.daysToCalculate
    );
    const withReserve = calculateSafetyStock(
      estimatedSheetsRequired,
      params.safetyStockFraction
    );
    reserveSheets = withReserve.reserveSheets;
    totalSheetsIncludingReserve = withReserve.totalSheets;
    const rolls = calculateRequiredRolls(
      totalSheetsIncludingReserve,
      params.sheetsPerRoll
    );
    rollsRequiredExact = rolls.exact;
    rollsRequired = rolls.whole;
    packsRequired = calculateRequiredPacks(rollsRequired, params.rollsPerPack);
    totalSheetsPurchased =
      packsRequired * params.rollsPerPack * params.sheetsPerRoll;
    leftoverSheets = calculateRemainingSheets(
      totalSheetsPurchased,
      totalSheetsIncludingReserve
    );
    leftoverRolls = leftoverSheets / params.sheetsPerRoll;
  } else {
    availableSheets = calculateAvailableSheets({
      fullRolls: params.availableFullRolls,
      partialRolls: params.availablePartialRolls,
      partialFraction: params.partialRollRemainingFraction,
      unopenedPacks: params.availableUnopenedPacks,
      rollsPerPack: params.rollsPerPack,
      sheetsPerRoll: params.sheetsPerRoll,
    });
    availableRollsEquivalent = availableSheets / params.sheetsPerRoll;
    supplyDurationDays = calculateSupplyDuration(
      availableSheets,
      householdSheetsPerDay
    );
    supplyDurationWeeks = supplyDurationDays / 7;
    supplyDurationMonths = supplyDurationDays / DAYS_PER_MONTH;
    estimatedDepletionDate = calculateDepletionDate(
      params.startDate,
      supplyDurationDays
    );
  }

  let pricePerRoll: number | null = null;
  let pricePer100Sheets: number | null = null;
  let totalPurchaseCost: number | null = null;
  let dailyCost: number | null = null;
  let monthlyCost: number | null = null;
  let annualCost: number | null = null;
  let costPerPerson: number | null = null;

  if (params.includeCost && params.pricePerPack >= 0) {
    pricePerRoll = calculatePricePerRoll(
      params.pricePerPack,
      params.rollsPerPack
    );
    pricePer100Sheets = calculatePricePer100Sheets(
      params.pricePerPack,
      params.rollsPerPack,
      params.sheetsPerRoll
    );
    if (packsRequired != null) {
      totalPurchaseCost = calculatePurchaseCost(
        packsRequired,
        params.pricePerPack
      );
    }
    const sheetsPerPack = params.rollsPerPack * params.sheetsPerRoll;
    if (sheetsPerPack > 0) {
      const costPerSheet = params.pricePerPack / sheetsPerPack;
      dailyCost = householdSheetsPerDay * costPerSheet;
      monthlyCost = sheetsPerMonth * costPerSheet;
      annualCost = sheetsPerYear * costPerSheet;
      costPerPerson = dailyCost / params.people;
    }
  }

  let compare: ProductCompareRow[] | null = null;
  let compareSavings: number | null = null;
  if (params.includeCompare) {
    const sheetsForCompare =
      totalSheetsIncludingReserve ??
      (availableSheets != null
        ? availableSheets
        : householdSheetsPerDay * DAYS_PER_MONTH);
    const c = compareToiletPaperProducts({
      sheetsNeeded: sheetsForCompare,
      a: params.productA,
      b: params.productB,
    });
    compare = c.rows;
    compareSavings = c.savings;
  }

  let paperMassGrams: number | null = null;
  let waterLiters: number | null = null;
  let woodKg: number | null = null;
  if (params.includeEnvironment) {
    const sheets =
      totalSheetsIncludingReserve ??
      availableSheets ??
      householdSheetsPerDay * DAYS_PER_MONTH;
    paperMassGrams = sheets * params.massPerSheetGrams;
    if (params.waterLitersPerGramPaper > 0) {
      waterLiters = paperMassGrams * params.waterLitersPerGramPaper;
    }
    if (params.woodKgPerGramPaper > 0) {
      woodKg = paperMassGrams * params.woodKgPerGramPaper;
    }
    recommendations.push(
      'Environmental numbers use your editable mass and optional water/wood factors—illustrative only unless you supply verified coefficients.'
    );
  }

  return {
    mode: params.mode,
    sheetsPerPersonPerDay,
    householdSheetsPerDay,
    sheetsPerWeek,
    sheetsPerMonth,
    sheetsPerYear,
    estimatedSheetsRequired,
    reserveSheets,
    totalSheetsIncludingReserve,
    rollsRequiredExact,
    rollsRequired,
    packsRequired,
    totalSheetsPurchased,
    leftoverSheets,
    leftoverRolls,
    availableSheets,
    availableRollsEquivalent,
    supplyDurationDays,
    supplyDurationWeeks,
    supplyDurationMonths,
    estimatedDepletionDate,
    pricePerRoll,
    pricePer100Sheets,
    totalPurchaseCost,
    dailyCost,
    monthlyCost,
    annualCost,
    costPerPerson,
    compare,
    compareSavings,
    paperMassGrams,
    waterLiters,
    woodKg,
    recommendations,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
    currency: params.currency,
  };
}

export function formatSheets(n: number): string {
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: n >= 100 ? 0 : 2,
  }).format(n);
}

export function formatRolls(n: number): string {
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 2,
  }).format(n);
}

export function formatDays(n: number): string {
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 1,
  }).format(n);
}

export function formatResultSummary(
  result: ToiletPaperResult,
  pageUrl: string
): string {
  const lines = [
    'Toilet Paper Calculator — Omega Calculators',
    '',
    `Mode: ${
      result.mode === 'rolls-needed'
        ? 'How many rolls do I need?'
        : 'How long will my supplies last?'
    }`,
    `Sheets per person per day: ${formatSheets(result.sheetsPerPersonPerDay)}`,
    `Daily household consumption: ${formatSheets(result.householdSheetsPerDay)} sheets`,
    `Weekly: ${formatSheets(result.sheetsPerWeek)} · Monthly (30d): ${formatSheets(result.sheetsPerMonth)} · Yearly: ${formatSheets(result.sheetsPerYear)}`,
  ];

  if (result.mode === 'rolls-needed') {
    lines.push(
      `Sheets required: ${formatSheets(result.estimatedSheetsRequired ?? 0)}`
    );
    if (result.reserveSheets && result.reserveSheets > 0) {
      lines.push(`Reserve sheets: ${formatSheets(result.reserveSheets)}`);
    }
    lines.push(
      `Total with reserve: ${formatSheets(result.totalSheetsIncludingReserve ?? 0)}`,
      `Rolls required: ${result.rollsRequired ?? 0}`,
      `Packs required: ${result.packsRequired ?? 0}`
    );
    if (result.leftoverSheets != null) {
      lines.push(
        `Leftover sheets after purchase: ${formatSheets(result.leftoverSheets)}`
      );
    }
  } else {
    lines.push(
      `Available sheets: ${formatSheets(result.availableSheets ?? 0)}`,
      `Supply duration: ${formatDays(result.supplyDurationDays ?? 0)} days (${formatDays(result.supplyDurationWeeks ?? 0)} weeks)`
    );
    if (result.estimatedDepletionDate) {
      lines.push(
        `Estimated depletion date: ${result.estimatedDepletionDate}`
      );
    }
  }

  if (result.totalPurchaseCost != null) {
    lines.push(
      `Estimated purchase cost: ${formatCurrencyValue(result.totalPurchaseCost, result.currency)}`
    );
  }

  lines.push('', result.modelNote, result.disclaimer, '', pageUrl);
  return lines.join('\n');
}
