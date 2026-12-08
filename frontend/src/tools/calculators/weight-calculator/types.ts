/**
 * Weight Calculator — mass unit conversion (kg base).
 * Factors for common units reused from Weight Converter; solar mass added here.
 */

import {
  KG_PER_ATOMIC_MASS_UNIT,
  KG_PER_CWT_IMP,
  KG_PER_CWT_US,
  KG_PER_DRAM,
  KG_PER_GRAIN,
  KG_PER_LONG_TON,
  KG_PER_OUNCE,
  KG_PER_POUND,
  KG_PER_SHORT_TON,
  KG_PER_STONE,
} from '../weight-converter/types';

export type WeightUnitId =
  | 'ug'
  | 'mg'
  | 'g'
  | 'kg'
  | 't'
  | 'oz'
  | 'lb'
  | 'st'
  | 'shortTon'
  | 'longTon'
  | 'gr'
  | 'dr'
  | 'cwtUS'
  | 'cwtUK'
  | 'u'
  | 'solar';

export interface WeightUnitDef {
  id: WeightUnitId;
  label: string;
  symbol: string;
  /** Kilograms in one of this unit. */
  kilogramsPerUnit: number;
  /** When true, factor is approximate (scientific / astronomical). */
  approximate?: boolean;
}

/** Solar mass ≈ Sun mass from Common Weight reference (1.9891×10³⁰ kg). */
export const KG_PER_SOLAR_MASS = 1.9891e30;

export const WEIGHT_UNITS: readonly WeightUnitDef[] = [
  {
    id: 'ug',
    label: 'Microgram (µg)',
    symbol: 'µg',
    kilogramsPerUnit: 1e-9,
  },
  {
    id: 'mg',
    label: 'Milligram (mg)',
    symbol: 'mg',
    kilogramsPerUnit: 1e-6,
  },
  { id: 'g', label: 'Gram (g)', symbol: 'g', kilogramsPerUnit: 0.001 },
  { id: 'kg', label: 'Kilogram (kg)', symbol: 'kg', kilogramsPerUnit: 1 },
  {
    id: 't',
    label: 'Metric tonne (t)',
    symbol: 't',
    kilogramsPerUnit: 1000,
  },
  {
    id: 'oz',
    label: 'Ounce (oz)',
    symbol: 'oz',
    kilogramsPerUnit: KG_PER_OUNCE,
  },
  {
    id: 'lb',
    label: 'Pound (lb)',
    symbol: 'lb',
    kilogramsPerUnit: KG_PER_POUND,
  },
  {
    id: 'st',
    label: 'Stone (st)',
    symbol: 'st',
    kilogramsPerUnit: KG_PER_STONE,
  },
  {
    id: 'shortTon',
    label: 'Short ton (US ton)',
    symbol: 'US ton',
    kilogramsPerUnit: KG_PER_SHORT_TON,
  },
  {
    id: 'longTon',
    label: 'Long ton (UK ton)',
    symbol: 'UK ton',
    kilogramsPerUnit: KG_PER_LONG_TON,
  },
  {
    id: 'gr',
    label: 'Grain (gr)',
    symbol: 'gr',
    kilogramsPerUnit: KG_PER_GRAIN,
  },
  {
    id: 'dr',
    label: 'Dram (dr)',
    symbol: 'dr',
    kilogramsPerUnit: KG_PER_DRAM,
  },
  {
    id: 'cwtUS',
    label: 'Hundredweight (US cwt)',
    symbol: 'cwt US',
    kilogramsPerUnit: KG_PER_CWT_US,
  },
  {
    id: 'cwtUK',
    label: 'Hundredweight (UK cwt)',
    symbol: 'cwt UK',
    kilogramsPerUnit: KG_PER_CWT_IMP,
  },
  {
    id: 'u',
    label: 'Atomic mass unit (u)',
    symbol: 'u',
    kilogramsPerUnit: KG_PER_ATOMIC_MASS_UNIT,
    approximate: true,
  },
  {
    id: 'solar',
    label: 'Solar mass (M☉)',
    symbol: 'M☉',
    kilogramsPerUnit: KG_PER_SOLAR_MASS,
    approximate: true,
  },
] as const;

export const WEIGHT_UNIT_BY_ID: Record<WeightUnitId, WeightUnitDef> =
  Object.fromEntries(WEIGHT_UNITS.map((u) => [u.id, u])) as Record<
    WeightUnitId,
    WeightUnitDef
  >;

export const DEFAULT_VALUE = '1';
export const DEFAULT_FROM: WeightUnitId = 'lb';
export const DEFAULT_TO: WeightUnitId = 'kg';

export const PRESETS: readonly {
  label: string;
  from: WeightUnitId;
  to: WeightUnitId;
}[] = [
  { label: 'lb → kg', from: 'lb', to: 'kg' },
  { label: 'kg → lb', from: 'kg', to: 'lb' },
  { label: 'g → oz', from: 'g', to: 'oz' },
  { label: 'oz → g', from: 'oz', to: 'g' },
  { label: 'st → kg', from: 'st', to: 'kg' },
  { label: 'kg → st', from: 'kg', to: 'st' },
];

export interface WeightInput {
  value: string;
  fromUnit: WeightUnitId;
  toUnit: WeightUnitId;
}

export interface WeightResult {
  inputValue: number;
  fromUnit: WeightUnitId;
  toUnit: WeightUnitId;
  fromLabel: string;
  toLabel: string;
  fromSymbol: string;
  toSymbol: string;
  outputValue: number;
  outputFormatted: string;
  kilograms: number;
  conversionFactor: number;
  factorFormatted: string;
  formula: string;
  primaryLabel: string;
  primaryValue: string;
  breakdown: string;
  summaryText: string;
}

export interface WeightFieldErrors {
  form?: string;
  value?: string;
  fromUnit?: string;
  toUnit?: string;
}

export const MODEL_NOTE =
  'Mass conversions via kilograms. Everyday “weight” here means mass — force (newtons) is not converted. Atomic mass unit and solar mass use approximate scientific constants.';

export const DISCLAIMER =
  'Educational mass conversion only—not legal metrology or commercial weighing.';

export const GUIDANCE_NOTE =
  'Enter a value, choose the source and destination units, then calculate. Swap units anytime; presets jump to common pairs.';

export function createDefaultInput(): WeightInput {
  return {
    value: DEFAULT_VALUE,
    fromUnit: DEFAULT_FROM,
    toUnit: DEFAULT_TO,
  };
}

export function createBlankInput(): WeightInput {
  return {
    value: '',
    fromUnit: DEFAULT_FROM,
    toUnit: DEFAULT_TO,
  };
}

export {
  KG_PER_ATOMIC_MASS_UNIT,
  KG_PER_CWT_IMP,
  KG_PER_CWT_US,
  KG_PER_DRAM,
  KG_PER_GRAIN,
  KG_PER_LONG_TON,
  KG_PER_OUNCE,
  KG_PER_POUND,
  KG_PER_SHORT_TON,
  KG_PER_STONE,
};
