/**
 * Minecraft Circle Generator — discrete block raster circle with thickness.
 */

export const MODEL_NOTE =
  'Each cell is a Minecraft block. Outline = filled circle of diameter D minus filled circle of diameter max(0, D − 2×thickness), same center. Block count = occupied outline cells. Square blocks approximate a curve—not a smooth mathematical circle.';

export const DISCLAIMER =
  'Building aid only. In-game placement may differ with perspective and block choice. Large diameters can be heavy on mobile; max diameter is capped for performance.';

export const GUIDANCE_NOTE =
  'Experiment with the diameter and thickness to generate your Minecraft circle. The preview updates live; use the pattern as a row-by-row build guide.';

export const MAX_DIAMETER = 64;

export type CellKind = 'empty' | 'ring' | 'interior';

export interface MinecraftCircleInput {
  diameter: string;
  thickness: string;
}

export interface MinecraftCircleResult {
  diameter: number;
  thickness: number;
  width: number;
  height: number;
  /** Row-major D×D: true = place a ring block. */
  ringMask: boolean[][];
  /** Visual kinds for coloring. */
  cells: CellKind[][];
  blockCount: number;
  patternText: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type McFieldErrors = {
  form?: string;
  diameter?: string;
  thickness?: string;
};

export function createEmptyInput(): MinecraftCircleInput {
  return {
    diameter: '10',
    thickness: '1',
  };
}

export function createBlankInput(): MinecraftCircleInput {
  return {
    diameter: '',
    thickness: '',
  };
}
