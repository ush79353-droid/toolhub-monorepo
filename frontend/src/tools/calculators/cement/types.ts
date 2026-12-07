export type MixKind = 'concrete' | 'mortar' | 'cement_water';

export type ConcreteMixId =
  | '1:5:10'
  | '1:4:8'
  | '1:3:6'
  | '1:2:4'
  | '1:1.5:3'
  | '1:1:2';

export type MortarMixId = '1:3' | '1:4' | '1:5' | '1:6';

export const DEFAULT_CEMENT_DENSITY = 1440;
export const DEFAULT_DRY_RATIO = 1.54;
export const DEFAULT_WASTE_PCT = 10;
export const DEFAULT_BAG_KG = 50;
export const DEFAULT_WC_RATIO = 0.5;

export interface CementInput {
  mixKind: MixKind;
  wetVolumeM3: string;
  dryRatioMode: 'default' | 'custom';
  customDryRatio: string;
  wastePct: string;
  concreteMixId: ConcreteMixId;
  mortarMixId: MortarMixId;
  cementDensityKgM3: string;
  bagSizeKg: string;
  waterCementRatio: string;
  pricePerBagPkr: string;
  priceSandPkrM3: string;
  priceGravelPkrM3: string;
}

export interface CementResult {
  dryVolumeM3: number;
  totalVolumeM3: number;
  cementVolumeM3: number;
  cementWeightKg: number;
  bagsNeeded: number;
  sandVolumeM3: number | null;
  gravelVolumeM3: number | null;
  waterWeightKg: number;
  waterVolumeL: number;
  cementCostPkr: number | null;
  sandCostPkr: number | null;
  gravelCostPkr: number | null;
  totalCostPkr: number | null;
  costPerM3Pkr: number | null;
  mixLabel: string;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type CementFieldErrors = Partial<
  Record<keyof CementInput | 'form', string>
>;

export function createDefaultInput(): CementInput {
  return {
    mixKind: 'concrete',
    wetVolumeM3: '',
    dryRatioMode: 'default',
    customDryRatio: String(DEFAULT_DRY_RATIO),
    wastePct: String(DEFAULT_WASTE_PCT),
    concreteMixId: '1:1.5:3',
    mortarMixId: '1:3',
    cementDensityKgM3: String(DEFAULT_CEMENT_DENSITY),
    bagSizeKg: String(DEFAULT_BAG_KG),
    waterCementRatio: String(DEFAULT_WC_RATIO),
    pricePerBagPkr: '',
    priceSandPkrM3: '',
    priceGravelPkrM3: '',
  };
}

export function createEmptyInput(): CementInput {
  return {
    ...createDefaultInput(),
    wetVolumeM3: '',
    wastePct: '',
    cementDensityKgM3: '',
    bagSizeKg: '',
    waterCementRatio: '',
    customDryRatio: '',
  };
}

export function inputsEqual(a: CementInput, b: CementInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
