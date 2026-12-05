/**
 * Toilet paper tariff — pure consumption + duty/pass-through engine (no React / I/O).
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
  type ProductNormRow,
  type ScenarioRow,
  type ToiletPaperTariffResult,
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
  if (customKind === 'sheets-per-day') return customSheetsPerDay;
  return (customRollsPerMonth * REFERENCE_SHEETS_PER_ROLL) / DAYS_PER_MONTH;
}

export function calculateHouseholdConsumption(
  people: number,
  sheetsPerPersonPerDay: number
): number {
  return people * sheetsPerPersonPerDay;
}

export function calculateRequiredSheets(
  people: number,
  sheetsPerPersonPerDay: number,
  days: number
): number {
  return people * sheetsPerPersonPerDay * days;
}

export function calculateRequiredRolls(
  totalSheets: number,
  sheetsPerRoll: number
): number {
  if (!(sheetsPerRoll > 0)) throw new Error('Invalid sheets per roll');
  return Math.ceil(totalSheets / sheetsPerRoll - 1e-12);
}

export function calculateRequiredPacks(
  rollsNeeded: number,
  rollsPerPack: number
): number {
  if (!(rollsPerPack > 0)) throw new Error('Invalid rolls per pack');
  if (!(rollsNeeded > 0)) return 0;
  return Math.ceil(rollsNeeded / rollsPerPack - 1e-12);
}

export function calculateSupplyDuration(
  availableSheets: number,
  dailyConsumption: number
): number {
  if (!(dailyConsumption > 0)) throw new Error('Invalid daily usage');
  return availableSheets / dailyConsumption;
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
  const sheets = rollsPerPack * sheetsPerRoll;
  if (!(sheets > 0)) throw new Error('Invalid sheets per pack');
  return (pricePerPack / sheets) * 100;
}

/** Ad valorem duty on customs value. */
export function calculateCustomsDuty(
  customsValue: number,
  tariffRatePercent: number
): number {
  return customsValue * (tariffRatePercent / 100);
}

export function calculateTariffPassThrough(
  dutyAmount: number,
  passThroughPercent: number
): number {
  return dutyAmount * (passThroughPercent / 100);
}

export function calculateAdjustedRetailPrice(params: {
  baselineRetail: number;
  consumerIncreaseFromDuty: number;
  additionalImportCharges: number;
  salesTaxRatePercent: number;
}): number {
  const preTax =
    params.baselineRetail +
    params.consumerIncreaseFromDuty +
    params.additionalImportCharges;
  return preTax * (1 + params.salesTaxRatePercent / 100);
}

export function calculateCostBeforeTariff(
  packs: number,
  baselinePrice: number
): number {
  return packs * baselinePrice;
}

export function calculateCostAfterTariff(
  packs: number,
  adjustedPrice: number
): number {
  return packs * adjustedPrice;
}

export function calculateAdditionalHouseholdCost(
  after: number,
  before: number
): number {
  return after - before;
}

export function calculateMonthlyExpense(
  monthlySheets: number,
  costPerSheet: number
): number {
  return monthlySheets * costPerSheet;
}

export function calculateAnnualExpense(
  yearlySheets: number,
  costPerSheet: number
): number {
  return yearlySheets * costPerSheet;
}

export function calculatePotentialSavings(
  costA: number,
  costB: number
): { difference: number; label: 'savings' | 'extra-expense' } {
  const difference = costA - costB;
  return {
    difference: Math.abs(difference),
    label: difference >= 0 ? 'savings' : 'extra-expense',
  };
}

export function calculateDepletionDate(
  startDateIso: string,
  durationDays: number
): string | null {
  const t = startDateIso.trim();
  if (!t) return null;
  const start = new Date(`${t}T12:00:00`);
  if (Number.isNaN(start.getTime())) return null;
  const end = new Date(
    start.getTime() + Math.floor(durationDays * 24 * 60 * 60 * 1000)
  );
  return end.toISOString().slice(0, 10);
}

export function buildProductNormRow(params: {
  label: string;
  pricePerPack: number;
  rollsPerPack: number;
  sheetsPerRoll: number;
  sheetsNeeded: number;
  currencyNote: string;
}): ProductNormRow {
  const packsNeeded = Math.ceil(
    params.sheetsNeeded /
      (params.rollsPerPack * params.sheetsPerRoll) -
      1e-12
  );
  return {
    label: params.label,
    pricePerRoll: calculatePricePerRoll(
      params.pricePerPack,
      params.rollsPerPack
    ),
    pricePer100Sheets: calculatePricePer100Sheets(
      params.pricePerPack,
      params.rollsPerPack,
      params.sheetsPerRoll
    ),
    packsNeeded,
    totalCost: packsNeeded * params.pricePerPack,
    currencyNote: params.currencyNote,
  };
}

