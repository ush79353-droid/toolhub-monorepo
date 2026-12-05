import {
  DISCLAIMER,
  MODEL_NOTE,
  type PyramidBlockResult,
  type PyramidLayerInfo,
} from './types';

/** ponytail: O(log N) inventory search; side ceiling keeps sums practical. */
const MAX_SEARCH_BASE = 1_000_001;

/** Max height for base B with apex ≥ 1×1. */
export function calculateMaxPyramidHeight(baseSide: number): number {
  if (baseSide < 1) return 0;
  return Math.floor((baseSide + 1) / 2);
}

export function validatePyramidDimensions(
  baseSide: number,
  height: number
): string | null {
  if (baseSide < 1 || height < 1) return 'Base and height must be ≥ 1.';
  const maxH = calculateMaxPyramidHeight(baseSide);
  if (height > maxH) {
    return `Base ${baseSide} only supports up to ${maxH} tier(s) (need B − 2(H−1) ≥ 1).`;
  }
  return null;
}

/** Side length of 1-based tier n. */
export function calculatePyramidLayerDimensions(
  baseSide: number,
  n: number
): number {
  return baseSide - 2 * (n - 1);
}

export function calculateNthLayerBlocks(side: number): number {
  return side * side;
}

export function calculatePyramidBlocks(
  baseSide: number,
  height: number
): number {
  let total = 0;
  for (let i = 0; i < height; i++) {
    const side = baseSide - 2 * i;
    total += side * side;
  }
  return total;
}

export function buildPyramidLayers(
  baseSide: number,
  height: number
): PyramidLayerInfo[] {
  const layers: PyramidLayerInfo[] = [];
  for (let n = 1; n <= height; n++) {
    const side = calculatePyramidLayerDimensions(baseSide, n);
    layers.push({
      tier: n,
      side,
      blocks: calculateNthLayerBlocks(side),
    });
  }
  return layers;
}

/**
 * Largest pointed pyramid (H = max for B) that fits in inventory.
 * Selection rule: maximize base B with full apex height (binary search).
 */
export function calculatePyramidFromInventory(inventory: number): {
  base: number;
  height: number;
  blocks: number;
} | null {
  if (inventory < 1) return null;
  let lo = 1;
  let hi = Math.min(MAX_SEARCH_BASE, inventory);
  let best: { base: number; height: number; blocks: number } | null = null;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    const h = calculateMaxPyramidHeight(mid);
    const blocks = calculatePyramidBlocks(mid, h);
    if (blocks <= inventory) {
      best = { base: mid, height: h, blocks };
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return best;
}

export function calculateRemainingBlocks(
  inventory: number,
  required: number
): { remaining: number; additional: number; sufficient: boolean } {
  if (inventory >= required) {
    return {
      remaining: inventory - required,
      additional: 0,
      sufficient: true,
    };
  }
  return {
    remaining: 0,
    additional: required - inventory,
    sufficient: false,
  };
}

export function generatePyramidResult(opts: {
  baseSide: number;
  height: number;
  nthTier: number | null;
  inventory: number | null;
}): PyramidBlockResult | { error: string } {
  const { baseSide, height, nthTier, inventory } = opts;
  const geom = validatePyramidDimensions(baseSide, height);
  if (geom) return { error: geom };

  const totalBlocks = calculatePyramidBlocks(baseSide, height);
  const layers = buildPyramidLayers(baseSide, height);
  const maxHeight = calculateMaxPyramidHeight(baseSide);

  let nthSide: number | null = null;
  let nthBlocks: number | null = null;
  const nth: number | null = nthTier;
  if (nth != null) {
    if (nth < 1 || nth > height) {
      return {
        error: `nth tier must be between 1 and ${height} for this pyramid.`,
      };
    }
    nthSide = calculatePyramidLayerDimensions(baseSide, nth);
    nthBlocks = calculateNthLayerBlocks(nthSide);
  }

  let recommendedBase: number | null = null;
  let recommendedHeight: number | null = null;
  let recommendedBlocks: number | null = null;
  let remainingBlocks: number | null = null;
  let additionalNeeded: number | null = null;
  let inventorySufficient: boolean | null = null;

  if (inventory != null) {
    const rec = calculatePyramidFromInventory(inventory);
    if (rec) {
      recommendedBase = rec.base;
      recommendedHeight = rec.height;
      recommendedBlocks = rec.blocks;
      const vs = calculateRemainingBlocks(inventory, rec.blocks);
      remainingBlocks = vs.remaining;
      additionalNeeded = vs.additional;
      inventorySufficient = vs.sufficient;
    } else {
      recommendedBase = null;
      recommendedHeight = null;
      recommendedBlocks = 0;
      remainingBlocks = inventory;
      additionalNeeded = 0;
      inventorySufficient = true;
    }
  }

  return {
    height,
    baseSide,
    maxHeight,
    totalBlocks,
    layers,
    nthTier: nth,
    nthSide,
    nthBlocks,
    inventory,
    recommendedBase,
    recommendedHeight,
    recommendedBlocks,
    remainingBlocks,
    additionalNeeded,
    inventorySufficient,
    summaryText: `${baseSide}×${baseSide} base · ${height} tiers · ${totalBlocks} blocks${
      nthBlocks != null ? ` · tier ${nth}: ${nthSide}²=${nthBlocks}` : ''
    }`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: PyramidBlockResult,
  pageUrl: string
): string {
  return [
    result.summaryText,
    result.inventory != null
      ? `Inventory ${result.inventory} → recommend ${result.recommendedBase}×${result.recommendedBase} @ ${result.recommendedHeight} tiers (${result.recommendedBlocks} blocks)`
      : '',
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
