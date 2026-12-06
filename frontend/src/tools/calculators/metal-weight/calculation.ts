/**
 * Metal weight (Omni Construction Metal Weight).
 *
 * totalWeight = volume × density × pieces
 *
 * Densities (kg/m³) from Omni metal weight chart; steel default 7,860.
 * Shapes: rectangular sheet, circular/hex prism, pipe, sphere, wire.
 */

import type { MetalShapeId, MetalWeightResult } from './types';

export const SOURCE_NOTE =
  'Omni metal weight: mass = ρ × V × n. Steel ρ = 7,860 kg/m³.';

export const DISCLAIMER =
  'Educational estimate. Alloy temper and coatings change density; verify mill data.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function metalShapeVolumeM3(
  shape: MetalShapeId,
  dims: {
    lengthM: number | null;
    widthM: number | null;
    thicknessM: number | null;
    diameterM: number | null;
    outerDiameterM: number | null;
    wallThicknessM: number | null;
  },
): number {
  switch (shape) {
    case 'rectangular': {
      if (
        dims.lengthM === null ||
        dims.widthM === null ||
        dims.thicknessM === null ||
        !(dims.lengthM > 0) ||
        !(dims.widthM > 0) ||
        !(dims.thicknessM > 0)
      ) {
        throw new Error('Length, width, and thickness must be positive');
      }
      return dims.lengthM * dims.widthM * dims.thicknessM;
    }
    case 'circular':
    case 'wire': {
      if (
        dims.diameterM === null ||
        dims.lengthM === null ||
        !(dims.diameterM > 0) ||
        !(dims.lengthM > 0)
      ) {
        throw new Error('Diameter and length must be positive');
      }
      const r = dims.diameterM / 2;
      return Math.PI * r * r * dims.lengthM;
    }
    case 'hexagonal': {
      if (
        dims.diameterM === null ||
        dims.lengthM === null ||
        !(dims.diameterM > 0) ||
        !(dims.lengthM > 0)
      ) {
        throw new Error('Flat-to-flat and length must be positive');
      }
      const side = dims.diameterM / Math.sqrt(3);
      const area = ((3 * Math.sqrt(3)) / 2) * side * side;
      return area * dims.lengthM;
    }
    case 'pipe': {
      if (
        dims.outerDiameterM === null ||
        dims.wallThicknessM === null ||
        dims.lengthM === null ||
        !(dims.outerDiameterM > 0) ||
        !(dims.wallThicknessM > 0) ||
        !(dims.lengthM > 0)
      ) {
        throw new Error('Pipe outer diameter, wall, and length must be positive');
      }
      const inner = dims.outerDiameterM - 2 * dims.wallThicknessM;
      if (inner < 0) throw new Error('Wall thickness too large for outer diameter');
      const or = dims.outerDiameterM / 2;
      const ir = inner / 2;
      return Math.PI * (or * or - ir * ir) * dims.lengthM;
    }
    case 'sphere': {
      if (dims.diameterM === null || !(dims.diameterM > 0)) {
        throw new Error('Sphere diameter must be positive');
      }
      const r = dims.diameterM / 2;
      return (4 / 3) * Math.PI * r * r * r;
    }
    default:
      throw new Error('Unsupported metal shape');
  }
}

export function calculateMetalWeight(input: {
  densityKgM3: number;
  shape: MetalShapeId;
  lengthM: number | null;
  widthM: number | null;
  thicknessM: number | null;
  diameterM: number | null;
  outerDiameterM: number | null;
  wallThicknessM: number | null;
  quantity: number;
}): MetalWeightResult {
  if (!(input.densityKgM3 > 0)) throw new Error('Density must be positive');
  if (!(input.quantity > 0)) throw new Error('Quantity must be positive');

  const volumePerPieceM3 = metalShapeVolumeM3(input.shape, input);
  const totalWeightKg = volumePerPieceM3 * input.densityKgM3 * input.quantity;

  return {
    densityKgM3: round(input.densityKgM3, 4),
    volumePerPieceM3: round(volumePerPieceM3, 9),
    quantity: round(input.quantity, 4),
    totalWeightKg: round(totalWeightKg, 4),
    interpretation: `${round(totalWeightKg, 2)} kg for ${input.quantity} piece(s) @ ${round(input.densityKgM3, 0)} kg/m³.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
