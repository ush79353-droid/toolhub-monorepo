/**
 * Unit Price Calculator — compare two products by normalized unit cost.
 * Currency is denomination-only (no FX). Same currency required to compare.
 */

import type { SupportedCurrency } from '@/tools/shared/currency';
import { DEFAULT_CURRENCY } from '@/tools/shared/currency';

export type MeasureKind = 'weight' | 'volume' | 'length' | 'area' | 'item';

export type WeightUnit = 'mg' | 'g' | 'kg' | 't' | 'oz' | 'lb';
export type VolumeUnit =
  | 'ml'
  | 'l'
  | 'cm3'
  | 'us_floz'
  | 'us_pt'
  | 'us_qt'
  | 'us_gal'
  | 'imp_gal';
export type LengthUnit = 'mm' | 'cm' | 'm' | 'km' | 'in' | 'ft' | 'yd' | 'mi';
export type AreaUnit =
  | 'cm2'
  | 'm2'
  | 'km2'
  | 'in2'
  | 'ft2'
  | 'yd2'
  | 'acre'
  | 'ha';
export type ItemUnit =
  | 'piece'
  | 'item'
  | 'unit'
  | 'pair'
  | 'dozen'
  | 'hundred'
  | 'thousand';

export type MeasureUnit =
  | WeightUnit
  | VolumeUnit
  | LengthUnit
  | AreaUnit
  | ItemUnit;

export type DiscountType =
  | 'none'
  | 'percent'
  | 'fixed'
  | 'bogo'
  | 'coupon';

export type TaxMode = 'none' | 'excluded' | 'included';

export const MEASURE_KIND_LABELS: Record<MeasureKind, string> = {
  weight: 'Weight',
  volume: 'Volume',
  length: 'Length',
  area: 'Area',
  item: 'Individual items',
};

export const WEIGHT_UNITS: { value: WeightUnit; label: string }[] = [
  { value: 'mg', label: 'mg' },
  { value: 'g', label: 'g' },
  { value: 'kg', label: 'kg' },
  { value: 't', label: 't (metric)' },
  { value: 'oz', label: 'oz' },
  { value: 'lb', label: 'lb' },
];

export const VOLUME_UNITS: { value: VolumeUnit; label: string }[] = [
  { value: 'ml', label: 'mL' },
  { value: 'l', label: 'L' },
  { value: 'cm3', label: 'cm³' },
  { value: 'us_floz', label: 'US fl oz' },
  { value: 'us_pt', label: 'US pint' },
  { value: 'us_qt', label: 'US quart' },
  { value: 'us_gal', label: 'US gallon' },
  { value: 'imp_gal', label: 'Imp gallon' },
];

export const LENGTH_UNITS: { value: LengthUnit; label: string }[] = [
  { value: 'mm', label: 'mm' },
  { value: 'cm', label: 'cm' },
  { value: 'm', label: 'm' },
  { value: 'km', label: 'km' },
  { value: 'in', label: 'in' },
  { value: 'ft', label: 'ft' },
  { value: 'yd', label: 'yd' },
  { value: 'mi', label: 'mi' },
];

export const AREA_UNITS: { value: AreaUnit; label: string }[] = [
  { value: 'cm2', label: 'cm²' },
  { value: 'm2', label: 'm²' },
  { value: 'km2', label: 'km²' },
  { value: 'in2', label: 'in²' },
  { value: 'ft2', label: 'ft²' },
  { value: 'yd2', label: 'yd²' },
  { value: 'acre', label: 'acre' },
  { value: 'ha', label: 'ha' },
];

export const ITEM_UNITS: { value: ItemUnit; label: string }[] = [
  { value: 'piece', label: 'piece' },
  { value: 'item', label: 'item' },
  { value: 'unit', label: 'unit' },
  { value: 'pair', label: 'pair (2)' },
  { value: 'dozen', label: 'dozen (12)' },
  { value: 'hundred', label: 'hundred (100)' },
  { value: 'thousand', label: 'thousand (1000)' },
];

export function unitsForKind(kind: MeasureKind): { value: MeasureUnit; label: string }[] {
  switch (kind) {
    case 'weight':
      return WEIGHT_UNITS;
    case 'volume':
      return VOLUME_UNITS;
    case 'length':
      return LENGTH_UNITS;
    case 'area':
      return AREA_UNITS;
    case 'item':
      return ITEM_UNITS;
  }
}

export function defaultUnit(kind: MeasureKind): MeasureUnit {
  switch (kind) {
    case 'weight':
      return 'kg';
    case 'volume':
      return 'l';
    case 'length':
      return 'm';
    case 'area':
      return 'm2';
    case 'item':
      return 'piece';
  }
}

