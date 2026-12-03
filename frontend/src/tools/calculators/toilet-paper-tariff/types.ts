/**
 * Toilet Paper Tariff Calculator — household rolls/packs + tariff scenario costs.
 * Tariffs are ad valorem on customs value; pass-through is a user scenario, not a prediction.
 */

import {
  DEFAULT_CURRENCY,
  type SupportedCurrency,
} from '@/tools/shared/currency';

export type CalculationMode = 'rolls-needed' | 'supply-duration';
export type UsageLevel = 'low' | 'average' | 'high' | 'custom';
export type CustomUsageKind = 'sheets-per-day' | 'rolls-per-month';
export type TradeCountry = 'US' | 'CA' | 'other';

export const REFERENCE_SHEETS_PER_ROLL = 200;
export const DAYS_PER_MONTH = 30;

export const USAGE_ROLLS_PER_MONTH: Record<
  Exclude<UsageLevel, 'custom'>,
  number
> = {
  low: 1,
  average: 2,
  high: 4,
};

export const MODEL_NOTE =
  'Usage presets convert reference rolls/person/month (200-sheet roll: low 1, average 2, high 4 per 30 days) into sheets/day. Customs duty = customs value × tariff rate. Modeled retail impact = duty × pass-through % — pass-through is a scenario assumption, not observed pricing. Retail shelf price is not treated as customs value unless you enter it as the customs-value field. Exchange rates and tariff rates are user-supplied illustrations—not live legal rates.';

export const DISCLAIMER =
  'Planning and scenario tool only. Does not provide customs advice, classify HS codes, or predict retailer prices. Verify current duties with authoritative customs sources. Presets are not population averages.';

export interface ToiletPaperTariffInput {
  modeOpen: boolean;
  householdOpen: boolean;
  supplyOpen: boolean;
  tariffOpen: boolean;
  compareOpen: boolean;
  scenarioOpen: boolean;
  advancedOpen: boolean;

  mode: CalculationMode;

  people: string;
  usageLevel: UsageLevel;
  customUsageKind: CustomUsageKind;
  customSheetsPerPersonPerDay: string;
  customRollsPerPersonPerMonth: string;

  daysToCalculate: string;
  sheetsPerRoll: string;
  rollsPerPack: string;

  availableFullRolls: string;
  availableUnopenedPacks: string;
  safetyStockPercent: string;
  startDate: string;

  includeTariff: boolean;
  originCountry: TradeCountry;
  destinationCountry: TradeCountry;
  baselinePricePerPack: string;
  customsValuePerPack: string;
  /** When true, copy baseline pack price into customs-value math (explicit proxy). */
  useRetailAsCustomsProxy: boolean;
  tariffRatePercent: string;
  tariffPassThroughPercent: string;
  additionalImportChargesPerPack: string;
  salesTaxRatePercent: string;
  currency: SupportedCurrency;

  includeUsCanadaCompare: boolean;
  usPricePerPack: string;
  usRollsPerPack: string;
  usSheetsPerRoll: string;
  caPricePerPack: string;
  caRollsPerPack: string;
  caSheetsPerRoll: string;
  /** CAD per 1 USD — user-supplied; not live FX. */
  cadPerUsd: string;

  includeDomesticCompare: boolean;
  domesticPricePerPack: string;
  domesticRollsPerPack: string;
  domesticSheetsPerRoll: string;

  includeScenarios: boolean;
  altTariffRatePercent: string;
  altPassThroughPercent: string;
}

export interface ScenarioRow {
  label: string;
  tariffRatePercent: number;
  passThroughPercent: number;
  dutyPerPack: number;
  consumerIncreasePerPack: number;
  adjustedPricePerPack: number;
  totalCost: number;
}

export interface ProductNormRow {
  label: string;
  pricePerRoll: number;
  pricePer100Sheets: number;
  packsNeeded: number;
  totalCost: number;
  currencyNote: string;
}

export interface ToiletPaperTariffResult {
  mode: CalculationMode;
  sheetsPerPersonPerDay: number;
  dailyConsumption: number;
  weeklyConsumption: number;
  monthlyConsumption: number;
  yearlyConsumption: number;

  requiredSheets: number | null;
  reserveSheets: number | null;
  totalSheetsIncludingReserve: number | null;
  rollsRequired: number | null;
  packsRequired: number | null;
  leftoverSheets: number | null;

