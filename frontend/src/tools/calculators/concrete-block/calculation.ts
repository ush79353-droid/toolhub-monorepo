/**
 * Concrete block wall takeoff (Omni Concrete Block Calculator).
 * wallArea = H × W (or given)
 * blockArea = bh × bw
 * blocks = ceil(wallArea / blockArea)
 * mortarBags = ceil(blocks / 33.3)  // ~3 bags / 100 blocks
 * cost = blocks × unit price
 * Sample: 10×50 ft wall, 16×8 in block → 563 blocks
 */

import type { ConcreteBlockResult } from './types';

export const SOURCE_NOTE =
  'Omni concrete block: blocks=ceil(wallArea/blockArea); mortarBags=ceil(blocks/33.3).';

export const DISCLAIMER =
  'Educational takeoff. Buy extra for cuts/breakage; mortar bags are a rule of thumb.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateConcreteBlock(input: {
  wallHeightM?: number;
  wallWidthM?: number;
  wallAreaM2?: number;
  blockHeightM: number;
  blockWidthM: number;
  pricePerBlockPkr?: number;
}): ConcreteBlockResult {
  if (!(input.blockHeightM > 0) || !(input.blockWidthM > 0)) {
    throw new Error('Block height and width must be positive.');
  }

  let wallAreaM2 = input.wallAreaM2;
  if (
    input.wallHeightM !== undefined &&
    input.wallWidthM !== undefined
  ) {
    if (!(input.wallHeightM > 0) || !(input.wallWidthM > 0)) {
      throw new Error('Wall height and width must be positive.');
    }
    const product = input.wallHeightM * input.wallWidthM;
    if (
      wallAreaM2 !== undefined &&
      Math.abs(wallAreaM2 - product) > 1e-6 * Math.max(1, product)
    ) {
      throw new Error('Wall area does not match height × width.');
    }
    wallAreaM2 = product;
  } else if (wallAreaM2 === undefined) {
    throw new Error('Enter wall height and width, or wall area.');
  } else if (!(wallAreaM2 > 0)) {
    throw new Error('Wall area must be positive.');
  }

  const blockAreaM2 = input.blockHeightM * input.blockWidthM;
  const blocksNeeded = Math.ceil(wallAreaM2 / blockAreaM2 - 1e-12);
  const mortarBags = Math.ceil(blocksNeeded / 33.3 - 1e-12);
  const pricePerBlockPkr =
    input.pricePerBlockPkr !== undefined && input.pricePerBlockPkr >= 0
      ? input.pricePerBlockPkr
      : null;
  const totalCostPkr =
    pricePerBlockPkr === null
      ? null
      : round(blocksNeeded * pricePerBlockPkr, 2);

  return {
    wallAreaM2: round(wallAreaM2, 6),
    blockAreaM2: round(blockAreaM2, 6),
    blocksNeeded,
    mortarBags,
    pricePerBlockPkr,
    totalCostPkr,
    interpretation: `${blocksNeeded} blocks · ~${mortarBags} mortar bags${
      totalCostPkr === null ? '' : ` · ${totalCostPkr} PKR`
    }.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
