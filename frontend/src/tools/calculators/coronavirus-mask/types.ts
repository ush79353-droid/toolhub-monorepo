/**
 * Coronavirus Mask Calculator — quantity & budget planning only.
 * Not a medical diagnosis tool; not a measure of COVID-19 infection risk.
 */

import {
  DEFAULT_CURRENCY,
  type SupportedCurrency,
} from '@/tools/shared/currency';

export type MaskType =
  | 'surgical'
  | 'disposable-respirator'
  | 'reusable-respirator'
  | 'cloth'
  | 'custom';

export type MaskUsageModel = 'disposable' | 'reusable';

export type PlanningUnit = 'days' | 'weeks' | 'months' | 'years';

export type MasksPerDayMode = 'direct' | 'hours';

export interface MaskTypeMeta {
  id: MaskType;
  label: string;
  defaultModel: MaskUsageModel;
  note: string;
}

export const MASK_TYPES: readonly MaskTypeMeta[] = [
  {
    id: 'surgical',
    label: 'Disposable surgical / medical mask',
    defaultModel: 'disposable',
    note: 'Do not wash or reuse disposable surgical masks as if they were cloth.',
  },
  {
    id: 'disposable-respirator',
    label: 'Disposable respirator (e.g. N95 / KN95 / FFP2 class)',
    defaultModel: 'disposable',
    note: 'Names are not proof of certification. Follow workplace fit testing and manufacturer instructions—do not invent reuse counts.',
  },
  {
    id: 'reusable-respirator',
    label: 'Reusable respirator',
    defaultModel: 'reusable',
    note: 'Filter/cartridge replacement is product-specific. Cloth masks are not equivalent protection.',
  },
  {
    id: 'cloth',
    label: 'Reusable cloth mask',
    defaultModel: 'reusable',
    note: 'Cloth masks are not equivalent to a properly fitted, approved respirator.',
  },
  {
    id: 'custom',
    label: 'Other / custom mask',
    defaultModel: 'disposable',
    note: 'Enter your own planning assumptions; this tool does not certify protection.',
  },
] as const;

/** Average month length for labeled monthly estimates (not exact calendar months). */
export const DAYS_PER_AVG_MONTH = 365.2425 / 12;
export const DAYS_PER_YEAR = 365.2425;
export const WEEKS_PER_YEAR = 52;

export const MODEL_NOTE =
  'Estimates count planned mask uses and purchase cost under your schedule. Hours-per-mask and cleaning intervals are planning assumptions—not medically certified safe-use durations. Replace earlier when damaged, soiled, wet, or otherwise unsuitable per guidance. Cost comparisons do not imply equal protection across mask types.';

export const DISCLAIMER =
  'Planning and budgeting tool only—not medical advice, not a COVID-19 risk estimate, and not a guarantee of protection. Follow current CDC/WHO/occupational guidance, manufacturer instructions, and workplace protocols (including fit testing where required).';

export interface CoronavirusMaskInput {
  detailsOpen: boolean;
  costOpen: boolean;
  bulkOpen: boolean;
  reusableOpen: boolean;
  householdOpen: boolean;

  maskType: MaskType;
  usageModel: MaskUsageModel;
  customLabel: string;

  masksPerDayMode: MasksPerDayMode;
  masksPerActiveDay: string;
  wearHoursPerDay: string;
  hoursPerMask: string;

  activeDaysPerWeek: string;
  planningAmount: string;
  planningUnit: PlanningUnit;
  useDateRange: boolean;
  startDate: string;
  endDate: string;

  pricePerMask: string;
  currency: SupportedCurrency;
  existingInventory: string;

  bulkEnabled: boolean;
  masksPerBox: string;
  pricePerBox: string;
  existingBoxes: string;

  /** Reusable */
  peopleCount: string;
  simultaneousMasks: string;
  cleaningIntervalDays: string;
  cleaningTurnaroundDays: string;
  spareReserve: string;
  filterReplacementsPeriod: string;
  filterPriceEach: string;