export function calculateTariffScenarioComparison(params: {
  customsValue: number;
  baselineRetail: number;
  additionalCharges: number;
  salesTaxRatePercent: number;
  packs: number;
  rates: { label: string; tariffRatePercent: number; passThroughPercent: number }[];
}): ScenarioRow[] {
  return params.rates.map((r) => {
    const duty = calculateCustomsDuty(
      params.customsValue,
      r.tariffRatePercent
    );
    const increase = calculateTariffPassThrough(duty, r.passThroughPercent);
    const adjusted = calculateAdjustedRetailPrice({
      baselineRetail: params.baselineRetail,
      consumerIncreaseFromDuty: increase,
      additionalImportCharges: params.additionalCharges,
      salesTaxRatePercent: params.salesTaxRatePercent,
    });
    return {
      label: r.label,
      tariffRatePercent: r.tariffRatePercent,
      passThroughPercent: r.passThroughPercent,
      dutyPerPack: duty,
      consumerIncreasePerPack: increase,
      adjustedPricePerPack: adjusted,
      totalCost: calculateCostAfterTariff(params.packs, adjusted),
    };
  });
}

export interface ToiletPaperTariffCalcParams {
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
  availableUnopenedPacks: number;
  safetyStockFraction: number;
  startDate: string;

  includeTariff: boolean;
  baselinePricePerPack: number;
  customsValuePerPack: number;
  useRetailAsCustomsProxy: boolean;
  tariffRatePercent: number;
  tariffPassThroughPercent: number;
  additionalImportChargesPerPack: number;
  salesTaxRatePercent: number;
  currency: SupportedCurrency;

  includeUsCanadaCompare: boolean;
  usPricePerPack: number;
  usRollsPerPack: number;
  usSheetsPerRoll: number;
  caPricePerPack: number;
  caRollsPerPack: number;
  caSheetsPerRoll: number;
  cadPerUsd: number;

  includeDomesticCompare: boolean;
  domesticPricePerPack: number;
  domesticRollsPerPack: number;
  domesticSheetsPerRoll: number;

  includeScenarios: boolean;
  altTariffRatePercent: number;
  altPassThroughPercent: number;
}

