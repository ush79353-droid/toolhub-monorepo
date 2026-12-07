/**
 * Rebar slab mesh takeoff (Omni Rebar Calculator).
 *
 * grid = slab − 2 × edge
 * barsAlongLength = ceil(gridLength / spacing) + 1  (span the width)
 * barsAlongWidth  = ceil(gridWidth  / spacing) + 1  (span the length)
 * totalLength = barsAlongLength × gridWidth + barsAlongWidth × gridLength
 * pieces = ceil(totalLength / stockLength)
 * cost = pieces × priceEach
 *
 * Omni example: 6×4 m, 40 cm spacing, 8 cm edge → grid 5.84×3.84, 125.68 m, 21 pcs @ 12 = 252.
 */

import type { RebarResult } from './types';

export const SOURCE_NOTE =
  'Omni rebar: grid=L−2e; bars=ceil(g/s)+1 each way; length sum; pieces=ceil(total/stock).';

export const DISCLAIMER =
  'Educational slab rebar estimate. Not structural design — verify with an engineer.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateRebar(input: {
  lengthM: number;
  widthM: number;
  spacingM: number;
  edgeM: number;
  pricePerMPkr: number;
  stockLengthM: number;
  priceEachPkr: number | null;
}): RebarResult {
  if (!(input.lengthM > 0) || !(input.widthM > 0)) {
    throw new Error('Slab length and width must be positive');
  }
  if (!(input.spacingM > 0)) {
    throw new Error('Rebar spacing must be positive');
  }
  if (!(input.edgeM >= 0)) {
    throw new Error('Edge grid spacing must be non-negative');
  }
  if (!(input.stockLengthM > 0)) {
    throw new Error('Stock bar length must be positive');
  }
  if (!(input.pricePerMPkr >= 0)) {
    throw new Error('Rebar price must be non-negative');
  }

  const gridLengthM = input.lengthM - 2 * input.edgeM;
  const gridWidthM = input.widthM - 2 * input.edgeM;
  if (!(gridLengthM > 0) || !(gridWidthM > 0)) {
    throw new Error('Edge spacing leaves no positive rebar grid');
  }

  const barsAlongLength = Math.ceil(gridLengthM / input.spacingM) + 1;
  const barsAlongWidth = Math.ceil(gridWidthM / input.spacingM) + 1;
  const totalLengthM =
    barsAlongLength * gridWidthM + barsAlongWidth * gridLengthM;
  const pieces = Math.ceil(totalLengthM / input.stockLengthM);

  const derivedEach = round(input.pricePerMPkr * input.stockLengthM, 4);
  const priceEachPkr =
    input.priceEachPkr === null ? derivedEach : input.priceEachPkr;
  if (!(priceEachPkr >= 0)) {
    throw new Error('Price of a single rebar must be non-negative');
  }

  const totalCostPkr = round(pieces * priceEachPkr, 2);

  return {
    gridLengthM: round(gridLengthM, 4),
    gridWidthM: round(gridWidthM, 4),
    barsAlongLength,
    barsAlongWidth,
    totalLengthM: round(totalLengthM, 4),
    pieces,
    priceEachPkr: round(priceEachPkr, 4),
    totalCostPkr,
    interpretation: `Grid ${round(gridLengthM, 2)} × ${round(gridWidthM, 2)} m · ${round(totalLengthM, 2)} m · ${pieces} bars · ${totalCostPkr} PKR.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
