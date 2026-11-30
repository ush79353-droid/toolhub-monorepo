/**
 * Pool Salt Calculator — dilute-water salinity estimates.
 * Optional salt cost is denomination-only (no FX).
 */

import type { SupportedCurrency } from '@/tools/shared/currency';
import { DEFAULT_CURRENCY } from '@/tools/shared/currency';

export type VolumeUnit = 'L' | 'm3' | 'gal-us' | 'gal-imp' | 'ft3';
export type ConcentrationUnit = 'ppm' | 'mgL' | 'gL' | 'kgm3' | 'percent' | 'ppt';
export type BagPreset = '10kg' | '20kg' | '25kg' | '40lb' | '50lb' | 'custom';
export type PoolShape = 'rectangular' | 'circular' | 'oval';
export type LengthUnit = 'm' | 'ft';

export const L_PER_US_GAL = 3.785411784;
export const L_PER_IMP_GAL = 4.54609;
export const L_PER_M3 = 1000;
export const L_PER_FT3 = 28.316846592;
export const LB_PER_KG = 2.20462262185;

export const VOLUME_UNIT_LABELS: Record<VolumeUnit, string> = {
  L: 'Liters (L)',
  m3: 'Cubic meters (m³)',
  'gal-us': 'US gallons (gal)',
  'gal-imp': 'Imperial gallons (imp gal)',
  ft3: 'Cubic feet (ft³)',
};

export const CONC_UNIT_LABELS: Record<ConcentrationUnit, string> = {
  ppm: 'ppm',
  mgL: 'mg/L',
  gL: 'g/L',
  kgm3: 'kg/m³',
  percent: '%',
  ppt: 'ppt',
};

export const BAG_PRESET_LABELS: Record<BagPreset, string> = {
  '10kg': '10 kg',
  '20kg': '20 kg',
  '25kg': '25 kg',
  '40lb': '40 lb',
  '50lb': '50 lb',
  custom: 'Custom bag',
};

export const BAG_PRESET_KG: Record<Exclude<BagPreset, 'custom'>, number> = {
  '10kg': 10,
  '20kg': 20,
  '25kg': 25,
  '40lb': 40 / LB_PER_KG,
  '50lb': 50 / LB_PER_KG,
};

export const TARGET_PRESETS = [2700, 3000, 3200, 3400, 4000] as const;

export interface PoolSaltInput {
  volume: string;
  volumeUnit: VolumeUnit;
  currentConc: string;
  currentUnit: ConcentrationUnit;
  targetConc: string;
  targetUnit: ConcentrationUnit;
  bagPreset: BagPreset;
  customBagKg: string;
  showCost: boolean;
  currency: SupportedCurrency;
  pricePerBag: string;
  showPurity: boolean;
  purityPercent: string;
  showInventory: boolean;
  inventoryBags: string;
  showVolumeHelper: boolean;
  poolShape: PoolShape;
  lengthUnit: LengthUnit;
  length: string;
  width: string;
  depth: string;
  diameter: string;
  showDilution: boolean;
  replacementWaterPpm: string;
  showMassBalance: boolean;
  addSaltKg: string;
}

export interface PoolSaltBreakdown {
  volumeLiters: number;
  currentPpm: number;
  targetPpm: number;
  deltaPpm: number;
  pureSaltKg: number;
  productSaltKg: number;
  saltGrams: number;
  saltPounds: number;
  bagWeightKg: number;
  exactBags: number;
  wholeBagsToPurchase: number;
  inventoryBags: number;
  additionalBagsToBuy: number;
  purchaseCost: number | null;
  proratedCost: number | null;
  status: 'add' | 'ok' | 'high';
  replacementFraction: number | null;
  replacementLiters: number | null;
  helperVolumeLiters: number | null;
  projectedPpmAfterAdd: number | null;
  chartConc: { label: string; value: number }[];
  chartSalt: { label: string; value: number }[];
  chartBags: { label: string; value: number }[];
}

export interface PoolSaltResult {
  currency: SupportedCurrency;
  breakdown: PoolSaltBreakdown;
  explanation: string;
  formulaSteps: string[];
  warnings: string[];
}

export type PoolSaltFieldErrors = {
  form?: string;
  volume?: string;
  currentConc?: string;
  targetConc?: string;
  customBagKg?: string;
  pricePerBag?: string;
  purityPercent?: string;
  inventoryBags?: string;
  length?: string;
  width?: string;
  depth?: string;
  diameter?: string;
  replacementWaterPpm?: string;
  addSaltKg?: string;
};

export function createEmptyInput(): PoolSaltInput {
  return {
    volume: '10000',
    volumeUnit: 'L',
    currentConc: '0',
    currentUnit: 'ppm',
    targetConc: '3200',
    targetUnit: 'ppm',
    bagPreset: '25kg',
    customBagKg: '25',
    showCost: false,
    currency: DEFAULT_CURRENCY,
    pricePerBag: '15',
    showPurity: false,
    purityPercent: '100',
    showInventory: false,
    inventoryBags: '0',
    showVolumeHelper: false,
    poolShape: 'rectangular',
    lengthUnit: 'm',
    length: '10',
    width: '5',
    depth: '2',
    diameter: '4',
    showDilution: false,
    replacementWaterPpm: '0',
    showMassBalance: false,
    addSaltKg: '',
  };
}

export function createBlankInput(): PoolSaltInput {
  return {
    ...createEmptyInput(),
    volume: '',
    currentConc: '',
    targetConc: '',
    customBagKg: '',
    pricePerBag: '',
    purityPercent: '',
    inventoryBags: '',
    length: '',
    width: '',
    depth: '',
    diameter: '',
    replacementWaterPpm: '',
    addSaltKg: '',
  };
}
