/**
 * Toilet Paper Calculator — household consumption, rolls/packs, supply duration.
 * Presets are illustrative planning estimates, not population averages.
 */

import {
  DEFAULT_CURRENCY,
  type SupportedCurrency,
} from '@/tools/shared/currency';

export type CalculationMode = 'rolls-needed' | 'supply-duration';
export type UsageLevel = 'low' | 'average' | 'high' | 'custom';
export type CustomUsageKind = 'sheets-per-day' | 'rolls-per-month';

/** Reference roll size used to convert roll/month presets into sheets/day. */
export const REFERENCE_SHEETS_PER_ROLL = 200;
export const DAYS_PER_MONTH = 30;

/** Illustrative rolls per person per 30-day month at the reference roll size. */
export const USAGE_ROLLS_PER_MONTH: Record<
  Exclude<UsageLevel, 'custom'>,
  number
> = {
  low: 1,
  average: 2,
  high: 4,
};

export const MODEL_NOTE =
  'Usage presets convert rolls/person/month into sheets/day using a 200-sheet reference roll (low 1, average 2, high 4 per 30 days). Your sheets-per-roll setting then converts sheets into whole rolls and packs to buy. Presets are editable planning estimates—not proven averages. 30-day months are fixed calculation months, not calendar months.';

export const DISCLAIMER =
  'Planning estimator only. Real consumption varies by habits, guests, and product. Environmental factors are user-editable illustrations when enabled—not certified LCA results.';

export interface ToiletPaperInput {
  modeOpen: boolean;
  householdOpen: boolean;
  supplyOpen: boolean;
  inventoryOpen: boolean;
  advancedOpen: boolean;
  costOpen: boolean;
  compareOpen: boolean;
  environmentOpen: boolean;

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
  availablePartialRolls: string;
  partialRollRemainingPercent: string;
  availableUnopenedPacks: string;

  safetyStockPercent: string;
  startDate: string;

  includeCost: boolean;
  pricePerPack: string;
  currency: SupportedCurrency;

  includeCompare: boolean;
  productASheetsPerRoll: string;
  productARollsPerPack: string;
  productAPricePerPack: string;
  productBSheetsPerRoll: string;
  productBRollsPerPack: string;
  productBPricePerPack: string;

  includeEnvironment: boolean;
  massPerSheetGrams: string;
  waterLitersPerGramPaper: string;
  woodKgPerGramPaper: string;
}

export interface ProductCompareRow {
  label: string;
  sheetsPerPack: number;
  pricePerRoll: number;
  pricePer100Sheets: number;
  packsNeeded: number | null;
  totalCost: number | null;
}

export interface ToiletPaperResult {
  mode: CalculationMode;
  sheetsPerPersonPerDay: number;
  householdSheetsPerDay: number;
  sheetsPerWeek: number;
  sheetsPerMonth: number;
  sheetsPerYear: number;

  estimatedSheetsRequired: number | null;
  reserveSheets: number | null;
  totalSheetsIncludingReserve: number | null;
  rollsRequiredExact: number | null;
  rollsRequired: number | null;
  packsRequired: number | null;
  totalSheetsPurchased: number | null;
  leftoverSheets: number | null;
  leftoverRolls: number | null;

  availableSheets: number | null;
  availableRollsEquivalent: number | null;
  supplyDurationDays: number | null;
  supplyDurationWeeks: number | null;
  supplyDurationMonths: number | null;
  estimatedDepletionDate: string | null;

  pricePerRoll: number | null;
  pricePer100Sheets: number | null;
  totalPurchaseCost: number | null;
  dailyCost: number | null;
  monthlyCost: number | null;
  annualCost: number | null;
  costPerPerson: number | null;

  compare: ProductCompareRow[] | null;
  compareSavings: number | null;

  paperMassGrams: number | null;
  waterLiters: number | null;
  woodKg: number | null;

  recommendations: string[];
  modelNote: string;
  disclaimer: string;
  currency: SupportedCurrency;
}

export type ToiletPaperFieldErrors = Partial<
  Record<keyof ToiletPaperInput | 'form', string>
>;

export function createEmptyInput(): ToiletPaperInput {
  return {
    modeOpen: true,
    householdOpen: true,
    supplyOpen: true,
    inventoryOpen: false,
    advancedOpen: false,
    costOpen: false,
    compareOpen: false,
    environmentOpen: false,

    mode: 'rolls-needed',

    people: '4',
    usageLevel: 'average',
    customUsageKind: 'sheets-per-day',
    customSheetsPerPersonPerDay: '13.33',
    customRollsPerPersonPerMonth: '2',

    daysToCalculate: '14',

    sheetsPerRoll: String(REFERENCE_SHEETS_PER_ROLL),
    rollsPerPack: '12',

    availableFullRolls: '12',
    availablePartialRolls: '0',
    partialRollRemainingPercent: '50',
    availableUnopenedPacks: '0',

    safetyStockPercent: '0',
    startDate: '',

    includeCost: false,
    pricePerPack: '15',
    currency: DEFAULT_CURRENCY,

    includeCompare: false,
    productASheetsPerRoll: '200',
    productARollsPerPack: '12',
    productAPricePerPack: '15',
    productBSheetsPerRoll: '300',
    productBRollsPerPack: '12',
    productBPricePerPack: '18',

    includeEnvironment: false,
    massPerSheetGrams: '0.45',
    waterLitersPerGramPaper: '0',
    woodKgPerGramPaper: '0',
  };
}

export function createBlankInput(): ToiletPaperInput {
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
    availablePartialRolls: '',
    partialRollRemainingPercent: '',
    availableUnopenedPacks: '',
    safetyStockPercent: '',
    pricePerPack: '',
    productASheetsPerRoll: '',
    productARollsPerPack: '',
    productAPricePerPack: '',
    productBSheetsPerRoll: '',
    productBRollsPerPack: '',
    productBPricePerPack: '',
    massPerSheetGrams: '',
    waterLitersPerGramPaper: '',
    woodKgPerGramPaper: '',
  };
}

export const EXAMPLE_PATCH: Partial<ToiletPaperInput> = {
  mode: 'rolls-needed',
  people: '4',
  usageLevel: 'average',
  daysToCalculate: '14',
  sheetsPerRoll: '200',
  rollsPerPack: '12',
};
