/**
 * Beauty Products Calculator — lifespan, applications, and cost-per-use estimates.
 * Illustrative presets only; not medical, hygienic, or shelf-life advice.
 */

import {
  DEFAULT_CURRENCY,
  type SupportedCurrency,
} from '@/tools/shared/currency';

export type QuantityDimension = 'volume' | 'mass';

export type QuantityUnit = 'mL' | 'L' | 'fl_oz' | 'g' | 'kg' | 'oz';

export type ProductTypeId =
  | 'mascara'
  | 'foundation'
  | 'concealer'
  | 'lipstick'
  | 'lip-gloss'
  | 'eyeliner'
  | 'moisturizer'
  | 'sunscreen'
  | 'face-serum'
  | 'face-cream'
  | 'primer'
  | 'makeup-remover'
  | 'face-cleanser'
  | 'shampoo'
  | 'conditioner'
  | 'body-lotion'
  | 'body-wash'
  | 'perfume'
  | 'nail-polish'
  | 'custom';

export interface ProductTypeMeta {
  id: ProductTypeId;
  label: string;
  dimension: QuantityDimension;
  /** Illustrative package size in canonical unit (mL or g). */
  defaultQuantity: number;
  /** Illustrative amount per application (same dimension). */
  defaultPerApp: number;
  defaultUnit: QuantityUnit;
  note?: string;
}

/** Editable illustrative presets — not universal averages. */
export const PRODUCT_TYPES: readonly ProductTypeMeta[] = [
  { id: 'mascara', label: 'Mascara', dimension: 'volume', defaultQuantity: 10, defaultPerApp: 0.1, defaultUnit: 'mL', note: 'Consumption lifespan ≠ hygienic replacement timing.' },
  { id: 'foundation', label: 'Foundation', dimension: 'volume', defaultQuantity: 30, defaultPerApp: 0.5, defaultUnit: 'mL' },
  { id: 'concealer', label: 'Concealer', dimension: 'volume', defaultQuantity: 7, defaultPerApp: 0.05, defaultUnit: 'mL' },
  { id: 'lipstick', label: 'Lipstick', dimension: 'mass', defaultQuantity: 3.5, defaultPerApp: 0.02, defaultUnit: 'g' },
  { id: 'lip-gloss', label: 'Lip Gloss', dimension: 'volume', defaultQuantity: 6, defaultPerApp: 0.05, defaultUnit: 'mL' },
  { id: 'eyeliner', label: 'Eyeliner', dimension: 'volume', defaultQuantity: 3, defaultPerApp: 0.02, defaultUnit: 'mL' },
  { id: 'moisturizer', label: 'Moisturizer', dimension: 'volume', defaultQuantity: 50, defaultPerApp: 0.4, defaultUnit: 'mL' },
  { id: 'sunscreen', label: 'Sunscreen', dimension: 'volume', defaultQuantity: 50, defaultPerApp: 2, defaultUnit: 'mL', note: 'Cost optimization is not a dermatological dose guide.' },
  { id: 'face-serum', label: 'Face Serum', dimension: 'volume', defaultQuantity: 30, defaultPerApp: 0.3, defaultUnit: 'mL' },
  { id: 'face-cream', label: 'Face Cream', dimension: 'volume', defaultQuantity: 50, defaultPerApp: 0.4, defaultUnit: 'mL' },
  { id: 'primer', label: 'Primer', dimension: 'volume', defaultQuantity: 30, defaultPerApp: 0.3, defaultUnit: 'mL' },
  { id: 'makeup-remover', label: 'Makeup Remover', dimension: 'volume', defaultQuantity: 100, defaultPerApp: 2, defaultUnit: 'mL' },
  { id: 'face-cleanser', label: 'Face Cleanser', dimension: 'volume', defaultQuantity: 150, defaultPerApp: 1.5, defaultUnit: 'mL' },
  { id: 'shampoo', label: 'Shampoo', dimension: 'volume', defaultQuantity: 250, defaultPerApp: 5, defaultUnit: 'mL' },
  { id: 'conditioner', label: 'Conditioner', dimension: 'volume', defaultQuantity: 250, defaultPerApp: 5, defaultUnit: 'mL' },
  { id: 'body-lotion', label: 'Body Lotion', dimension: 'volume', defaultQuantity: 200, defaultPerApp: 5, defaultUnit: 'mL' },
  { id: 'body-wash', label: 'Body Wash', dimension: 'volume', defaultQuantity: 400, defaultPerApp: 8, defaultUnit: 'mL' },
  { id: 'perfume', label: 'Perfume', dimension: 'volume', defaultQuantity: 50, defaultPerApp: 0.1, defaultUnit: 'mL', note: 'Optional sprays × mL/spray model.' },
  { id: 'nail-polish', label: 'Nail Polish', dimension: 'volume', defaultQuantity: 15, defaultPerApp: 0.2, defaultUnit: 'mL' },
  { id: 'custom', label: 'Custom Product', dimension: 'volume', defaultQuantity: 30, defaultPerApp: 0.5, defaultUnit: 'mL' },
] as const;

export const ML_PER_L = 1000;
export const ML_PER_US_FL_OZ = 29.5735295625;
export const G_PER_KG = 1000;
export const G_PER_OZ = 28.349523125;
export const WEEKS_PER_YEAR = 52;