  availableSheets: number | null;
  supplyDurationDays: number | null;
  supplyDurationWeeks: number | null;
  supplyDurationMonths: number | null;
  estimatedDepletionDate: string | null;

  baselinePricePerPack: number | null;
  customsValuePerPack: number | null;
  tariffRatePercent: number | null;
  tariffPassThroughPercent: number | null;
  tariffAmountPerPack: number | null;
  estimatedConsumerIncreasePerPack: number | null;
  additionalImportChargesPerPack: number | null;
  salesTaxPerPack: number | null;
  adjustedPricePerPack: number | null;

  pricePerRoll: number | null;
  pricePer100Sheets: number | null;

  totalCostBeforeTariff: number | null;
  totalCostAfterTariff: number | null;
  additionalHouseholdCost: number | null;

  monthlyCostBefore: number | null;
  monthlyCostAfter: number | null;
  monthlyCostDifference: number | null;
  yearlyCostBefore: number | null;
  yearlyCostAfter: number | null;
  yearlyCostDifference: number | null;

  usCanadaRows: ProductNormRow[] | null;
  domesticImportedRows: ProductNormRow[] | null;
  estimatedSavings: number | null;
  savingsLabel: 'savings' | 'extra-expense' | null;

  scenarioRows: ScenarioRow[] | null;
  passThroughRows: ScenarioRow[] | null;

  recommendations: string[];
  modelNote: string;
  disclaimer: string;
  currency: SupportedCurrency;
}

export type ToiletPaperTariffFieldErrors = Partial<
  Record<keyof ToiletPaperTariffInput | 'form', string>
>;

export function createEmptyInput(): ToiletPaperTariffInput {
  return {
    modeOpen: true,
    householdOpen: true,
    supplyOpen: true,
    tariffOpen: true,
    compareOpen: false,
    scenarioOpen: false,
    advancedOpen: false,

    mode: 'rolls-needed',
    people: '4',
    usageLevel: 'average',
    customUsageKind: 'sheets-per-day',
    customSheetsPerPersonPerDay: '13.33',
    customRollsPerPersonPerMonth: '2',

    daysToCalculate: '14',
    sheetsPerRoll: String(REFERENCE_SHEETS_PER_ROLL),
    rollsPerPack: '18',

    availableFullRolls: '12',
    availableUnopenedPacks: '0',
    safetyStockPercent: '0',
    startDate: '',

    includeTariff: true,
    originCountry: 'CA',
    destinationCountry: 'US',
    baselinePricePerPack: '12',
    customsValuePerPack: '8',
    useRetailAsCustomsProxy: false,
    tariffRatePercent: '10',
    tariffPassThroughPercent: '75',
    additionalImportChargesPerPack: '0',
    salesTaxRatePercent: '0',
    currency: DEFAULT_CURRENCY,

    includeUsCanadaCompare: false,
    usPricePerPack: '12',
    usRollsPerPack: '18',
    usSheetsPerRoll: '200',
    caPricePerPack: '16',
    caRollsPerPack: '18',
    caSheetsPerRoll: '200',
    cadPerUsd: '1.35',

    includeDomesticCompare: false,
    domesticPricePerPack: '11',
    domesticRollsPerPack: '18',
    domesticSheetsPerRoll: '200',

    includeScenarios: false,
    altTariffRatePercent: '25',
    altPassThroughPercent: '50',
  };
}

export function createBlankInput(): ToiletPaperTariffInput {
  const e = createEmptyInput();
  return {
    ...e,
    people: '',
    customSheetsPerPersonPerDay: '',
    customRollsPerPersonPerMonth: '',
    daysToCalculate: '',
    sheetsPerRoll: '',
    rollsPerPack: '',
    availableFullRolls: '',
    availableUnopenedPacks: '',
    safetyStockPercent: '',
    baselinePricePerPack: '',
    customsValuePerPack: '',
    tariffRatePercent: '',
    tariffPassThroughPercent: '',
    additionalImportChargesPerPack: '',
    salesTaxRatePercent: '',
    usPricePerPack: '',
    usRollsPerPack: '',
    usSheetsPerRoll: '',
    caPricePerPack: '',
    caRollsPerPack: '',
    caSheetsPerRoll: '',
    cadPerUsd: '',
    domesticPricePerPack: '',
    domesticRollsPerPack: '',
    domesticSheetsPerRoll: '',
    altTariffRatePercent: '',
    altPassThroughPercent: '',
  };
}