export function calculateToiletPaperTariff(
  params: ToiletPaperTariffCalcParams
): ToiletPaperTariffResult {
  const sheetsPerPersonPerDay = calculateSheetsPerPersonPerDay(
    params.usageLevel,
    params.customUsageKind,
    params.customSheetsPerPersonPerDay,
    params.customRollsPerPersonPerMonth
  );
  const dailyConsumption = calculateHouseholdConsumption(
    params.people,
    sheetsPerPersonPerDay
  );
  const weeklyConsumption = dailyConsumption * 7;
  const monthlyConsumption = dailyConsumption * DAYS_PER_MONTH;
  const yearlyConsumption = dailyConsumption * 365;

  const recommendations: string[] = [
    'Customs duty uses your customs-value field—not shelf price—unless you enable the retail-as-proxy option.',
    'Pass-through % is a modeling assumption; retailers may absorb all, some, or none of a duty.',
  ];

  let requiredSheets: number | null = null;
  let reserveSheets: number | null = null;
  let totalSheetsIncludingReserve: number | null = null;
  let rollsRequired: number | null = null;
  let packsRequired: number | null = null;
  let leftoverSheets: number | null = null;

  let availableSheets: number | null = null;
  let supplyDurationDays: number | null = null;
  let supplyDurationWeeks: number | null = null;
  let supplyDurationMonths: number | null = null;
  let estimatedDepletionDate: string | null = null;

  if (params.mode === 'rolls-needed') {
    requiredSheets = calculateRequiredSheets(
      params.people,
      sheetsPerPersonPerDay,
      params.daysToCalculate
    );
    reserveSheets = requiredSheets * params.safetyStockFraction;
    totalSheetsIncludingReserve = requiredSheets + reserveSheets;
    rollsRequired = calculateRequiredRolls(
      totalSheetsIncludingReserve,
      params.sheetsPerRoll
    );
    packsRequired = calculateRequiredPacks(
      rollsRequired,
      params.rollsPerPack
    );
    const purchased =
      packsRequired * params.rollsPerPack * params.sheetsPerRoll;
    leftoverSheets = Math.max(0, purchased - totalSheetsIncludingReserve);
  } else {
    availableSheets =
      params.availableFullRolls * params.sheetsPerRoll +
      params.availableUnopenedPacks *
        params.rollsPerPack *
        params.sheetsPerRoll;
    supplyDurationDays = calculateSupplyDuration(
      availableSheets,
      dailyConsumption
    );
    supplyDurationWeeks = supplyDurationDays / 7;
    supplyDurationMonths = supplyDurationDays / DAYS_PER_MONTH;
    estimatedDepletionDate = calculateDepletionDate(
      params.startDate,
      supplyDurationDays
    );
  }

  const packsForCost =
    packsRequired ??
    Math.max(
      1,
      calculateRequiredPacks(
        calculateRequiredRolls(monthlyConsumption, params.sheetsPerRoll),
        params.rollsPerPack
      )
    );

  const sheetsForCompare =
    totalSheetsIncludingReserve ??
    availableSheets ??
    monthlyConsumption;

  let baselinePricePerPack: number | null = null;
  let customsValuePerPack: number | null = null;
  let tariffRatePercent: number | null = null;
  let tariffPassThroughPercent: number | null = null;
  let tariffAmountPerPack: number | null = null;
  let estimatedConsumerIncreasePerPack: number | null = null;
  let additionalImportChargesPerPack: number | null = null;
  let salesTaxPerPack: number | null = null;
  let adjustedPricePerPack: number | null = null;
  let pricePerRoll: number | null = null;
  let pricePer100Sheets: number | null = null;
  let totalCostBeforeTariff: number | null = null;
  let totalCostAfterTariff: number | null = null;
  let additionalHouseholdCost: number | null = null;
  let monthlyCostBefore: number | null = null;
  let monthlyCostAfter: number | null = null;
  let monthlyCostDifference: number | null = null;
  let yearlyCostBefore: number | null = null;
  let yearlyCostAfter: number | null = null;
  let yearlyCostDifference: number | null = null;
  let scenarioRows: ScenarioRow[] | null = null;
  let passThroughRows: ScenarioRow[] | null = null;

  if (params.includeTariff) {
    baselinePricePerPack = params.baselinePricePerPack;
    customsValuePerPack = params.useRetailAsCustomsProxy
      ? params.baselinePricePerPack
      : params.customsValuePerPack;
    if (params.useRetailAsCustomsProxy) {
      recommendations.push(
        'Retail-as-customs proxy is enabled—duty is illustrative only, not a customs filing basis.'
      );
    }
    tariffRatePercent = params.tariffRatePercent;
    tariffPassThroughPercent = params.tariffPassThroughPercent;
    tariffAmountPerPack = calculateCustomsDuty(
      customsValuePerPack,
      params.tariffRatePercent
    );
    estimatedConsumerIncreasePerPack = calculateTariffPassThrough(
      tariffAmountPerPack,
      params.tariffPassThroughPercent
    );
    additionalImportChargesPerPack = params.additionalImportChargesPerPack;
    const preTaxAdjusted =
      params.baselinePricePerPack +
      estimatedConsumerIncreasePerPack +
      params.additionalImportChargesPerPack;
    salesTaxPerPack = preTaxAdjusted * (params.salesTaxRatePercent / 100);
    adjustedPricePerPack = calculateAdjustedRetailPrice({
      baselineRetail: params.baselinePricePerPack,
      consumerIncreaseFromDuty: estimatedConsumerIncreasePerPack,
      additionalImportCharges: params.additionalImportChargesPerPack,
      salesTaxRatePercent: params.salesTaxRatePercent,
    });

    pricePerRoll = calculatePricePerRoll(
      adjustedPricePerPack,
      params.rollsPerPack
    );
    pricePer100Sheets = calculatePricePer100Sheets(
      adjustedPricePerPack,
      params.rollsPerPack,
      params.sheetsPerRoll
    );

    totalCostBeforeTariff = calculateCostBeforeTariff(
      packsForCost,
      params.baselinePricePerPack
    );
    totalCostAfterTariff = calculateCostAfterTariff(
      packsForCost,
      adjustedPricePerPack
    );
    additionalHouseholdCost = calculateAdditionalHouseholdCost(
      totalCostAfterTariff,
      totalCostBeforeTariff
    );

    const costPerSheetBefore =
      params.baselinePricePerPack /
      (params.rollsPerPack * params.sheetsPerRoll);
    const costPerSheetAfter =
      adjustedPricePerPack / (params.rollsPerPack * params.sheetsPerRoll);
    monthlyCostBefore = calculateMonthlyExpense(
      monthlyConsumption,
      costPerSheetBefore
    );
    monthlyCostAfter = calculateMonthlyExpense(
      monthlyConsumption,
      costPerSheetAfter
    );
    monthlyCostDifference = monthlyCostAfter - monthlyCostBefore;
    yearlyCostBefore = calculateAnnualExpense(
      yearlyConsumption,
      costPerSheetBefore
    );
    yearlyCostAfter = calculateAnnualExpense(
      yearlyConsumption,
      costPerSheetAfter
    );
    yearlyCostDifference = yearlyCostAfter - yearlyCostBefore;

    if (params.includeScenarios) {
      scenarioRows = calculateTariffScenarioComparison({
        customsValue: customsValuePerPack,
        baselineRetail: params.baselinePricePerPack,
        additionalCharges: params.additionalImportChargesPerPack,
        salesTaxRatePercent: params.salesTaxRatePercent,
        packs: packsForCost,
        rates: [
          {
            label: '0% tariff',
            tariffRatePercent: 0,
            passThroughPercent: params.tariffPassThroughPercent,
          },
          {
            label: '5% tariff',
            tariffRatePercent: 5,
            passThroughPercent: params.tariffPassThroughPercent,
          },
          {
            label: '10% tariff',
            tariffRatePercent: 10,
            passThroughPercent: params.tariffPassThroughPercent,
          },
          {
            label: '15% tariff',
            tariffRatePercent: 15,
            passThroughPercent: params.tariffPassThroughPercent,
          },
          {
            label: '20% tariff',
            tariffRatePercent: 20,
            passThroughPercent: params.tariffPassThroughPercent,
          },
          {
            label: '25% tariff',
            tariffRatePercent: 25,
            passThroughPercent: params.tariffPassThroughPercent,
          },
          {
            label: 'Alt tariff',
            tariffRatePercent: params.altTariffRatePercent,
            passThroughPercent: params.tariffPassThroughPercent,
          },
        ],
      });
      passThroughRows = calculateTariffScenarioComparison({
        customsValue: customsValuePerPack,
        baselineRetail: params.baselinePricePerPack,
        additionalCharges: params.additionalImportChargesPerPack,
        salesTaxRatePercent: params.salesTaxRatePercent,
        packs: packsForCost,
        rates: [0, 25, 50, 75, 100, params.altPassThroughPercent].map(
          (p, i) => ({
            label: i < 5 ? `${p}% pass-through` : 'Alt pass-through',
            tariffRatePercent: params.tariffRatePercent,
            passThroughPercent: p,
          })
        ),
      });
    }
  }

  let usCanadaRows: ProductNormRow[] | null = null;
  if (params.includeUsCanadaCompare) {
    const caInUsd = params.caPricePerPack / params.cadPerUsd;
    usCanadaRows = [
      buildProductNormRow({
        label: 'United States (USD)',
        pricePerPack: params.usPricePerPack,
        rollsPerPack: params.usRollsPerPack,
        sheetsPerRoll: params.usSheetsPerRoll,
        sheetsNeeded: sheetsForCompare,
        currencyNote: 'USD as entered',
      }),
      buildProductNormRow({
        label: 'Canada (normalized to USD)',
        pricePerPack: caInUsd,
        rollsPerPack: params.caRollsPerPack,
        sheetsPerRoll: params.caSheetsPerRoll,
        sheetsNeeded: sheetsForCompare,
        currencyNote: `CAD ${params.caPricePerPack} ÷ ${params.cadPerUsd} CAD/USD (user rate)`,
      }),
    ];
  }

  let domesticImportedRows: ProductNormRow[] | null = null;
  let estimatedSavings: number | null = null;
  let savingsLabel: 'savings' | 'extra-expense' | null = null;
  if (params.includeDomesticCompare && params.includeTariff) {
    const importedPrice =
      adjustedPricePerPack ?? params.baselinePricePerPack;
    domesticImportedRows = [
      buildProductNormRow({
        label: 'Domestic alternative',
        pricePerPack: params.domesticPricePerPack,
        rollsPerPack: params.domesticRollsPerPack,
        sheetsPerRoll: params.domesticSheetsPerRoll,
        sheetsNeeded: sheetsForCompare,
        currencyNote: 'Same display currency',
      }),
      buildProductNormRow({
        label: 'Imported (modeled after tariff)',
        pricePerPack: importedPrice,
        rollsPerPack: params.rollsPerPack,
        sheetsPerRoll: params.sheetsPerRoll,
        sheetsNeeded: sheetsForCompare,
        currencyNote: 'Modeled adjusted pack price',
      }),
    ];
    const sav = calculatePotentialSavings(
      domesticImportedRows[1].totalCost,
      domesticImportedRows[0].totalCost
    );
    // Positive difference when imported costs more than domestic → savings by choosing domestic
    estimatedSavings = sav.difference;
    savingsLabel =
      domesticImportedRows[1].totalCost >= domesticImportedRows[0].totalCost
        ? 'savings'
        : 'extra-expense';
  }

  return {
    mode: params.mode,
    sheetsPerPersonPerDay,
    dailyConsumption,
    weeklyConsumption,
    monthlyConsumption,
    yearlyConsumption,
    requiredSheets,
    reserveSheets,
    totalSheetsIncludingReserve,
    rollsRequired,
    packsRequired,
    leftoverSheets,
    availableSheets,
    supplyDurationDays,
    supplyDurationWeeks,
    supplyDurationMonths,
    estimatedDepletionDate,
    baselinePricePerPack,
    customsValuePerPack,
    tariffRatePercent,
    tariffPassThroughPercent,
    tariffAmountPerPack,
    estimatedConsumerIncreasePerPack,
    additionalImportChargesPerPack,
    salesTaxPerPack,
    adjustedPricePerPack,
    pricePerRoll,
    pricePer100Sheets,
    totalCostBeforeTariff,
    totalCostAfterTariff,
    additionalHouseholdCost,
    monthlyCostBefore,
    monthlyCostAfter,
    monthlyCostDifference,
    yearlyCostBefore,
    yearlyCostAfter,
    yearlyCostDifference,
    usCanadaRows,
    domesticImportedRows,
    estimatedSavings,
    savingsLabel,
    scenarioRows,
    passThroughRows,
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

export function formatDays(n: number): string {
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 1,
  }).format(n);
}

