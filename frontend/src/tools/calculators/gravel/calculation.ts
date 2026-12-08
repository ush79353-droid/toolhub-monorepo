/**
 * Gravel Calculator — area × depth → volume; × density → weight; optional cost.
 */

import {
  DENSITY_PROFILES,
  DEFAULT_DENSITY_KG_M3,
  DISCLAIMER,
  MODEL_NOTE,
  type AreaMode,
  type DensityProfileId,
  type GravelInput,
  type GravelResult,
} from './types';
import {
  AREA_OPTIONS,
  DEPTH_OPTIONS,
  PRICE_OPTIONS,
  depthToMeters,
  densityKgM3ToLbFt3,
  formatNum,
  fromM2,
  fromM3,
  kgToLb,
  kgToShortTon,
  kgToTonne,
  toM2,
  toMeters,
  type AreaUnit,
  type DepthUnit,
  type LengthUnit,
  type PriceUnit,
} from './units';

export function calculateRectangleArea(
  length: number,
  lengthUnit: LengthUnit,
  width: number,
  widthUnit: LengthUnit,
): number {
  if (!(length > 0) || !(width > 0)) {
    throw new Error('Length and width must be positive.');
  }
  return toMeters(length, lengthUnit) * toMeters(width, widthUnit);
}

export function calculateCircleArea(
  diameter: number,
  diameterUnit: LengthUnit,
): number {
  if (!(diameter > 0)) {
    throw new Error('Diameter must be positive.');
  }
  const r = toMeters(diameter, diameterUnit) / 2;
  return Math.PI * r * r;
}

export function calculateGravelVolume(areaM2: number, depthM: number): number {
  if (!(areaM2 > 0)) throw new Error('Coverage area must be positive.');
  if (!(depthM > 0)) throw new Error('Gravel depth must be positive.');
  return areaM2 * depthM;
}

export function calculateGravelWeight(
  volumeM3: number,
  densityKgM3: number,
): number {
  if (!(volumeM3 >= 0)) throw new Error('Volume must be ≥ 0.');
  if (!(densityKgM3 > 0)) throw new Error('Density must be positive.');
  return volumeM3 * densityKgM3;
}

export function resolveDensityKgM3(
  profileId: DensityProfileId,
  customDensityKgM3: string,
): { densityKgM3: number; label: string; note: string } {
  const profile =
    DENSITY_PROFILES.find((p) => p.id === profileId) ?? DENSITY_PROFILES[0]!;
  if (profile.id === 'custom' || profile.densityKgM3 == null) {
    const raw = Number(customDensityKgM3);
    if (!Number.isFinite(raw) || !(raw > 0)) {
      throw new Error('Enter a positive custom density (kg/m³).');
    }
    return {
      densityKgM3: raw,
      label: profile.label,
      note: profile.note,
    };
  }
  return {
    densityKgM3: profile.densityKgM3,
    label: profile.label,
    note: profile.note,
  };
}

