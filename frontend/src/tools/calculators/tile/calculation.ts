/**
 * Tile requirements — effective size, area quantity, wastage, boxes, cost.
 */

import { formatCurrencyValue } from '@/tools/shared/currency';
import type { SupportedCurrency } from '@/tools/shared/currency';
import {
  DISCLAIMER,
  LAYOUT_LABEL,
  MODEL_NOTE,
  PRICE_METHOD_LABEL,
  type AreaMode,
  type AreaUnit,
  type LayoutPattern,
  type LengthUnit,
  type PriceMethod,
  type TileResult,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

const LENGTH_TO_MM: Record<LengthUnit, number> = {
  mm: 1,
  cm: 10,
  m: 1000,
  in: 25.4,
  ft: 304.8,
};

const AREA_TO_M2: Record<AreaUnit, number> = {
  mm2: 1e-6,
  cm2: 1e-4,
  m2: 1,
  in2: 0.00064516,
  ft2: 0.09290304,
  yd2: 0.83612736,
};

const M2_TO_FT2 = 10.76391041671;

export function convertLengthToMillimeters(
  value: number,
  unit: LengthUnit,
): number {
  return value * LENGTH_TO_MM[unit];
}

export function convertAreaToSquareMeters(
  value: number,
  unit: AreaUnit,
): number {
  return value * AREA_TO_M2[unit];
}

export function convertSquareMetersToSquareFeet(m2: number): number {
  return m2 * M2_TO_FT2;
}

export function mmToMeters(mm: number): number {
  return mm / 1000;
}

export function calculateSurfaceAreaM2(args: {
  mode: AreaMode;
  length?: number;
  lengthUnit?: LengthUnit;
  width?: number;
  widthUnit?: LengthUnit;
  totalArea?: number;
  totalAreaUnit?: AreaUnit;
}): number {
  if (args.mode === 'total-area') {
    if (args.totalArea == null || args.totalAreaUnit == null) {
      throw new Error('Total area is required.');
    }
    if (!(args.totalArea > 0)) {
      throw new Error('Total area must be greater than zero.');
    }
    return convertAreaToSquareMeters(args.totalArea, args.totalAreaUnit);
  }
  if (
    args.length == null ||
    args.width == null ||
    args.lengthUnit == null ||
    args.widthUnit == null
  ) {
    throw new Error('Surface length and width are required.');
  }
  if (!(args.length > 0) || !(args.width > 0)) {
    throw new Error('Surface dimensions must be greater than zero.');
  }
  const lMm = convertLengthToMillimeters(args.length, args.lengthUnit);
  const wMm = convertLengthToMillimeters(args.width, args.widthUnit);
  return mmToMeters(lMm) * mmToMeters(wMm);
}

export function calculateEffectiveTileDimensions(
  tileLengthMm: number,
  tileWidthMm: number,
  gapMm: number,
): { effectiveLengthMm: number; effectiveWidthMm: number } {
  const effectiveLengthMm = tileLengthMm + gapMm;
  const effectiveWidthMm = tileWidthMm + gapMm;
  if (!(effectiveLengthMm > 0) || !(effectiveWidthMm > 0)) {
    throw new Error(
      'Effective tile dimensions must remain positive. Reduce the overlap (negative gap).',
    );
  }
  return { effectiveLengthMm, effectiveWidthMm };
}

export function calculateEffectiveTileAreaM2(
  effectiveLengthMm: number,
  effectiveWidthMm: number,
): number {
  return mmToMeters(effectiveLengthMm) * mmToMeters(effectiveWidthMm);
}

export function calculateRequiredTiles(
  surfaceAreaM2: number,
  effectiveAreaM2: number,
): number {
  if (!(effectiveAreaM2 > 0)) {
    throw new Error('Effective tile area must be greater than zero.');
  }
  return Math.ceil(surfaceAreaM2 / effectiveAreaM2);
}

export function calculateWastage(
  baseTiles: number,
  wastagePercent: number,
): { wastageTiles: number; finalTiles: number } {
  if (!(wastagePercent >= 0)) {
    throw new Error('Wastage percentage cannot be negative.');
  }
  const finalTiles = Math.ceil(baseTiles * (1 + wastagePercent / 100));
  return { wastageTiles: finalTiles - baseTiles, finalTiles };
}

export function calculateBoxesRequired(
  finalTiles: number,
  tilesPerBox: number,
): {
  boxesRequired: number;
  purchasedTiles: number;
  extraTiles: number;
} {
  if (!Number.isInteger(tilesPerBox) || !(tilesPerBox > 0)) {
    throw new Error('Tiles per box must be a positive whole number.');
  }
  const boxesRequired = Math.ceil(finalTiles / tilesPerBox);
  const purchasedTiles = boxesRequired * tilesPerBox;
  return {
    boxesRequired,
    purchasedTiles,
    extraTiles: purchasedTiles - finalTiles,
  };
}

export function calculateMaterialCost(args: {
  method: PriceMethod;
  unitPrice: number;
  finalTiles: number;
  boxesRequired: number | null;
  surfaceAreaM2: number;
  surfaceAreaFt2: number;
}): number {
  if (!(args.unitPrice >= 0)) {
    throw new Error('Price cannot be negative.');
  }
  switch (args.method) {
    case 'per-tile':
      return args.finalTiles * args.unitPrice;
    case 'per-box':
      if (args.boxesRequired == null) {
        throw new Error('Enter tiles per box to price by the box.');
      }
      return args.boxesRequired * args.unitPrice;
    case 'per-m2':
      return args.surfaceAreaM2 * args.unitPrice;
    case 'per-ft2':
      return args.surfaceAreaFt2 * args.unitPrice;
    default: {
      const _exhaustive: never = args.method;
      throw new Error(`Unsupported price method: ${_exhaustive}`);
    }
  }
}

export function estimateRectangularLayout(args: {
  surfaceLengthMm: number;
  surfaceWidthMm: number;
  effectiveLengthMm: number;
  effectiveWidthMm: number;
  pattern: LayoutPattern;
}): {
  tilesAcrossLength: number;
  tilesAcrossWidth: number;
  fullTilesEstimate: number;
  note: string;
} {
  const acrossL = Math.ceil(args.surfaceLengthMm / args.effectiveLengthMm);
  const acrossW = Math.ceil(args.surfaceWidthMm / args.effectiveWidthMm);
  let estimate = acrossL * acrossW;
  let note =
    'Rectangular grid estimate (ceil along each edge). Pattern may need more for cuts.';

  if (args.pattern === 'running-bond') {
    estimate = Math.ceil(estimate * 1.05);
    note =
      'Running bond approx. +5% vs straight grid for offsets and edge cuts.';
  } else if (args.pattern === 'herringbone') {
    estimate = Math.ceil(estimate * 1.15);
    note =
      'Herringbone approx. +15% vs straight grid—angled cuts increase waste.';
  } else if (args.pattern === 'diagonal') {
    estimate = Math.ceil(estimate * 1.1);
    note = 'Diagonal layout approx. +10% vs aligned grid for perimeter cuts.';
  }

  return {
    tilesAcrossLength: acrossL,
    tilesAcrossWidth: acrossW,
    fullTilesEstimate: estimate,
    note: `${LAYOUT_LABEL[args.pattern]}: ${note}`,
  };
}

export function formatTileQuantity(n: number): string {
  return n.toLocaleString();
}

export function formatSurfaceArea(m2: number): string {
  if (!Number.isFinite(m2)) return '—';
  if (m2 >= 100) return `${m2.toLocaleString(undefined, { maximumFractionDigits: 2 })} m²`;
  return `${Number(m2.toPrecision(6))} m²`;
}

export function formatTileDimensionsMm(
  lengthMm: number,
  widthMm: number,
): string {
  const fmt = (mm: number) => {
    if (Math.abs(mm - Math.round(mm)) < 1e-9) return String(Math.round(mm));
    return Number(mm.toPrecision(6)).toString();
  };
  return `${fmt(lengthMm)} mm × ${fmt(widthMm)} mm`;
}

export interface CalculateTileArgs {
  tileLength: number;
  tileLengthUnit: LengthUnit;
  tileWidth: number;
  tileWidthUnit: LengthUnit;
  areaMode: AreaMode;
  surfaceLength?: number;
  surfaceLengthUnit?: LengthUnit;
  surfaceWidth?: number;
  surfaceWidthUnit?: LengthUnit;
  totalArea?: number;
  totalAreaUnit?: AreaUnit;
  gap: number;
  gapUnit: LengthUnit;
  wastagePercent: number;
  tilesPerBox?: number | null;
  price?: number | null;
  priceMethod: PriceMethod;
  currency: SupportedCurrency;
  layoutPattern: LayoutPattern;
  includeLayout: boolean;
}

export function calculateTileRequirements(
  args: CalculateTileArgs,
): TileResult {
  if (!(args.tileLength > 0) || !(args.tileWidth > 0)) {
    throw new Error('Tile length and width must be greater than zero.');
  }

  const tileLengthMm = convertLengthToMillimeters(
    args.tileLength,
    args.tileLengthUnit,
  );
  const tileWidthMm = convertLengthToMillimeters(
    args.tileWidth,
    args.tileWidthUnit,
  );
  const gapMm = convertLengthToMillimeters(args.gap, args.gapUnit);

  const { effectiveLengthMm, effectiveWidthMm } =
    calculateEffectiveTileDimensions(tileLengthMm, tileWidthMm, gapMm);
  const effectiveAreaM2 = calculateEffectiveTileAreaM2(
    effectiveLengthMm,
    effectiveWidthMm,
  );

  const surfaceAreaM2 = calculateSurfaceAreaM2({
    mode: args.areaMode,
    length: args.surfaceLength,
    lengthUnit: args.surfaceLengthUnit,
    width: args.surfaceWidth,
    widthUnit: args.surfaceWidthUnit,
    totalArea: args.totalArea,
    totalAreaUnit: args.totalAreaUnit,
  });
  const surfaceAreaFt2 = convertSquareMetersToSquareFeet(surfaceAreaM2);

  const baseTiles = calculateRequiredTiles(surfaceAreaM2, effectiveAreaM2);
  const { wastageTiles, finalTiles } = calculateWastage(
    baseTiles,
    args.wastagePercent,
  );

  let tilesPerBox: number | null = null;
  let boxesRequired: number | null = null;
  let purchasedTiles: number | null = null;
  let extraTiles: number | null = null;

  if (args.tilesPerBox != null && args.tilesPerBox > 0) {
    const box = calculateBoxesRequired(finalTiles, args.tilesPerBox);
    tilesPerBox = args.tilesPerBox;
    boxesRequired = box.boxesRequired;
    purchasedTiles = box.purchasedTiles;
    extraTiles = box.extraTiles;
  }

  let priceMethod: PriceMethod | null = null;
  let unitPrice: number | null = null;
  let materialCost: number | null = null;

  if (args.price != null && Number.isFinite(args.price)) {
    if (args.priceMethod === 'per-box' && boxesRequired == null) {
      throw new Error('Enter tiles per box to use per-box pricing.');
    }
    priceMethod = args.priceMethod;
    unitPrice = args.price;
    materialCost = calculateMaterialCost({
      method: args.priceMethod,
      unitPrice: args.price,
      finalTiles,
      boxesRequired,
      surfaceAreaM2,
      surfaceAreaFt2,
    });
  }

  let layout: TileResult['layout'];
  if (
    args.includeLayout &&
    args.areaMode === 'dimensions' &&
    args.surfaceLength != null &&
    args.surfaceWidth != null &&
    args.surfaceLengthUnit != null &&
    args.surfaceWidthUnit != null
  ) {
    const surfaceLengthMm = convertLengthToMillimeters(
      args.surfaceLength,
      args.surfaceLengthUnit,
    );
    const surfaceWidthMm = convertLengthToMillimeters(
      args.surfaceWidth,
      args.surfaceWidthUnit,
    );
    layout = {
      pattern: args.layoutPattern,
      ...estimateRectangularLayout({
        surfaceLengthMm,
        surfaceWidthMm,
        effectiveLengthMm,
        effectiveWidthMm,
        pattern: args.layoutPattern,
      }),
    };
  }

  const formulaText = [
    `Tile: ${formatTileDimensionsMm(tileLengthMm, tileWidthMm)}`,
    `Gap: ${Number(gapMm.toPrecision(6))} mm`,
    `Effective: ${formatTileDimensionsMm(effectiveLengthMm, effectiveWidthMm)}`,
    `Effective area: ${Number(effectiveAreaM2.toPrecision(8))} m²`,
    `Surface area: ${Number(surfaceAreaM2.toPrecision(8))} m²`,
    `Base tiles: ceil(area / effective) = ${formatTileQuantity(baseTiles)}`,
    `Wastage ${args.wastagePercent}% → final ${formatTileQuantity(finalTiles)}`,
    boxesRequired != null
      ? `Boxes: ceil(${finalTiles}/${tilesPerBox}) = ${boxesRequired}`
      : 'Boxes: not calculated',
    materialCost != null && priceMethod != null && unitPrice != null
      ? `Cost (${PRICE_METHOD_LABEL[priceMethod]}): ${formatCurrencyValue(materialCost, args.currency)}`
      : 'Cost: not calculated',
  ].join('\n');

  const summaryText = [
    `${formatTileQuantity(finalTiles)} tiles`,
    boxesRequired != null ? `${boxesRequired} boxes` : null,
    materialCost != null
      ? formatCurrencyValue(materialCost, args.currency)
      : null,
  ]
    .filter(Boolean)
    .join(' · ');

  return {
    surfaceAreaM2,
    surfaceAreaFt2,
    tileLengthMm,
    tileWidthMm,
    gapMm,
    effectiveLengthMm,
    effectiveWidthMm,
    effectiveAreaM2,
    baseTiles,
    wastagePercent: args.wastagePercent,
    wastageTiles,
    finalTiles,
    tilesPerBox,
    boxesRequired,
    purchasedTiles,
    extraTiles,
    priceMethod,
    unitPrice,
    materialCost,
    currency: args.currency,
    layout,
    formulaText,
    summaryText,
    assumptionsNote:
      'Area estimate with effective tile size (tile + gap). Ceiling rounding; optional wastage for cuts.',
  };
}

export function formatResultSummary(
  result: TileResult,
  pageUrl: string,
): string {
  return [
    'Tile Calculator',
    result.assumptionsNote,
    result.formulaText,
    pageUrl,
  ].join('\n');
}
