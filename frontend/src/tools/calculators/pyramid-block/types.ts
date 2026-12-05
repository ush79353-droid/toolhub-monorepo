/**
 * Pyramid Block Calculator — square stepped Minecraft pyramid (side −2 per tier).
 */

export const MODEL_NOTE =
  'Solid square tiers: layer i (0-based) is side (B−2i)². Total N = Σ(B−2i)² for i=0…H−1. Valid only when B−2(H−1) ≥ 1, i.e. H ≤ ⌊(B+1)/2⌋. Inventory mode picks the largest pointed pyramid (apex 1×1) whose full height fits.';

export const DISCLAIMER =
  'Build-planning aid for solid filled tiers. Hollow shells, stairs, or decorative offsets need different counts. Large bases are capped for performance.';

export const GUIDANCE_NOTE =
  'Enter height and base side for total blocks, pick an nth tier for its size, and optionally check inventory against a recommended pointed pyramid.';

export const MAX_BASE = 501;

export interface PyramidBlockInput {
  height: string;
  baseSide: string;
  nthTier: string;
  inventory: string;
}

export interface PyramidLayerInfo {
  tier: number;
  side: number;
  blocks: number;
}

export interface PyramidBlockResult {
  height: number;
  baseSide: number;
  maxHeight: number;
  totalBlocks: number;
  layers: PyramidLayerInfo[];
  nthTier: number | null;
  nthSide: number | null;
  nthBlocks: number | null;
  inventory: number | null;
  recommendedBase: number | null;
  recommendedHeight: number | null;
  recommendedBlocks: number | null;
  remainingBlocks: number | null;
  additionalNeeded: number | null;
  inventorySufficient: boolean | null;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type PbFieldErrors = {
  form?: string;
  height?: string;
  baseSide?: string;
  nthTier?: string;
  inventory?: string;
};

export function createEmptyInput(): PyramidBlockInput {
  return {
    height: '5',
    baseSide: '9',
    nthTier: '3',
    inventory: '200',
  };
}

export function createBlankInput(): PyramidBlockInput {
  return {
    height: '',
    baseSide: '',
    nthTier: '',
    inventory: '',
  };
}
