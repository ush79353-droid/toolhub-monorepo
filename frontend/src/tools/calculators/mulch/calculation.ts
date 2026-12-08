/**
 * Mulch Calculator — volume = area × depth; optional cost by volume unit.
 */

import type { MulchInput, MulchResult } from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';
import {
  AREA_OPTIONS,
  DEPTH_OPTIONS,
  depthToMeters,
  formatNum,
  fromM2,
  fromM3,
  toM2,
  toMeters,
  type AreaUnit,
  type DepthUnit,
  type LengthUnit,
  type VolumeUnit,
} from './units';

export function calculateAreaFromDimensions(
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

export function calculateMulchVolume(areaM2: number, depthM: number): number {
  if (!(areaM2 > 0)) throw new Error('Coverage area must be positive.');
  if (!(depthM > 0)) throw new Error('Mulch depth must be positive.');
  return areaM2 * depthM;
}

export function calculateMulchCost(
  volumeM3: number,
  price: number,
  priceUnit: VolumeUnit,
): number {
  if (!(volumeM3 >= 0)) throw new Error('Volume must be ≥ 0.');
  if (!(price >= 0)) throw new Error('Price must be ≥ 0.');
  return fromM3(volumeM3, priceUnit) * price;
}

export function areaLabel(unit: AreaUnit): string {
  return AREA_OPTIONS.find((o) => o.id === unit)?.label ?? unit;
}

export function depthLabel(unit: DepthUnit): string {
  return DEPTH_OPTIONS.find((o) => o.id === unit)?.label ?? unit;
}

export function calculateMulch(input: MulchInput): MulchResult {
  const depth = Number(input.depth);
  if (!Number.isFinite(depth) || !(depth > 0)) {
    throw new Error('Enter a positive mulch layer depth.');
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
  } else {
    const length = Number(input.length);
    const width = Number(input.width);
    if (!Number.isFinite(length) || !(length > 0)) {
      throw new Error('Enter a positive length.');
    }
    if (!Number.isFinite(width) || !(width > 0)) {
      throw new Error('Enter a positive width.');
    }
    areaM2 = calculateAreaFromDimensions(
      length,
      input.lengthUnit,
      width,
      input.widthUnit,
    );
    areaDisplay = fromM2(areaM2, 'm2');
    areaUnit = 'm2';
  }

  const volumeM3 = calculateMulchVolume(areaM2, depthM);
  const volumeFt3 = fromM3(volumeM3, 'ft3');
  const volumeYd3 = fromM3(volumeM3, 'yd3');
  const volumeL = fromM3(volumeM3, 'L');

  let cost: number | null = null;
  let costLabel: string | null = null;
  if (input.price.trim() !== '') {
    const price = Number(input.price);
    if (!Number.isFinite(price) || price < 0) {
      throw new Error('Price must be ≥ 0.');
    }
    cost = calculateMulchCost(volumeM3, price, input.priceUnit);
    const unitLabel =
      input.priceUnit === 'm3'
        ? 'm³'
        : input.priceUnit === 'ft3'
          ? 'ft³'
          : input.priceUnit === 'yd3'
            ? 'yd³'
            : 'L';
    costLabel = `${formatNum(cost, 2)} (at ${formatNum(price, 4)} per ${unitLabel})`;
  }

  const primaryValue = `${formatNum(volumeM3, 4)} m³`;
  const summaryText = [
    'Mulch Calculator — Omega Calculators',
    `Coverage area: ${formatNum(areaDisplay, 4)} ${areaLabel(areaUnit)}`,
    `Mulch depth: ${formatNum(depth, 4)} ${depthLabel(input.depthUnit)}`,
    `Required volume: ${primaryValue}`,
    `Cubic feet: ${formatNum(volumeFt3, 4)} ft³`,
    `Cubic yards: ${formatNum(volumeYd3, 4)} yd³`,
    `Liters: ${formatNum(volumeL, 2)} L`,
    costLabel ? `Estimated cost: ${costLabel}` : '',
    '',
    MODEL_NOTE,
    DISCLAIMER,
  ]
    .filter(Boolean)
    .join('\n');

  return {
    areaM2,
    areaDisplay,
    areaUnit,
    depthM,
    depthDisplay: depth,
    depthUnit: input.depthUnit,
    volumeM3,
    volumeFt3,
    volumeYd3,
    volumeL,
    cost,
    costLabel,
    primaryLabel: 'Required mulch volume',
    primaryValue,
    summaryText,
  };
}

/** Live preview area in m² for dimensions mode (null if incomplete). */
export function previewAreaM2(input: MulchInput): number | null {
  if (input.mode !== 'dimensions') return null;
  const length = Number(input.length);
  const width = Number(input.width);
  if (!Number.isFinite(length) || !(length > 0)) return null;
  if (!Number.isFinite(width) || !(width > 0)) return null;
  try {
    return calculateAreaFromDimensions(
      length,
      input.lengthUnit,
      width,
      input.widthUnit,
    );
  } catch {
    return null;
  }
}
