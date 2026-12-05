/**
 * Price Per Unit Calculator — dual options by weight/volume/item/length/area.
 * Currency is denomination-only (no FX). Same currency + same measure kind required.
 */

import type { SupportedCurrency } from '@/tools/shared/currency';

export type MeasureKind = 'weight' | 'volume' | 'item' | 'length' | 'area';

export type WeightUnit = 'mg' | 'g' | 'kg' | 'oz' | 'lb' | 't' | 'short_ton';
export type VolumeUnit =
  | 'ml'
  | 'l'
  | 'us_floz'
  | 'us_cup'
  | 'us_pt'
  | 'us_qt'
  | 'us_gal'
  | 'cm3'
  | 'm3';
export type ItemUnit = 'piece' | 'item' | 'unit' | 'pack' | 'dozen' | 'pair';
export type LengthUnit = 'mm' | 'cm' | 'm' | 'km' | 'in' | 'ft' | 'yd' | 'mi';
export type AreaUnit =
  | 'mm2'
  | 'cm2'
  | 'm2'
  | 'in2'
  | 'ft2'
  | 'yd2'
  | 'acre';

export type MeasureUnit =
  | WeightUnit
  | VolumeUnit
  | ItemUnit
  | LengthUnit
  | AreaUnit;

export const MEASURE_KINDS: { value: MeasureKind; label: string }[] = [
  { value: 'weight', label: 'Weight' },
  { value: 'volume', label: 'Volume' },
  { value: 'item', label: 'Item' },
  { value: 'length', label: 'Length' },
  { value: 'area', label: 'Area' },
];

export const WEIGHT_UNITS: { value: WeightUnit; label: string }[] = [
  { value: 'mg', label: 'mg' },
  { value: 'g', label: 'g' },
  { value: 'kg', label: 'kg' },
  { value: 'oz', label: 'oz' },
  { value: 'lb', label: 'lb' },
  { value: 't', label: 't (metric)' },
  { value: 'short_ton', label: 'US ton' },
];

export const VOLUME_UNITS: { value: VolumeUnit; label: string }[] = [
  { value: 'ml', label: 'mL' },
  { value: 'l', label: 'L' },
  { value: 'us_floz', label: 'US fl oz' },
  { value: 'us_cup', label: 'US cup' },
  { value: 'us_pt', label: 'US pint' },
  { value: 'us_qt', label: 'US quart' },
  { value: 'us_gal', label: 'US gal' },
  { value: 'cm3', label: 'cm³' },
  { value: 'm3', label: 'm³' },
];

export const ITEM_UNITS: { value: ItemUnit; label: string }[] = [
  { value: 'piece', label: 'piece' },
  { value: 'item', label: 'item' },
  { value: 'unit', label: 'unit' },
  { value: 'pack', label: 'pack (= qty pieces)' },
  { value: 'dozen', label: 'dozen (12)' },
  { value: 'pair', label: 'pair (2)' },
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
  { value: 'mm2', label: 'mm²' },
  { value: 'cm2', label: 'cm²' },
  { value: 'm2', label: 'm²' },
  { value: 'in2', label: 'in²' },
  { value: 'ft2', label: 'ft²' },
  { value: 'yd2', label: 'yd²' },
  { value: 'acre', label: 'acre' },
];

/** Grams per unit (avoirdupois for oz/lb/short ton). */
export const G_PER: Record<WeightUnit, number> = {
  mg: 0.001,
  g: 1,
  kg: 1000,
  oz: 28.349523125,
  lb: 453.59237,
  t: 1_000_000,
  short_ton: 907_184.74,
};

/** Milliliters per unit. */
export const ML_PER: Record<VolumeUnit, number> = {
  ml: 1,
  l: 1000,
  us_floz: 29.5735295625,
  us_cup: 236.5882365,
  us_pt: 473.176473,
  us_qt: 946.352946,
  us_gal: 3785.411784,
  cm3: 1,
  m3: 1_000_000,
};

/** Pieces per unit. Pack treats entered qty as total pieces (1:1). */
export const PIECES_PER: Record<ItemUnit, number> = {
  piece: 1,
  item: 1,
  unit: 1,
  pack: 1,
  dozen: 12,
  pair: 2,
};

/** Meters per unit. */
export const M_PER: Record<LengthUnit, number> = {
  mm: 0.001,
  cm: 0.01,
  m: 1,
  km: 1000,
  in: 0.0254,
  ft: 0.3048,
  yd: 0.9144,
  mi: 1609.344,
};

