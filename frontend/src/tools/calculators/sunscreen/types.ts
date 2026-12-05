/**
 * Sunscreen Calculator — quantity estimator from BSA × coverage × density.
 * Not medical advice; does not guarantee sunburn or skin-cancer protection.
 */

import {
  DEFAULT_CURRENCY,
  type SupportedCurrency,
} from '@/tools/shared/currency';

export type AgeGroup = 'adult' | 'child';

export type BodyCoverage =
  | 'full-body'
  | 'face-neck'
  | 'face-neck-ears'
  | 'arms'
  | 'legs'
  | 'arms-legs'
  | 'custom';

export type WeightUnit = 'kg' | 'lb';
export type HeightUnit = 'cm' | 'm' | 'in' | 'ft';
export type PackageUnit = 'g' | 'ml' | 'us-fl-oz';
export type DurationUnit = 'hours' | 'minutes';

/** Illustrative regional coverage fractions — approximations, not anatomy. */
export const COVERAGE_FRACTIONS: Record<
  Exclude<BodyCoverage, 'custom'>,
  number
> = {
  'full-body': 1,
  'face-neck': 0.09,
  'face-neck-ears': 0.1,
  arms: 0.14,
  legs: 0.32,
  'arms-legs': 0.46,
};

export const LB_PER_KG = 2.2046226218;
export const CM_PER_INCH = 2.54;
export const CM_PER_M = 100;
export const CM2_PER_M2 = 10_000;
export const ML_PER_US_FL_OZ = 29.5735295625;
export const G_PER_OZ = 28.349523125;

/** SPF test reference density — editable. */
export const DEFAULT_DENSITY_MG_CM2 = 2;

/** Illustrative mass↔volume assumption — not universal for all formulas. */
export const DEFAULT_SUNSCREEN_G_PER_ML = 1;

export const MODEL_NOTE =
  'Estimates use Mosteller BSA, an illustrative coverage fraction, and application density (default 2 mg/cm²). Mass→volume uses an editable density (default 1 g/mL assumption). Reapplication ≈ every interval while outdoors; swimming/sweating/towel drying may require more. Not medical advice and not a guarantee of protection.';

export const DISCLAIMER =
  'Planning estimator only. Follow product labels and public-health guidance. Infants under 6 months: prioritize shade/clothing and ask a pediatric clinician about sunscreen. Higher SPF does not remove reapplication needs.';

export interface SunscreenInput {
  detailsOpen: boolean;
  applicationOpen: boolean;
  costOpen: boolean;

  ageGroup: AgeGroup;
  weight: string;
  weightUnit: WeightUnit;
  height: string;
  heightUnit: HeightUnit;

  bodyCoverage: BodyCoverage;
  customExposedPercent: string;

  applicationDensityMgCm2: string;
  sunscreenDensityGPerMl: string;

  outdoorAmount: string;
  outdoorUnit: DurationUnit;
  reapplicationIntervalHours: string;
  manualApplications: boolean;
  applicationsPerDay: string;

  vacationDays: string;
  people: string;

  packageSize: string;
  packageUnit: PackageUnit;

  includeCost: boolean;
  packagePrice: string;
  currency: SupportedCurrency;
}

export interface SunscreenResult {
  ageGroup: AgeGroup;
  bodySurfaceAreaM2: number;
  exposedFraction: number;
  exposedAreaM2: number;
  sunscreenPerApplicationGrams: number;
  sunscreenPerApplicationMl: number;
  applicationsPerDay: number;
  sunscreenPerDayGrams: number;
  sunscreenPerDayMl: number;
  totalSunscreenGrams: number;
  totalSunscreenMl: number;
  packagesNeeded: number;
  remainingMl: number;
  remainingGrams: number;
  costPerApplication: number | null;
  costPerDay: number | null;
  totalPackageCost: number | null;
  consumptionValue: number | null;
  recommendations: string[];
  modelNote: string;
  disclaimer: string;
  currency: SupportedCurrency;
}

export type SunscreenFieldErrors = Partial<
  Record<keyof SunscreenInput | 'form' | 'coverage', string>
>;

export function createEmptyInput(): SunscreenInput {
  return {
    detailsOpen: true,
    applicationOpen: true,
    costOpen: false,
    ageGroup: 'adult',
    weight: '70',
    weightUnit: 'kg',
    height: '170',
    heightUnit: 'cm',
    bodyCoverage: 'full-body',
    customExposedPercent: '100',
    applicationDensityMgCm2: String(DEFAULT_DENSITY_MG_CM2),
    sunscreenDensityGPerMl: String(DEFAULT_SUNSCREEN_G_PER_ML),
    outdoorAmount: '5',
    outdoorUnit: 'hours',
    reapplicationIntervalHours: '2',
    manualApplications: false,
    applicationsPerDay: '3',
    vacationDays: '7',
    people: '1',
    packageSize: '50',
    packageUnit: 'ml',
    includeCost: false,
    packagePrice: '12',
    currency: DEFAULT_CURRENCY,
  };
}

export function createBlankInput(): SunscreenInput {
  const e = createEmptyInput();
  return {
    ...e,
    weight: '',
    height: '',
    customExposedPercent: '',
    applicationDensityMgCm2: '',
    sunscreenDensityGPerMl: '',
    outdoorAmount: '',
    reapplicationIntervalHours: '',
    applicationsPerDay: '',
    vacationDays: '',
    people: '',
    packageSize: '',
    packagePrice: '',
  };
}

export const EXAMPLE_PATCH: Partial<SunscreenInput> = {
  ageGroup: 'adult',
  weight: '70',
  weightUnit: 'kg',
  height: '170',
  heightUnit: 'cm',
  bodyCoverage: 'full-body',
  applicationDensityMgCm2: '2',
  sunscreenDensityGPerMl: '1',
  outdoorAmount: '5',
  outdoorUnit: 'hours',
  reapplicationIntervalHours: '2',
  vacationDays: '7',
  people: '1',
  packageSize: '50',
  packageUnit: 'ml',
};
