/**
 * Pallet Calculator — package fit / stacking heuristic + optional weight cap.
 */

import type { PalletPresetId } from './presets';

export type { PalletPresetId };

export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';
export type MassUnit = 'kg' | 'lb';
export type WeightMode = 'no' | 'yes';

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
  'Capacity uses axis-aligned orientations and a practical packing heuristic (uniform grid, leftover-strip fill, and greedy multi-orientation layers)—not a proven global optimum. Pallet volume = L × W × max load height. Weight limits apply only when enabled and fully entered.';

export const DISCLAIMER =
  'Planning estimate only. Real capacity depends on packaging, overhang rules, stability, and manufacturer load ratings (static/dynamic/racking). This tool does not guarantee optimal packing or a universal safe load.';

export const GUIDANCE_NOTE =
  'Choose a pallet preset or custom footprint, set max load height and package sides, then review packages per layer, layers, and total. Optionally enable weight limits.';

export interface LayerPlan {
  alongL: number;
  alongW: number;
  footprintL: number;
  footprintW: number;
  height: number;
  packagesInLayer: number;
  extraFromStrip: number;
  orientationLabel: string;
}

export interface PalletInput {
  presetId: PalletPresetId;
  length: string;
  width: string;
  palletUnit: LengthUnit;
  maxLoadHeight: string;
  heightUnit: LengthUnit;
  weightMode: WeightMode;
  sideA: string;
  sideB: string;
  sideC: string;
  packageUnit: LengthUnit;
  packageWeight: string;
  palletTare: string;
  maxPalletLoad: string;
  massUnit: MassUnit;
}

export interface PalletResult {
  presetId: PalletPresetId;
  presetLabel: string;
  palletLengthM: number;
  palletWidthM: number;
  maxLoadHeightM: number;
  palletVolumeM3: number;
  packageVolumeM3: number;
  packagesPerLayer: number;
  layers: number;
  geometricPackages: number;
  maxPackages: number;
  totalPackageVolumeM3: number;
  remainingVolumeM3: number;
  orientationLabel: string;
  packingMethod: 'uniform-grid' | 'strip-heuristic' | 'greedy-layers';
  packingNote: string;
  layerPlans: LayerPlan[];
  /** Top-view grid for primary layer visualization */
  vizAlongL: number;
  vizAlongW: number;
  vizFootprintL: number;
  vizFootprintW: number;
  vizPalletL: number;
  vizPalletW: number;
  weightEnabled: boolean;
  packageWeightKg: number | null;
  palletTareKg: number | null;
  maxLoadKg: number | null;
  totalPackageWeightKg: number | null;
  totalLoadedWeightKg: number | null;
  remainingWeightKg: number | null;
  maxPackagesByWeight: number | null;
  weightLimited: boolean;
  weightStatus: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type PalletFieldErrors = {
  form?: string;
  length?: string;
  width?: string;
  maxLoadHeight?: string;
  sideA?: string;
  sideB?: string;
  sideC?: string;
  packageWeight?: string;
  palletTare?: string;
  maxPalletLoad?: string;
};

export function createEmptyInput(): PalletInput {
  return {
    presetId: 'na-1200-1000',
    length: '1200',
    width: '1000',
    palletUnit: 'mm',
    maxLoadHeight: '1000',
    heightUnit: 'mm',
    weightMode: 'no',
    sideA: '150',
    sideB: '200',
    sideC: '200',
    packageUnit: 'mm',
    packageWeight: '',
    palletTare: '',
    maxPalletLoad: '',
    massUnit: 'kg',
  };
}

export function createBlankInput(): PalletInput {
  return {
    presetId: 'custom',
    length: '',
    width: '',
    palletUnit: 'mm',
    maxLoadHeight: '',
    heightUnit: 'cm',
    weightMode: 'no',
    sideA: '',
    sideB: '',
    sideC: '',
    packageUnit: 'cm',
    packageWeight: '',
    palletTare: '',
    maxPalletLoad: '',
    massUnit: 'kg',
  };
}
