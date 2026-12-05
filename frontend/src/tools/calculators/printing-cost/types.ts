/**
 * 3D Printing Cost Calculator — filament geometry → material + labor + markup.
 *
 * Length cm · diameter mm · density g/cm³ · weight kg · currency label only (no FX).
 */

import type { SupportedCurrency } from '@/tools/shared/currency';

export const MODEL_NOTE =
  'Material = weight(kg)×price/kg. Weight from π(r_cm)²×length_cm×density, or manual kg. Labor = hours×$/h. Final = (material+labor)×(1+markup/100). Currency labels amounts only—no FX.';

export const DISCLAIMER =
  'Planning estimate. Real filament density, print settings, electricity, and scrap vary by printer and manufacturer. Defaults are reference densities, not guarantees.';

export const GUIDANCE_NOTE =
  'Pick a filament to seed density, enter diameter/length (or manual weight), price, print time, hourly labor, and markup. Defaults: PLA · 1.75 mm · 10% markup.';

export const DEFAULT_CURRENCY: SupportedCurrency = 'PKR';
export const DEFAULT_DIAMETER_MM = 1.75;
export const DEFAULT_MARKUP_PERCENT = 10;

export type MaterialId = 'ABS' | 'PLA' | 'PETG' | 'PETT' | 'HIPS' | 'TPU';

export type WeightMode = 'auto' | 'manual';

export const MATERIALS: readonly {
  id: MaterialId;
  fullName: string;
  density: number;
}[] = [
  { id: 'ABS', fullName: 'Acrylonitrile Butadiene Styrene', density: 1.05 },
  { id: 'PLA', fullName: 'Polylactic Acid', density: 1.27 },
  { id: 'PETG', fullName: 'Polyethylene Terephthalate Glycol', density: 1.26 },
  { id: 'PETT', fullName: 'T-Glase filament', density: 1.15 },
  { id: 'HIPS', fullName: 'High Impact Polystyrene', density: 1.04 },
  { id: 'TPU', fullName: 'Thermoplastic Polyurethane', density: 1.2 },
];

export function densityForMaterial(id: MaterialId): number {
  return MATERIALS.find((m) => m.id === id)?.density ?? 1.27;
}

export interface PrintingCostInput {
  materialOpen: boolean;
  laborOpen: boolean;
  material: MaterialId;
  density: string;
  densityManual: boolean;
  diameterMm: string;
  lengthCm: string;
  weightMode: WeightMode;
  weightKg: string;
  pricePerKg: string;
  currency: SupportedCurrency;
  printHours: string;
  printMinutes: string;
  costPerHour: string;
  markupPercent: string;
}

export interface PrintingCostResult {
  material: MaterialId;
  materialLabel: string;
  density: number;
  diameterMm: number;
  lengthCm: number;
  crossSectionCm2: number;
  volumeCm3: number;
  weightGrams: number;
  weightKg: number;
  weightMode: WeightMode;
  pricePerKg: number;
  currency: SupportedCurrency;
  materialCost: number;
  printHours: number;
  costPerHour: number;
  laborCost: number;
  baseCost: number;
  markupPercent: number;
  finalPrice: number;
  displayMaterialCost: string;
  displayLaborCost: string;
  displayBaseCost: string;
  displayFinalPrice: string;
  displayWeight: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type PcFieldErrors = {
  form?: string;
  density?: string;
  diameterMm?: string;
  lengthCm?: string;
  weightKg?: string;
  pricePerKg?: string;
  printTime?: string;
  costPerHour?: string;
  markupPercent?: string;
};

export function createEmptyInput(): PrintingCostInput {
  return {
    materialOpen: true,
    laborOpen: true,
    material: 'PLA',
    density: '1.27',
    densityManual: false,
    diameterMm: String(DEFAULT_DIAMETER_MM),
    lengthCm: '100',
    weightMode: 'auto',
    weightKg: '',
    pricePerKg: '20',
    currency: DEFAULT_CURRENCY,
    printHours: '2',
    printMinutes: '0',
    costPerHour: '5',
    markupPercent: String(DEFAULT_MARKUP_PERCENT),
  };
}

export function createBlankInput(): PrintingCostInput {
  return {
    materialOpen: true,
    laborOpen: true,
    material: 'PLA',
    density: '1.27',
    densityManual: false,
    diameterMm: String(DEFAULT_DIAMETER_MM),
    lengthCm: '',
    weightMode: 'auto',
    weightKg: '',
    pricePerKg: '',
    currency: DEFAULT_CURRENCY,
    printHours: '',
    printMinutes: '',
    costPerHour: '',
    markupPercent: String(DEFAULT_MARKUP_PERCENT),
  };
}