  /** Household disposable multiplier (shared schedule) */
  householdEnabled: boolean;
  householdPeople: string;
}

export interface BoxPlanResult {
  boxesToBuy: number;
  masksFromBoxes: number;
  surplusMasks: number;
  boxPurchaseCost: number;
  effectivePricePerMask: number | null;
}

export interface ReusablePlanResult {
  inventoryNeeded: number;
  initialPurchaseMasks: number;
  initialPurchaseCost: number;
  filterCostInPeriod: number | null;
  rotationNote: string;
}

export interface CoronavirusMaskResult {
  usageModel: MaskUsageModel;
  maskType: MaskType;
  masksPerActiveDay: number;
  activeUsageDays: number;
  planningDays: number;
  isEstimateFromWeekly: boolean;

  totalMaskUsage: number;
  existingInventory: number;
  additionalMasksToBuy: number;

  totalPurchaseCost: number;
  totalConsumptionValue: number;

  estimatedDailyUsage: number;
  estimatedWeeklyUsage: number;
  estimatedMonthlyUsage: number;
  estimatedAnnualUsage: number;

  estimatedDailyCost: number;
  estimatedWeeklyCost: number;
  estimatedMonthlyCost: number;
  estimatedAnnualCost: number;

  boxPlan: BoxPlanResult | null;
  reusable: ReusablePlanResult | null;

  householdPeople: number;
  perPersonUsage: number | null;

  disposableVsReusableNote: string | null;
  recommendations: string[];
  modelNote: string;
  disclaimer: string;
  currency: SupportedCurrency;
}

export type CoronavirusMaskFieldErrors = Partial<
  Record<keyof CoronavirusMaskInput | 'form' | 'dates', string>
>;

export function createEmptyInput(): CoronavirusMaskInput {
  return {
    detailsOpen: true,
    costOpen: true,
    bulkOpen: false,
    reusableOpen: false,
    householdOpen: false,
    maskType: 'surgical',
    usageModel: 'disposable',
    customLabel: '',
    masksPerDayMode: 'direct',
    masksPerActiveDay: '2',
    wearHoursPerDay: '8',
    hoursPerMask: '4',
    activeDaysPerWeek: '5',
    planningAmount: '30',
    planningUnit: 'days',
    useDateRange: false,
    startDate: '',
    endDate: '',
    pricePerMask: '0.50',
    currency: DEFAULT_CURRENCY,
    existingInventory: '0',
    bulkEnabled: false,
    masksPerBox: '50',
    pricePerBox: '20',
    existingBoxes: '0',
    peopleCount: '1',
    simultaneousMasks: '1',
    cleaningIntervalDays: '1',
    cleaningTurnaroundDays: '1',
    spareReserve: '1',
    filterReplacementsPeriod: '',
    filterPriceEach: '',
    householdEnabled: false,
    householdPeople: '1',
  };
}

export function createBlankInput(): CoronavirusMaskInput {
  const e = createEmptyInput();
  return {
    ...e,
    masksPerActiveDay: '',
    wearHoursPerDay: '',
    hoursPerMask: '',
    activeDaysPerWeek: '',
    planningAmount: '',
    startDate: '',
    endDate: '',
    pricePerMask: '',
    existingInventory: '',
    masksPerBox: '',
    pricePerBox: '',
    existingBoxes: '',
    peopleCount: '',
    simultaneousMasks: '',
    cleaningIntervalDays: '',
    cleaningTurnaroundDays: '',
    spareReserve: '',
    filterReplacementsPeriod: '',
    filterPriceEach: '',
    householdPeople: '',
  };
}

export const EXAMPLE_PATCH: Partial<CoronavirusMaskInput> = {
  maskType: 'surgical',
  usageModel: 'disposable',
  masksPerDayMode: 'direct',
  masksPerActiveDay: '2',
  activeDaysPerWeek: '5',
  planningAmount: '30',
  planningUnit: 'days',
  pricePerMask: '0.50',
  existingInventory: '5',
};
