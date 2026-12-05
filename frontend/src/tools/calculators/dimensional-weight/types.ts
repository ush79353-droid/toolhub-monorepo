/**
 * Dimensional Weight Calculator — UPS / FedEx / USPS illustrative DIM factors.
 * Estimates only; not a live carrier quote.
 */

import type { CarrierId, UnitSystem } from './carrier-rules';

export type { CarrierId, UnitSystem };

export const MODEL_NOTE =
  'Dimensional weight = package volume ÷ carrier divisor. Billable = max(actual, dimensional) when the carrier rule applies. Factors are configurable illustrative defaults (e.g. 139 in³/lb, 166 USPS)—not guaranteed current tariffs. USPS eligibility uses a longest-side > 12 in educational gate.';

export const DISCLAIMER =
  'Planning estimates only. Carrier service, destination, and date-specific rules can differ. This tool does not provide live shipping rates or guaranteed billable weights.';

export const GUIDANCE_NOTE =
  'Choose in/lb or cm/kg, enter L×W×H and actual weight, optionally override each carrier’s divisor, then compare dimensional vs billable weights.';

export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';
export type WeightUnit = 'g' | 'kg' | 'oz' | 'lb';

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

export const WEIGHT_UNITS: readonly {
  value: WeightUnit;
  label: string;
  toKg: number;
}[] = [
  { value: 'g', label: 'g', toKg: 0.001 },
  { value: 'kg', label: 'kg', toKg: 1 },
  { value: 'oz', label: 'oz', toKg: 0.028349523125 },
  { value: 'lb', label: 'lb', toKg: 0.45359237 },
];

export interface DimensionalWeightInput {
  unitSystem: UnitSystem;
  length: string;
  width: string;
  height: string;
  lengthUnit: LengthUnit;
  actualWeight: string;
  weightUnit: WeightUnit;
  upsFactor: string;
  fedexFactor: string;
  uspsFactor: string;
  roundUp: boolean;
}

export interface CarrierWeightResult {
  carrierId: CarrierId;
  label: string;
  factor: number;
  factorUnitLabel: string;
  eligible: boolean;
  eligibilityNote: string;
  dimensionalWeight: number | null;
  dimensionalDisplay: number | null;
  actualDisplay: number;
  billableDisplay: number;
  billableBasis: 'actual' | 'dimensional' | 'actual-only';
  notes: string;
}

export interface DimensionalWeightResult {
  unitSystem: UnitSystem;
  lengthM: number;
  widthM: number;
  heightM: number;
  volumeM3: number;
  volumeCm3: number;
  volumeIn3: number;
  volumeFt3: number;
  actualWeightKg: number;
  actualWeightLb: number;
  carriers: CarrierWeightResult[];
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type DwFieldErrors = {
  form?: string;
  length?: string;
  width?: string;
  height?: string;
  actualWeight?: string;
  upsFactor?: string;
  fedexFactor?: string;
  uspsFactor?: string;
};

export function createEmptyInput(): DimensionalWeightInput {
  return {
    unitSystem: 'metric',
    length: '50',
    width: '40',
    height: '30',
    lengthUnit: 'cm',
    actualWeight: '5',
    weightUnit: 'kg',
    upsFactor: '5000',
    fedexFactor: '5000',
    uspsFactor: '6000',
    roundUp: true,
  };
}

export function createBlankInput(): DimensionalWeightInput {
  return {
    unitSystem: 'metric',
    length: '',
    width: '',
    height: '',
    lengthUnit: 'cm',
    actualWeight: '',
    weightUnit: 'kg',
    upsFactor: '5000',
    fedexFactor: '5000',
    uspsFactor: '6000',
    roundUp: true,
  };
}

/** Switch system and remapped default factors / units without inventing dimensions. */
export function applyUnitSystem(
  input: DimensionalWeightInput,
  next: UnitSystem
): DimensionalWeightInput {
  if (next === input.unitSystem) return input;
  if (next === 'imperial') {
    return {
      ...input,
      unitSystem: 'imperial',
      lengthUnit: 'in',
      weightUnit: 'lb',
      upsFactor: '139',
      fedexFactor: '139',
      uspsFactor: '166',
    };
  }
  return {
    ...input,
    unitSystem: 'metric',
    lengthUnit: 'cm',
    weightUnit: 'kg',
    upsFactor: '5000',
    fedexFactor: '5000',
    uspsFactor: '6000',
  };
}
