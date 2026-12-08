/**
 * Tile Calculator — quantity, wastage, boxes, and optional material cost.
 */

import type { SupportedCurrency } from '@/tools/shared/currency';
import { DEFAULT_CURRENCY } from '@/tools/shared/currency';

export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';
export type AreaUnit = 'mm2' | 'cm2' | 'm2' | 'in2' | 'ft2' | 'yd2';
export type AreaMode = 'dimensions' | 'total-area';
export type PriceMethod = 'per-tile' | 'per-box' | 'per-m2' | 'per-ft2';
export type WastagePreset = '0' | '5' | '10' | '15' | '20' | 'custom';
export type LayoutPattern =
  | 'straight'
  | 'running-bond'
  | 'herringbone'
  | 'diagonal';

export interface TileInput {
  tileLength: string;
  tileLengthUnit: LengthUnit;
  tileWidth: string;
  tileWidthUnit: LengthUnit;
  areaMode: AreaMode;
  surfaceLength: string;
  surfaceLengthUnit: LengthUnit;
  surfaceWidth: string;
  surfaceWidthUnit: LengthUnit;
  totalArea: string;
  totalAreaUnit: AreaUnit;
  gap: string;
  gapUnit: LengthUnit;
  wastagePreset: WastagePreset;
  wastageCustom: string;
  boxSize: string;
  price: string;
  priceMethod: PriceMethod;
  currency: SupportedCurrency;
  showAdvanced: boolean;
  layoutPattern: LayoutPattern;
}

export interface TileResult {
  surfaceAreaM2: number;
  surfaceAreaFt2: number;
  tileLengthMm: number;
  tileWidthMm: number;
  gapMm: number;
  effectiveLengthMm: number;
  effectiveWidthMm: number;
  effectiveAreaM2: number;
  baseTiles: number;
  wastagePercent: number;
  wastageTiles: number;
  finalTiles: number;
  tilesPerBox: number | null;
  boxesRequired: number | null;
  purchasedTiles: number | null;
  extraTiles: number | null;
  priceMethod: PriceMethod | null;
  unitPrice: number | null;
  materialCost: number | null;
  currency: SupportedCurrency;
  layout?: {
    pattern: LayoutPattern;
    tilesAcrossLength: number;
    tilesAcrossWidth: number;
    fullTilesEstimate: number;
    note: string;
  };
  formulaText: string;
  summaryText: string;
  assumptionsNote: string;
}

export interface TileFieldErrors {
  form?: string;
  tileLength?: string;
  tileWidth?: string;
  surfaceLength?: string;
  surfaceWidth?: string;
  totalArea?: string;
  gap?: string;
  wastage?: string;
  boxSize?: string;
  price?: string;
}

export const MODEL_NOTE =
  'Area-based estimate using effective tile size (tile + gap). Real layouts need extra for cuts, obstacles, and pattern. Round up never rounds down.';

export const DISCLAIMER =
  'Planning estimate only—not a guaranteed installation quantity. Labor, adhesives, and grout are not included in material cost.';

export const GUIDANCE_NOTE =
  'Enter tile and surface sizes (or total area), grout gap (negative for overlap), optional wastage, boxes, and price.';

export const EMPTY_RESULT_MESSAGE =
  'Enter tile size and coverage area, then Calculate.';

export const LENGTH_UNIT_LABEL: Record<LengthUnit, string> = {
  mm: 'mm',
  cm: 'cm',
  m: 'm',
  in: 'inches',
  ft: 'feet',
};

export const AREA_UNIT_LABEL: Record<AreaUnit, string> = {
  mm2: 'mm²',
  cm2: 'cm²',
  m2: 'm²',
  in2: 'in²',
  ft2: 'ft²',
  yd2: 'yd²',
};

export const PRICE_METHOD_LABEL: Record<PriceMethod, string> = {
  'per-tile': 'Per tile',
  'per-box': 'Per box',
  'per-m2': 'Per square meter',
  'per-ft2': 'Per square foot',
};

export const LAYOUT_LABEL: Record<LayoutPattern, string> = {
  straight: 'Straight grid',
  'running-bond': 'Running bond',
  herringbone: 'Herringbone',
  diagonal: 'Diagonal',
};

export function createDefaultInput(): TileInput {
  return {
    tileLength: '12',
    tileLengthUnit: 'cm',
    tileWidth: '12',
    tileWidthUnit: 'cm',
    areaMode: 'dimensions',
    surfaceLength: '20',
    surfaceLengthUnit: 'm',
    surfaceWidth: '15',
    surfaceWidthUnit: 'm',
    totalArea: '50',
    totalAreaUnit: 'm2',
    gap: '0.25',
    gapUnit: 'cm',
    wastagePreset: '10',
    wastageCustom: '10',
    boxSize: '12',
    price: '',
    priceMethod: 'per-tile',
    currency: DEFAULT_CURRENCY,
    showAdvanced: false,
    layoutPattern: 'straight',
  };
}

export function createBlankInput(): TileInput {
  return {
    ...createDefaultInput(),
    tileLength: '',
    tileWidth: '',
    surfaceLength: '',
    surfaceWidth: '',
    totalArea: '',
    gap: '',
    boxSize: '',
    price: '',
    wastagePreset: '0',
    wastageCustom: '0',
  };
}
