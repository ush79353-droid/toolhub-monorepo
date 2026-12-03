/**
 * Toothpaste Calculator — tube durability, household use, and costs.
 * Portion presets are labeled assumptions, not universal clinical prescriptions.
 */

import {
  DEFAULT_CURRENCY,
  type SupportedCurrency,
} from '@/tools/shared/currency';

export type CapacityUnit = 'ml' | 'l' | 'us-fl-oz' | 'g' | 'oz';
export type PortionUnit = 'ml' | 'g' | 'mg';
export type PortionPreset = 'pea-sized' | 'rice-grain' | 'custom';
export type PeriodUnit = 'days' | 'weeks' | 'months' | 'years';

export const ML_PER_US_FL_OZ = 29.5735295625;
export const G_PER_OZ = 28.349523125;
export const DAYS_PER_MONTH = 30;

/** Illustrative portion volumes (mL) — not clinical prescriptions. */
export const PORTION_PRESET_ML: Record<Exclude<PortionPreset, 'custom'>, number> = {
  'pea-sized': 0.25,
  'rice-grain': 0.05,
};

/** Default density for mass↔volume when user enables conversion (editable). */
export const DEFAULT_DENSITY_G_PER_ML = 1.3;

export const MODEL_NOTE =
  'Usable volume = capacity × (1 − wastage%). Daily use = portion × brushes/person × people. Durability = usable ÷ daily. Tubes required use ceil(). Pea-sized (≈0.25 mL) and rice-grain (≈0.05 mL) are calculator assumptions—not universal clinical doses. Mass↔volume uses your density (default 1.3 g/mL illustration). 30-day months are fixed calculation months.';

export const DISCLAIMER =
  'Planning estimator only—not dental or medical advice. Follow product labels and professional guidance for age-appropriate amounts (e.g., rice-grain under 3; pea-sized often cited for ages 3–6 under caregiver supervision).';

export interface ToothpasteInput {
  detailsOpen: boolean;
  habitsOpen: boolean;
  costOpen: boolean;
  compareOpen: boolean;
  savingsOpen: boolean;
  advancedOpen: boolean;

  capacity: string;
  capacityUnit: CapacityUnit;
  densityGPerMl: string;
  wastagePercent: string;

  portionPreset: PortionPreset;
  toothpastePerBrushing: string;
  portionUnit: PortionUnit;

  dailyBrushesPerPerson: string;
  people: string;
  calculationAmount: string;
  calculationUnit: PeriodUnit;

  includeCost: boolean;
  toothpastePrice: string;
  currency: SupportedCurrency;
  startDate: string;

  includeCompare: boolean;
  productAName: string;
  productACapacityMl: string;
  productAPrice: string;
  productAWastagePercent: string;
  productBName: string;
  productBCapacityMl: string;
  productBPrice: string;
  productBWastagePercent: string;

  includeWastageSavings: boolean;
  improvedWastagePercent: string;
}

export interface ProductCompareRow {
  label: string;
  usableMl: number;
  pricePerMl: number;
  pricePerUsableMl: number;
  costPerBrushing: number;
  durabilityDays: number;
  monthlyPurchaseCost: number;
  yearlyPurchaseCost: number;
}

export interface ToothpasteResult {
  capacityMl: number;
  usableCapacityMl: number;
  wastedCapacityMl: number;
  toothpastePerBrushingMl: number;
  dailyConsumptionMl: number;
  weeklyConsumptionMl: number;
  monthlyConsumptionMl: number;
  yearlyConsumptionMl: number;
  periodDays: number;
  periodConsumptionMl: number;
  tubeDurabilityDays: number | null;
  tubeDurabilityWeeks: number | null;
  tubeDurabilityMonths: number | null;
  depletionDate: string | null;
  tubesRequiredPeriod: number | null;
  monthlyTubesRequired: number | null;
  yearlyTubesRequired: number | null;
  costPerBrushing: number | null;
  costPerPersonPerDay: number | null;
  costPerHouseholdPerDay: number | null;
  costPerMl: number | null;
  costPerUsableMl: number | null;
  monthlyConsumptionCost: number | null;
  yearlyConsumptionCost: number | null;
  periodPurchaseCost: number | null;
  monthlyPurchaseCost: number | null;
  yearlyPurchaseCost: number | null;
  wastageCostShare: number | null;
  compare: ProductCompareRow[] | null;
  savingsExtraUsableMl: number | null;
  savingsDurabilityGainDays: number | null;
  savingsAnnualTubesDelta: number | null;
  savingsAnnualPurchase: number | null;
  recommendations: string[];
  modelNote: string;
  disclaimer: string;
  currency: SupportedCurrency;
}

export type ToothpasteFieldErrors = Partial<
  Record<keyof ToothpasteInput | 'form', string>
>;

export function createEmptyInput(): ToothpasteInput {
  return {
    detailsOpen: true,
    habitsOpen: true,
    costOpen: true,
    compareOpen: false,
    savingsOpen: false,
    advancedOpen: false,

    capacity: '100',
    capacityUnit: 'ml',
    densityGPerMl: String(DEFAULT_DENSITY_G_PER_ML),
    wastagePercent: '10',

    portionPreset: 'pea-sized',
    toothpastePerBrushing: String(PORTION_PRESET_ML['pea-sized']),
    portionUnit: 'ml',

    dailyBrushesPerPerson: '2',
    people: '4',
    calculationAmount: '1',
    calculationUnit: 'months',

    includeCost: true,
    toothpastePrice: '5',
    currency: DEFAULT_CURRENCY,
    startDate: '',

    includeCompare: false,
    productAName: 'Product A',
    productACapacityMl: '100',
    productAPrice: '5',
    productAWastagePercent: '10',
    productBName: 'Product B',
    productBCapacityMl: '150',
    productBPrice: '6.5',
    productBWastagePercent: '10',

    includeWastageSavings: false,
    improvedWastagePercent: '5',
  };
}

export function createBlankInput(): ToothpasteInput {
  const e = createEmptyInput();
  return {
    ...e,
    capacity: '',
    densityGPerMl: '',
    wastagePercent: '',
    toothpastePerBrushing: '',
    dailyBrushesPerPerson: '',
    people: '',
    calculationAmount: '',
    toothpastePrice: '',
    productACapacityMl: '',
    productAPrice: '',
    productAWastagePercent: '',
    productBCapacityMl: '',
    productBPrice: '',
    productBWastagePercent: '',
    improvedWastagePercent: '',
  };
}
