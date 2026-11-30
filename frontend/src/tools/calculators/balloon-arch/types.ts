/**
 * Balloon Arch Calculator — half-ellipse / semicircle / measured length estimates.
 * Money is denomination-only (no FX). Counts are planning estimates.
 */

import type { SupportedCurrency } from '@/tools/shared/currency';

export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';
export type DiameterUnit = 'mm' | 'cm' | 'in';

export type ArchType = 'regular' | 'clustered';
export type ArchGeometry = 'half-ellipse' | 'semicircle' | 'measured';
export type BalloonPricingMode = 'individual' | 'pack';
export type BalloonKind = 'normal' | 'printed' | 'custom';

export type SectionId =
  | 'size'
  | 'type'
  | 'balloons'
  | 'price'
  | 'colors'
  | 'materials';

export const LENGTH_UNIT_LABELS: Record<LengthUnit, string> = {
  mm: 'mm',
  cm: 'cm',
  m: 'm',
  in: 'in',
  ft: 'ft',
};

export const LENGTH_UNITS: readonly LengthUnit[] = [
  'mm',
  'cm',
  'm',
  'in',
  'ft',
];

export const DIAMETER_UNIT_LABELS: Record<DiameterUnit, string> = {
  mm: 'mm',
  cm: 'cm',
  in: 'in',
};

export const DIAMETER_UNITS: readonly DiameterUnit[] = ['mm', 'cm', 'in'];

export const DIAMETER_PRESETS_IN: readonly number[] = [
  5, 9, 10, 11, 12, 16, 18,
];

export const ARCH_TYPE_LABELS: Record<ArchType, string> = {
  regular: 'Regular arch',
  clustered: 'Clustered arch',
};

export const GEOMETRY_LABELS: Record<ArchGeometry, string> = {
  'half-ellipse': 'Half-ellipse (Ramanujan)',
  semicircle: 'Semicircle',
  measured: 'Measured centerline',
};

export const BALLOON_KIND_LABELS: Record<BalloonKind, string> = {
  normal: 'Normal balloons',
  printed: 'Printed balloons',
  custom: 'Other / custom',
};

export const CLUSTER_SIZES: readonly number[] = [3, 4, 5, 6];

/** Default packing: spacing = packingFactor × diameter (1 = diameter-to-diameter). */
export const DEFAULT_PACKING_FACTOR = 1;
/** Cluster spacing ≈ clusterSpacingFactor × diameter (default 0.85 overlap). */
export const DEFAULT_CLUSTER_SPACING_FACTOR = 0.85;

export interface MaterialLine {
  id: string;
  name: string;
  quantity: string;
  unitPrice: string;
}

export interface ColorSlot {
  id: string;
  label: string;
  /** Hex for SVG; empty = default teal */
  hex: string;
  /** Proportion percent string; must sum ~100 when used */
  percent: string;
}

export interface BalloonArchInput {
  height: string;
  width: string;
  dimUnit: LengthUnit;
  geometry: ArchGeometry;
  measuredLength: string;
  measuredUnit: LengthUnit;
  archType: ArchType;
  balloonDiameter: string;
  diameterUnit: DiameterUnit;
  packingFactor: string;
  balloonsPerCluster: string;
  clusterSpacingFactor: string;
  extraPercent: string;
  balloonKind: BalloonKind;
  pricingMode: BalloonPricingMode;
  pricePerBalloon: string;
  balloonsPerPack: string;
  pricePerPack: string;
  currency: SupportedCurrency;
  colorCount: '1' | '2' | '3' | '4';
  colors: ColorSlot[];
  materials: MaterialLine[];
  showAdvanced: boolean;
  openSections: Record<SectionId, boolean>;
}

export interface ColorAllocation {
  id: string;
  label: string;
  hex: string;
  percent: number;
  count: number;
}

export interface BalloonArchResult {
  geometry: ArchGeometry;
  archType: ArchType;
  heightMeters: number;
  widthMeters: number;
  archLengthMeters: number;
  balloonDiameterMeters: number;
  packingFactor: number;
  balloonsPerCluster: number | null;
  clusterSpacingMeters: number | null;
  clusterCount: number | null;
  baseBalloons: number;
  extraBalloons: number;
  recommendedBalloons: number;
  pricingMode: BalloonPricingMode;
  balloonKind: BalloonKind;
  pricePerBalloon: number | null;
  balloonCost: number;
  packsRequired: number | null;
  balloonsPurchased: number | null;
  unusedBalloons: number | null;
  packCost: number | null;
  materialsCost: number;
  totalProjectCost: number;
  currency: SupportedCurrency;
  colorAllocations: ColorAllocation[];
  formulaSteps: string[];
  warnings: string[];
  dimUnit: LengthUnit;
  diameterUnit: DiameterUnit;
}

export type BalloonArchFieldErrors = {
  height?: string;
  width?: string;
  measuredLength?: string;
  balloonDiameter?: string;
  packingFactor?: string;
  balloonsPerCluster?: string;
  clusterSpacingFactor?: string;
  extraPercent?: string;
  pricePerBalloon?: string;
  balloonsPerPack?: string;
  pricePerPack?: string;
  colors?: string;
  materials?: string;
  form?: string;
};

let seq = 0;
function nid(prefix: string): string {
  seq += 1;
  return `${prefix}-${Date.now().toString(36)}-${seq}`;
}

export function createMaterialLine(
  partial?: Partial<MaterialLine>,
): MaterialLine {
  return {
    id: partial?.id ?? nid('mat'),
    name: partial?.name ?? '',
    quantity: partial?.quantity ?? '1',
    unitPrice: partial?.unitPrice ?? '0',
  };
}

export function createColorSlot(
  partial: Partial<ColorSlot> & { label: string; percent: string },
): ColorSlot {
  return {
    id: partial.id ?? nid('color'),
    label: partial.label,
    hex: partial.hex ?? '#0d9488',
    percent: partial.percent,
  };
}

/** Semicircle fixture defaults: W=4 m, H=2 m, Ø=20 cm, 10% extra, 25 PKR. */
export function createEmptyInput(): BalloonArchInput {
  return {
    height: '2',
    width: '4',
    dimUnit: 'm',
    geometry: 'semicircle',
    measuredLength: '',
    measuredUnit: 'm',
    archType: 'regular',
    balloonDiameter: '20',
    diameterUnit: 'cm',
    packingFactor: String(DEFAULT_PACKING_FACTOR),
    balloonsPerCluster: '4',
    clusterSpacingFactor: String(DEFAULT_CLUSTER_SPACING_FACTOR),
    extraPercent: '10',
    balloonKind: 'normal',
    pricingMode: 'individual',
    pricePerBalloon: '25',
    balloonsPerPack: '50',
    pricePerPack: '1000',
    currency: 'PKR',
    colorCount: '1',
    colors: [
      createColorSlot({ label: 'Main', hex: '#0d9488', percent: '100' }),
    ],
    materials: [],
    showAdvanced: false,
    openSections: {
      size: true,
      type: true,
      balloons: true,
      price: true,
      colors: false,
      materials: false,
    },
  };
}

export function createBlankInput(): BalloonArchInput {
  const base = createEmptyInput();
  return {
    ...base,
    height: '',
    width: '',
    measuredLength: '',
    balloonDiameter: '',
    pricePerBalloon: '',
    pricePerPack: '',
    extraPercent: '0',
    materials: [],
  };
}