export function calculateGravelCost(
  volumeM3: number,
  weightKg: number,
  price: number,
  priceUnit: PriceUnit,
): { cost: number; quantity: number; unitLabel: string } {
  if (!(price >= 0)) throw new Error('Price must be ≥ 0.');
  let quantity: number;
  switch (priceUnit) {
    case 'kg':
      quantity = weightKg;
      break;
    case 'tonne':
      quantity = kgToTonne(weightKg);
      break;
    case 'shortTon':
      quantity = kgToShortTon(weightKg);
      break;
    case 'm3':
      quantity = volumeM3;
      break;
    case 'yd3':
      quantity = fromM3(volumeM3, 'yd3');
      break;
    default: {
      const _exhaustive: never = priceUnit;
      throw new Error(`Unsupported price unit: ${_exhaustive}`);
    }
  }
  const unitLabel =
    PRICE_OPTIONS.find((o) => o.id === priceUnit)?.label.replace(/^\//, '') ??
    priceUnit;
  return { cost: quantity * price, quantity, unitLabel };
}

export function areaLabel(unit: AreaUnit): string {
  return AREA_OPTIONS.find((o) => o.id === unit)?.label ?? unit;
}

export function depthLabel(unit: DepthUnit): string {
  return DEPTH_OPTIONS.find((o) => o.id === unit)?.label ?? unit;
}

export function modeLabel(mode: AreaMode): string {
  if (mode === 'total') return 'Use Total Area';
  if (mode === 'rectangle') return 'Rectangle';
  return 'Circle';
}

export function calculateGravel(input: GravelInput): GravelResult {
  const depth = Number(input.depth);
  if (!Number.isFinite(depth) || !(depth > 0)) {
    throw new Error('Enter a positive gravel depth.');
  }
  const depthM = depthToMeters(depth, input.depthUnit);

  let areaM2: number;
  let areaDisplay: number;
  let areaUnit: AreaUnit;

  if (input.mode === 'total') {
    const area = Number(input.totalArea);
    if (!Number.isFinite(area) || !(area > 0)) {
      throw new Error('Enter a positive total area.');
    }
    areaM2 = toM2(area, input.totalAreaUnit);
    areaDisplay = area;
    areaUnit = input.totalAreaUnit;
  } else if (input.mode === 'rectangle') {
    const length = Number(input.length);
    const width = Number(input.width);
    if (!Number.isFinite(length) || !(length > 0)) {
      throw new Error('Enter a positive length.');
    }
    if (!Number.isFinite(width) || !(width > 0)) {
      throw new Error('Enter a positive width.');
    }
    areaM2 = calculateRectangleArea(
      length,
      input.lengthUnit,
      width,
      input.widthUnit,
    );
    areaDisplay = fromM2(areaM2, 'm2');
    areaUnit = 'm2';
  } else {
    const diameter = Number(input.diameter);
    if (!Number.isFinite(diameter) || !(diameter > 0)) {
      throw new Error('Enter a positive diameter.');
    }
    areaM2 = calculateCircleArea(diameter, input.diameterUnit);
    areaDisplay = fromM2(areaM2, 'm2');
    areaUnit = 'm2';
  }

  const { densityKgM3, label: densityLabel, note: densityNote } =
    resolveDensityKgM3(input.densityProfile, input.customDensityKgM3);

  const volumeM3 = calculateGravelVolume(areaM2, depthM);
  const volumeFt3 = fromM3(volumeM3, 'ft3');
  const volumeYd3 = fromM3(volumeM3, 'yd3');
  const volumeL = fromM3(volumeM3, 'L');

  const weightKg = calculateGravelWeight(volumeM3, densityKgM3);
  const weightTonne = kgToTonne(weightKg);
  const weightShortTon = kgToShortTon(weightKg);
  const weightLb = kgToLb(weightKg);
  const densityLbFt3 = densityKgM3ToLbFt3(densityKgM3);

  let cost: number | null = null;
  let costLabel: string | null = null;
  let priceUnit: PriceUnit | null = null;
  let pricingQuantity: number | null = null;
  let unitPrice: number | null = null;

  if (input.price.trim() !== '') {
    const price = Number(input.price);
    if (!Number.isFinite(price) || price < 0) {
      throw new Error('Price must be ≥ 0.');
    }
    const priced = calculateGravelCost(
      volumeM3,
      weightKg,
      price,
      input.priceUnit,
    );
    cost = priced.cost;
    priceUnit = input.priceUnit;
    pricingQuantity = priced.quantity;
    unitPrice = price;
    costLabel = `${formatNum(cost, 2)} (at ${formatNum(price, 4)} ${priced.unitLabel}; qty ${formatNum(priced.quantity, 4)})`;
  }

  const primaryValue = `${formatNum(volumeM3, 4)} m³`;
  const summaryText = [
    'Gravel Calculator — Omega Calculators',
    `Area method: ${modeLabel(input.mode)}`,
    `Coverage area: ${formatNum(areaDisplay, 4)} ${areaLabel(areaUnit)} (${formatNum(areaM2, 4)} m²)`,
    `Gravel depth: ${formatNum(depth, 4)} ${depthLabel(input.depthUnit)}`,
    `Gravel type: ${densityLabel}`,
    `Assumed density: ${formatNum(densityKgM3, 2)} kg/m³ (${formatNum(densityLbFt3, 2)} lb/ft³)`,
    `Required volume: ${primaryValue}`,
    `Cubic feet: ${formatNum(volumeFt3, 4)} ft³`,
    `Cubic yards: ${formatNum(volumeYd3, 4)} yd³`,
    `Liters: ${formatNum(volumeL, 2)} L`,
    `Estimated weight: ${formatNum(weightKg, 2)} kg`,
    `Metric tonnes: ${formatNum(weightTonne, 4)} t`,
    `US short tons: ${formatNum(weightShortTon, 4)} ton`,
    `Pounds: ${formatNum(weightLb, 2)} lb`,
    costLabel ? `Estimated cost: ${costLabel}` : '',
    '',
    densityNote,
    MODEL_NOTE,
    DISCLAIMER,
  ]
    .filter(Boolean)
    .join('\n');

  return {
    mode: input.mode,
    areaM2,
    areaDisplay,
    areaUnit,
    depthM,
    depthDisplay: depth,
    depthUnit: input.depthUnit,
    densityKgM3,
    densityLbFt3,
    densityLabel,
    densityNote,
    volumeM3,
    volumeFt3,
    volumeYd3,
    volumeL,
    weightKg,
    weightTonne,
    weightShortTon,
    weightLb,
    cost,
    costLabel,
    priceUnit,
    pricingQuantity,
    unitPrice,
    primaryLabel: 'Required gravel volume',
    primaryValue,
    summaryText,
  };
}

/** Live preview area in m² for rectangle/circle (null if incomplete). */
export function previewAreaM2(input: GravelInput): number | null {
  try {
    if (input.mode === 'rectangle') {
      const length = Number(input.length);
      const width = Number(input.width);
      if (!Number.isFinite(length) || !(length > 0)) return null;
      if (!Number.isFinite(width) || !(width > 0)) return null;
      return calculateRectangleArea(
        length,
        input.lengthUnit,
        width,
        input.widthUnit,
      );
    }
    if (input.mode === 'circle') {
      const diameter = Number(input.diameter);
      if (!Number.isFinite(diameter) || !(diameter > 0)) return null;
      return calculateCircleArea(diameter, input.diameterUnit);
    }
    return null;
  } catch {
    return null;
  }
}

export { DEFAULT_DENSITY_KG_M3 };