/** Reference comparison targets as { amount in base, label } */
export interface CompareTarget {
  id: string;
  label: string;
  /** Multiplier of base quantity (e.g. 0.1 for 100 g when base is kg) */
  baseAmount: number;
}

export function compareTargets(kind: MeasureKind): CompareTarget[] {
  switch (kind) {
    case 'weight':
      return [
        { id: '100g', label: 'Per 100 g', baseAmount: 0.1 },
        { id: '1kg', label: 'Per 1 kg', baseAmount: 1 },
        { id: '1lb', label: 'Per 1 lb', baseAmount: 0.45359237 },
        { id: '1oz', label: 'Per 1 oz', baseAmount: 0.028349523125 },
      ];
    case 'volume':
      return [
        { id: '100ml', label: 'Per 100 mL', baseAmount: 0.1 },
        { id: '1l', label: 'Per 1 L', baseAmount: 1 },
        { id: '1gal', label: 'Per 1 US gal', baseAmount: 3.785411784 },
      ];
    case 'length':
      return [
        { id: '1m', label: 'Per 1 m', baseAmount: 1 },
        { id: '1ft', label: 'Per 1 ft', baseAmount: 0.3048 },
        { id: '1yd', label: 'Per 1 yd', baseAmount: 0.9144 },
      ];
    case 'area':
      return [
        { id: '1m2', label: 'Per 1 m²', baseAmount: 1 },
        { id: '1ft2', label: 'Per 1 ft²', baseAmount: 0.09290304 },
      ];
    case 'item':
      return [
        { id: '1', label: 'Per 1 item', baseAmount: 1 },
        { id: '12', label: 'Per dozen', baseAmount: 12 },
      ];
  }
}

export interface ProductOptionInput {
  name: string;
  quantity: string;
  unit: MeasureUnit;
  price: string;
  packages: string;
  discountType: DiscountType;
  discountValue: string;
  bogoBuy: string;
  bogoGet: string;
  coupon: string;
  taxMode: TaxMode;
  taxPercent: string;
  shipping: string;
  otherFees: string;
}

export interface UnitPriceInput {
  kind: MeasureKind;
  currency: SupportedCurrency;
  compareTargetId: string;
  desiredQty: string;
  desiredQtyUnit: MeasureUnit;
  optionA: ProductOptionInput;
  optionB: ProductOptionInput;
}

export interface ProductBreakdown {
  name: string;
  quantityBase: number;
  packages: number;
  totalQuantityBase: number;
  listPrice: number;
  afterDiscount: number;
  afterTax: number;
  effectiveCost: number;
  unitPriceBase: number;
  pricePerReference: number;
}

export interface UnitPriceResult {
  currency: SupportedCurrency;
  kind: MeasureKind;
  compareLabel: string;
  referenceBase: number;
  optionA: ProductBreakdown;
  optionB: ProductBreakdown;
  cheaper: 'A' | 'B' | 'tie';
  absoluteDiff: number;
  percentSavings: number;
  savingsOnDesired: number | null;
  chart: { label: string; value: number }[];
  explanation: string;
  formulaSteps: string[];
  warnings: string[];
}

export type UnitPriceFieldErrors = {
  form?: string;
  desiredQty?: string;
  optionA?: string;
  optionB?: string;
  'optionA.quantity'?: string;
  'optionA.price'?: string;
  'optionA.packages'?: string;
  'optionA.discountValue'?: string;
  'optionA.taxPercent'?: string;
  'optionB.quantity'?: string;
  'optionB.price'?: string;
  'optionB.packages'?: string;
  'optionB.discountValue'?: string;
  'optionB.taxPercent'?: string;
};

function defaultProduct(
  name: string,
  quantity: string,
  unit: MeasureUnit,
  price: string
): ProductOptionInput {
  return {
    name,
    quantity,
    unit,
    price,
    packages: '1',
    discountType: 'none',
    discountValue: '0',
    bogoBuy: '1',
    bogoGet: '1',
    coupon: '0',
    taxMode: 'none',
    taxPercent: '0',
    shipping: '0',
    otherFees: '0',
  };
}

export function createEmptyInput(): UnitPriceInput {
  return {
    kind: 'weight',
    currency: DEFAULT_CURRENCY,
    compareTargetId: '1kg',
    desiredQty: '5',
    desiredQtyUnit: 'kg',
    optionA: defaultProduct('Rice — Brand A (example)', '1', 'kg', '500'),
    optionB: defaultProduct('Rice — Brand B (example)', '1500', 'g', '690'),
  };
}

export function createBlankInput(): UnitPriceInput {
  const blank = defaultProduct('', '', 'kg', '');
  return {
    ...createEmptyInput(),
    desiredQty: '',
    optionA: { ...blank, packages: '' },
    optionB: { ...blank, packages: '', unit: 'g' },
  };
}
