/**
 * Freight Class Calculator — density-based NMFC estimate + optional CWT cost.
 * Density is only one factor; not an official NMFC ruling.
 */

import type { SupportedCurrency } from '@/tools/shared/currency';

export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';
export type MassUnit = 'kg' | 'lb';

export const LENGTH_UNITS: readonly {
  value: LengthUnit;
  label: string;
  toMeters: number;
}[] = [
  { value: 'mm', label: 'mm', toMeters: 0.001 },
  { value: 'cm', label: 'cm', toMeters: 0.01 },
  { value: 'm', label: 'm', toMeters: 1 },
  { value: 'in', label: 'in', toMeters: 0.0254 },
  { value: 'ft', label: 'ft', toMeters: 0.3048 },
];

export const MASS_UNITS: readonly {
  value: MassUnit;
  label: string;
  toKg: number;
}[] = [
  { value: 'kg', label: 'kg', toKg: 1 },
  { value: 'lb', label: 'lb', toKg: 0.45359237 },
];

export const MODEL_NOTE =
  'Freight density (lb/ft³) = weight (lb) ÷ volume (ft³). Estimated class uses a published density-band reference table. Actual NMFC class also depends on commodity, handling, stowability, and liability. Cost = (lb ÷ 100) × rate per 100 lb when you enter a rate—no live carrier tariffs.';

export const DISCLAIMER =
  'Density-based estimate only—not an official NMFC classification or carrier quote. Verify with your carrier and current NMFC documentation. Cost excludes minimums, fuel, accessorials, and insurance.';

export const GUIDANCE_NOTE =
  'Input the measurement of your shipment, and we\'ll calculate its freight class according to the American NMFC standard.';

export const CLASS_NOTICE =
  'Your estimated freight class is based on shipment density. Actual NMFC classification may differ depending on commodity characteristics, handling, stowability, liability, and applicable classification rules. Verify the classification with your carrier or current NMFC documentation.';

export const DEFAULT_CURRENCY: SupportedCurrency = 'USD';

export interface FreightClassInput {
  length: string;
  width: string;
  height: string;
  lengthUnit: LengthUnit;
  widthUnit: LengthUnit;
  heightUnit: LengthUnit;
  mass: string;
  massUnit: MassUnit;
  ratePerCwt: string;
  currency: SupportedCurrency;
}

export interface FreightClassResult {
  lengthM: number;
  widthM: number;
  heightM: number;
  massKg: number;
  volumeM3: number;
  volumeFt3: number;
  weightLb: number;
  densityLbFt3: number;
  freightClass: number;
  densityBandLabel: string;
  classExplanation: string;
  ratePerCwt: number | null;
  currency: SupportedCurrency;
  totalFreightCost: number | null;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type FcFieldErrors = {
  form?: string;
  length?: string;
  width?: string;
  height?: string;
  mass?: string;
  ratePerCwt?: string;
};

/** Worked example defaults (4×4×3 ft, 960 lb → class 70). */
export function createEmptyInput(): FreightClassInput {
  return {
    length: '4',
    width: '4',
    height: '3',
    lengthUnit: 'ft',
    widthUnit: 'ft',
    heightUnit: 'ft',
    mass: '960',
    massUnit: 'lb',
    ratePerCwt: '',
    currency: DEFAULT_CURRENCY,
  };
}

export function createBlankInput(): FreightClassInput {
  return {
    length: '',
    width: '',
    height: '',
    lengthUnit: 'm',
    widthUnit: 'm',
    heightUnit: 'm',
    mass: '',
    massUnit: 'kg',
    ratePerCwt: '',
    currency: DEFAULT_CURRENCY,
  };
}