/** Square meters per unit. */
export const M2_PER: Record<AreaUnit, number> = {
  mm2: 1e-6,
  cm2: 1e-4,
  m2: 1,
  in2: 0.00064516,
  ft2: 0.09290304,
  yd2: 0.83612736,
  acre: 4046.8564224,
};

export const DEFAULT_OPTION_CURRENCY: SupportedCurrency = 'USD';

export const MODEL_NOTE =
  'Unit price = total cost ÷ quantity. Options of the same type are normalized to a common base before comparison. Currency is denomination-only — both options must use the same currency.';

export const DISCLAIMER =
  'Educational unit-price helper only. Does not assess quality, brand, or package waste beyond the numbers you enter.';

export interface ProductOptionFields {
  quantity: string;
  unit: MeasureUnit;
  cost: string;
  currency: SupportedCurrency;
}

export interface PricePerUnitInput {
  kind: MeasureKind;
  optionA: ProductOptionFields;
  optionB: ProductOptionFields;
}

export interface ProductOptionResult {
  quantity: number;
  unit: MeasureUnit;
  quantityBase: number;
  cost: number;
  currency: SupportedCurrency;
  /** Cost ÷ quantity in the option's selected unit. */
  pricePerUnit: number;
  /** Cost ÷ normalized base quantity (comparison). */
  pricePerBase: number;
}

export interface PricePerUnitResult {
  kind: MeasureKind;
  optionA: ProductOptionResult;
  optionB: ProductOptionResult;
  cheaperOption: 'A' | 'B' | 'equal';
  savingsPerBase: number;
  savingsPercentage: number | null;
  currency: SupportedCurrency;
  baseUnitLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type PricePerUnitFieldErrors = {
  form?: string;
  'optionA.quantity'?: string;
  'optionA.cost'?: string;
  'optionB.quantity'?: string;
  'optionB.cost'?: string;
};

export function unitsForKind(
  kind: MeasureKind
): { value: MeasureUnit; label: string }[] {
  switch (kind) {
    case 'weight':
      return WEIGHT_UNITS;
    case 'volume':
      return VOLUME_UNITS;
    case 'item':
      return ITEM_UNITS;
    case 'length':
      return LENGTH_UNITS;
    case 'area':
      return AREA_UNITS;
  }
}

export function defaultUnit(kind: MeasureKind): MeasureUnit {
  switch (kind) {
    case 'weight':
      return 'lb';
    case 'volume':
      return 'us_floz';
    case 'item':
      return 'item';
    case 'length':
      return 'ft';
    case 'area':
      return 'ft2';
  }
}

export function quantityLabel(kind: MeasureKind): string {
  switch (kind) {
    case 'weight':
      return 'Weight';
    case 'volume':
      return 'Volume';
    case 'item':
      return 'Quantity';
    case 'length':
      return 'Length';
    case 'area':
      return 'Area';
  }
}

export function baseUnitLabel(kind: MeasureKind): string {
  switch (kind) {
    case 'weight':
      return 'g';
    case 'volume':
      return 'mL';
    case 'item':
      return 'piece';
    case 'length':
      return 'm';
    case 'area':
      return 'm²';
  }
}

function defaultOption(
  quantity: string,
  cost: string,
  unit: MeasureUnit
): ProductOptionFields {
  return {
    quantity,
    unit,
    cost,
    currency: DEFAULT_OPTION_CURRENCY,
  };
}

/** Worked weight example: A = $8.40 / 10 lb; B = $3.50 / 5 lb. */
export function createEmptyInput(): PricePerUnitInput {
  return {
    kind: 'weight',
    optionA: defaultOption('10', '8.40', 'lb'),
    optionB: defaultOption('5', '3.50', 'lb'),
  };
}

export function createBlankInput(kind: MeasureKind = 'weight'): PricePerUnitInput {
  const unit = defaultUnit(kind);
  return {
    kind,
    optionA: defaultOption('', '', unit),
    optionB: defaultOption('', '', unit),
  };
}

/** Switch type: keep cost/qty strings, reset units to new-kind defaults. */
export function withKind(
  input: PricePerUnitInput,
  kind: MeasureKind
): PricePerUnitInput {
  if (input.kind === kind) return input;
  const unit = defaultUnit(kind);
  return {
    kind,
    optionA: { ...input.optionA, unit },
    optionB: { ...input.optionB, unit },
  };
}
