/**
 * Aluminum weight calculator.
 *
 * weight = density × volume × pieces
 *
 * Alloy densities (kg/m³) from Omni Calculator aluminum alloy chart.
 * Rectangular prism volume = L × W × thickness.
 *
 * Fixture (Omni FAQ): 4×8 ft × 1/4 in average aluminum ≈ 51.05 kg (112.55 lb).
 *
 * Source: https://www.omnicalculator.com/construction/aluminum-weight
 */

import type {
  AlloyId,
  AluminumWeightResult,
  LengthUnit,
  MassUnit,
  ShapeId,
} from './types';

export const ALLOY_DENSITY_KG_M3: Record<AlloyId, number> = {
  average: 2700,
  alclad: 2800,
  '1100': 2710,
  '2011': 2820,
  '2014': 2800,
  '2024': 2780,
  '3003': 2730,
  '5052': 2680,
  '5083': 2660,
  '5086': 2660,
  '6061': 2700,
  '6063': 2700,
  '7050': 2830,
  '7075': 2810,
};

export const ALLOY_LABELS: Record<AlloyId, string> = {
  average: 'Aluminum (average)',
  alclad: 'Alclad aluminum',
  '1100': 'Aluminum 1100',
  '2011': 'Aluminum 2011',
  '2014': 'Aluminum 2014',
  '2024': 'Aluminum 2024',
  '3003': 'Aluminum 3003',
  '5052': 'Aluminum 5052',
  '5083': 'Aluminum 5083',
  '5086': 'Aluminum 5086',
  '6061': 'Aluminum 6061',
  '6063': 'Aluminum 6063',
  '7050': 'Aluminum 7050',
  '7075': 'Aluminum 7075',
};

export const SHAPE_LABELS: Record<ShapeId, string> = {
  rectangular: 'Rectangular prism (plate)',
  circular: 'Circular prism',
  hexagonal: 'Hexagonal prism',
  pipe: 'Pipe / tube',
  sphere: 'Sphere',
  wire: 'Wire',
};

export const LB_PER_KG = 2.2046226218;

export const SOURCE_NOTE =
  'Total weight = alloy density (kg/m³) × shape volume (m³) × number of pieces. Densities follow the Omni aluminum alloy chart (average aluminum 2,700 kg/m³).';

export const DISCLAIMER =
  'Educational metal-weight worksheet. Alloy density can vary by temper and composition; verify with mill data for purchasing.';

export function lengthToMeters(value: number, unit: LengthUnit): number {
  switch (unit) {
    case 'm':
      return value;
    case 'cm':
      return value / 100;
    case 'mm':
      return value / 1000;
    case 'ft':
      return value * 0.3048;
    case 'in':
      return value * 0.0254;
    default:
      throw new Error('Invalid length unit');
  }
}

export function kgToDisplay(kg: number, unit: MassUnit): number {
  return unit === 'lb' ? kg * LB_PER_KG : kg;
}

export function formatMass(kg: number, unit: MassUnit): string {
  const value = kgToDisplay(kg, unit);
  const rounded = Math.round(value * 100) / 100;
  return `${rounded.toLocaleString('en-US', {
    maximumFractionDigits: 2,
  })} ${unit}`;
}

export function rectangularVolumeM3(
  lengthM: number,
  widthM: number,
  thicknessM: number,
): number {
  return lengthM * widthM * thicknessM;
}

export function circularPrismVolumeM3(diameterM: number, lengthM: number): number {
  const r = diameterM / 2;
  return Math.PI * r * r * lengthM;
}

export function hexagonalPrismVolumeM3(
  flatToFlatM: number,
  lengthM: number,
): number {
  // Regular hexagon area = (3√3/2) × side²; flat-to-flat = √3 × side → side = F/√3
  const side = flatToFlatM / Math.sqrt(3);
  const area = ((3 * Math.sqrt(3)) / 2) * side * side;
  return area * lengthM;
}

export function pipeVolumeM3(
  outerDiameterM: number,
  wallThicknessM: number,
  lengthM: number,
): number {
  const inner = outerDiameterM - 2 * wallThicknessM;
  if (inner < 0) throw new Error('Wall thickness too large for outer diameter');
  const outerR = outerDiameterM / 2;
  const innerR = inner / 2;
  return Math.PI * (outerR * outerR - innerR * innerR) * lengthM;
}

export function sphereVolumeM3(diameterM: number): number {
  const r = diameterM / 2;
  return (4 / 3) * Math.PI * r * r * r;
}

export function shapeVolumeM3(
  shape: ShapeId,
  dims: {
    lengthM: number;
    widthM: number;
    thicknessM: number;
    diameterM: number;
    outerDiameterM: number;
    wallThicknessM: number;
  },
): number {
  switch (shape) {
    case 'rectangular':
      return rectangularVolumeM3(dims.lengthM, dims.widthM, dims.thicknessM);
    case 'circular':
    case 'wire':
      return circularPrismVolumeM3(dims.diameterM, dims.lengthM);
    case 'hexagonal':
      return hexagonalPrismVolumeM3(dims.diameterM, dims.lengthM);
    case 'pipe':
      return pipeVolumeM3(
        dims.outerDiameterM,
        dims.wallThicknessM,
        dims.lengthM,
      );
    case 'sphere':
      return sphereVolumeM3(dims.diameterM);
    default:
      throw new Error('Unsupported shape');
  }
}

export function calculateAluminumWeight(input: {
  alloy: AlloyId;
  shape: ShapeId;
  lengthM: number;
  widthM: number;
  thicknessM: number;
  diameterM: number;
  outerDiameterM: number;
  wallThicknessM: number;
  pieces: number;
  massUnit: MassUnit;
}): AluminumWeightResult {
  if (!Number.isFinite(input.pieces) || input.pieces <= 0) {
    throw new Error('Invalid piece count');
  }
  const densityKgPerM3 = ALLOY_DENSITY_KG_M3[input.alloy];
  const volumeM3 = shapeVolumeM3(input.shape, input);
  if (!(volumeM3 > 0)) throw new Error('Volume must be positive');
  const totalWeightKg = densityKgPerM3 * volumeM3 * input.pieces;

  return {
    volumeM3: Math.round(volumeM3 * 1e9) / 1e9,
    densityKgPerM3,
    pieces: input.pieces,
    totalWeightKg,
    formattedWeight: formatMass(totalWeightKg, input.massUnit),
    massUnit: input.massUnit,
    interpretation: `${ALLOY_LABELS[input.alloy]} dens. ${densityKgPerM3} kg/m³ × ${SHAPE_LABELS[input.shape].toLowerCase()} volume × ${input.pieces} → ${formatMass(totalWeightKg, input.massUnit)}.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