export function formatResultSummary(
  result: ToiletPaperTariffResult,
  pageUrl: string
): string {
  const lines = [
    'Toilet Paper Tariff Calculator — Omega Calculators',
    '',
    `Mode: ${
      result.mode === 'rolls-needed'
        ? 'How many rolls do I need?'
        : 'How long will my supplies last?'
    }`,
    `Daily household use: ${formatSheets(result.dailyConsumption)} sheets`,
  ];

  if (result.mode === 'rolls-needed') {
    lines.push(
      `Sheets required: ${formatSheets(result.requiredSheets ?? 0)}`,
      `Rolls required: ${result.rollsRequired ?? 0}`,
      `Packs required: ${result.packsRequired ?? 0}`
    );
  } else {
    lines.push(
      `Available sheets: ${formatSheets(result.availableSheets ?? 0)}`,
      `Supply duration: ${formatDays(result.supplyDurationDays ?? 0)} days`
    );
  }

  if (result.baselinePricePerPack != null) {
    lines.push(
      `Baseline pack price: ${formatCurrencyValue(result.baselinePricePerPack, result.currency)}`,
      `Customs value / pack: ${formatCurrencyValue(result.customsValuePerPack ?? 0, result.currency)}`,
      `Tariff rate: ${result.tariffRatePercent ?? 0}%`,
      `Duty / pack: ${formatCurrencyValue(result.tariffAmountPerPack ?? 0, result.currency)}`,
      `Pass-through: ${result.tariffPassThroughPercent ?? 0}%`,
      `Modeled pack price: ${formatCurrencyValue(result.adjustedPricePerPack ?? 0, result.currency)}`,
      `Total before tariff impact: ${formatCurrencyValue(result.totalCostBeforeTariff ?? 0, result.currency)}`,
      `Total after tariff impact: ${formatCurrencyValue(result.totalCostAfterTariff ?? 0, result.currency)}`,
      `Additional household cost: ${formatCurrencyValue(result.additionalHouseholdCost ?? 0, result.currency)}`
    );
  }

  lines.push('', result.modelNote, result.disclaimer, '', pageUrl);
  return lines.join('\n');
}