export const MODEL_NOTE =
  'Estimates use usable quantity ÷ per-application amount and your weekly schedule. Amortized costs are not the same as cash spent buying whole containers. Presets are editable illustrations—not universal averages. Consumption lifespan is not product expiry or hygienic replacement advice.';

export const DISCLAIMER =
  'Independent Omega Calculators planning tool. Follow manufacturer shelf-life, PAO, and safety guidance over cost estimates.';

export interface BeautyProductsInput {
  detailsOpen: boolean;
  habitsOpen: boolean;
  compareOpen: boolean;
  shelfOpen: boolean;

  productType: ProductTypeId;
  productName: string;
  quantity: string;
  quantityUnit: QuantityUnit;
  usablePercent: string;
  price: string;
  currency: SupportedCurrency;

  quantityPerApp: string;
  appUnit: QuantityUnit;
  appsPerUsageDay: string;
  usageDaysPerWeek: string;
  startDate: string;

  /** Perfume helper */
  spraysPerApp: string;
  mlPerSpray: string;
  useSprayModel: boolean;

  compareEnabled: boolean;
  bName: string;
  bQuantity: string;
  bQuantityUnit: QuantityUnit;
  bUsablePercent: string;
  bPrice: string;
  bQuantityPerApp: string;
  bAppUnit: QuantityUnit;
  bAppsPerUsageDay: string;
  bUsageDaysPerWeek: string;

  openingDate: string;
  paoMonths: string;
  expirationDate: string;
}

export interface BeautyProductSideResult {
  usableQuantity: number;
  canonicalUnitLabel: string;
  theoreticalApplications: number;
  completeApplications: number;
  remainingAfterComplete: number;
  appsPerCalendarDay: number | null;
  estimatedCalendarLifespanDays: number | null;
  costPerApplication: number | null;
  costPerUsageDay: number | null;
  weeklyCost: number;
  monthlyCost: number;
  annualCost: number;
  weeklyUsage: number;
  monthlyUsage: number;
  annualUsage: number;
  annualContainerEquivalents: number | null;
  wholeContainersYear: number | null;
  wholeContainerCashCost: number | null;
  estimatedRunOutDate: string | null;
  estimatedReplacementDate: string | null;
}

export interface BeautyProductsResult {
  primary: BeautyProductSideResult;
  compare: BeautyProductSideResult | null;
  cheaperPerApp: 'A' | 'B' | 'tie' | null;
  costDiffPerApp: number | null;
  shelfLimitDate: string | null;
  earlierConstraintDate: string | null;
  earlierConstraintLabel: string | null;
  recommendations: string[];
  modelNote: string;
  disclaimer: string;
  currency: SupportedCurrency;
}

export type BeautyFieldErrors = Partial<
  Record<keyof BeautyProductsInput | 'form' | 'units' | 'bUnits', string>
>;

function todayIso(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function createEmptyInput(): BeautyProductsInput {
  const mascara = PRODUCT_TYPES.find((p) => p.id === 'mascara')!;
  return {
    detailsOpen: true,
    habitsOpen: true,
    compareOpen: false,
    shelfOpen: false,
    productType: 'mascara',
    productName: '',
    quantity: String(mascara.defaultQuantity),
    quantityUnit: mascara.defaultUnit,
    usablePercent: '90',
    price: '15',
    currency: DEFAULT_CURRENCY,
    quantityPerApp: String(mascara.defaultPerApp),
    appUnit: mascara.defaultUnit,
    appsPerUsageDay: '1',
    usageDaysPerWeek: '7',
    startDate: todayIso(),
    spraysPerApp: '2',
    mlPerSpray: '0.05',
    useSprayModel: false,
    compareEnabled: false,
    bName: 'Product B',
    bQuantity: '30',
    bQuantityUnit: 'mL',
    bUsablePercent: '100',
    bPrice: '20',
    bQuantityPerApp: '0.1',
    bAppUnit: 'mL',
    bAppsPerUsageDay: '1',
    bUsageDaysPerWeek: '7',
    openingDate: '',
    paoMonths: '',
    expirationDate: '',
  };
}

export function createBlankInput(): BeautyProductsInput {
  const e = createEmptyInput();
  return {
    ...e,
    quantity: '',
    usablePercent: '',
    price: '',
    quantityPerApp: '',
    appsPerUsageDay: '',
    usageDaysPerWeek: '',
    startDate: '',
    spraysPerApp: '',
    mlPerSpray: '',
    bQuantity: '',
    bUsablePercent: '',
    bPrice: '',
    bQuantityPerApp: '',
    bAppsPerUsageDay: '',
    bUsageDaysPerWeek: '',
    openingDate: '',
    paoMonths: '',
    expirationDate: '',
  };
}

export const EXAMPLE_PATCH: Partial<BeautyProductsInput> = {
  productType: 'mascara',
  quantity: '10',
  quantityUnit: 'mL',
  usablePercent: '90',
  price: '15',
  quantityPerApp: '0.1',
  appUnit: 'mL',
  appsPerUsageDay: '1',
  usageDaysPerWeek: '7',
};
