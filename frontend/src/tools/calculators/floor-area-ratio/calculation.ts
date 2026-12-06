/**
 * Floor area ratio / FSI indices (Omni Construction Floor Area Ratio).
 *
 * Carpet area = indoor area − walls area
 * Built-up area = carpet area + walls area
 * Carpet-to-built-up ratio = carpet / built-up
 * Super built-up = built-up + common / units
 * Super built-up = (1 + loading factor) × carpet  ⇒  LF = super/carpet − 1
 * Total built-up = built-up × number of units
 * OSR = open space / total land area
 * FAR / FSI = total built-up / total land area
 *
 * Omni example: built-up 1400, ratio 60% → carpet 840; units 100; land 4 acres
 * (174,240 sq ft) → total built-up 140,000 → FAR ≈ 0.8035.
 */

import type { FloorAreaRatioResult } from './types';

export const SOURCE_NOTE =
  'Omni FAR/FSI: total built-up / land; OSR = open space / land; LF from super vs carpet.';

export const DISCLAIMER =
  'Educational planning ratios only. Local zoning FAR definitions and saleable-area rules may differ.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export interface FloorAreaRatioCalcInput {
  carpetArea: number | null;
  builtUpArea: number | null;
  carpetToBuiltUpRatio: number | null; // fraction 0–1
  numberOfUnits: number;
  commonArea: number | null;
  openSpaceArea: number | null;
  totalLandArea: number | null;
  indoorArea: number | null;
  wallsArea: number | null;
}

export function calculateFloorAreaRatio(
  input: FloorAreaRatioCalcInput,
): FloorAreaRatioResult {
  if (!(input.numberOfUnits > 0) || !Number.isFinite(input.numberOfUnits)) {
    throw new Error('Number of units must be positive');
  }

  let carpet = input.carpetArea;
  let builtUp = input.builtUpArea;
  let walls = input.wallsArea;
  let indoor = input.indoorArea;
  const ratio = input.carpetToBuiltUpRatio;

  if (
    carpet === null &&
    builtUp !== null &&
    ratio !== null &&
    ratio > 0
  ) {
    carpet = builtUp * ratio;
  }
  if (
    builtUp === null &&
    carpet !== null &&
    ratio !== null &&
    ratio > 0
  ) {
    builtUp = carpet / ratio;
  }
  if (
    indoor !== null &&
    walls !== null &&
    indoor > walls
  ) {
    const fromIndoor = indoor - walls;
    if (carpet === null) carpet = fromIndoor;
    if (builtUp === null) builtUp = fromIndoor + walls;
  }
  if (carpet !== null && walls !== null && indoor === null) {
    indoor = carpet + walls;
  }
  if (carpet !== null && builtUp !== null && walls === null) {
    walls = builtUp - carpet;
  }
  if (carpet !== null && walls !== null && builtUp === null) {
    builtUp = carpet + walls;
  }
  if (builtUp !== null && walls !== null && carpet === null) {
    carpet = builtUp - walls;
  }

  if (
    carpet === null ||
    builtUp === null ||
    !(carpet > 0) ||
    !(builtUp > 0)
  ) {
    throw new Error('Provide carpet and built-up areas (or ratio + one of them)');
  }
  if (carpet > builtUp) {
    throw new Error('Carpet area cannot exceed built-up area');
  }

  if (walls === null) walls = builtUp - carpet;
  if (indoor === null) indoor = carpet + walls;

  const carpetToBuiltUpRatioPct = (carpet / builtUp) * 100;
  const totalBuiltUpArea = builtUp * input.numberOfUnits;

  let superBuiltUpArea: number | null = null;
  let loadingFactor: number | null = null;
  if (input.commonArea !== null && input.commonArea >= 0) {
    superBuiltUpArea =
      builtUp + input.commonArea / input.numberOfUnits;
    loadingFactor = superBuiltUpArea / carpet - 1;
  }

  let openSpaceRatio: number | null = null;
  let floorAreaRatio: number | null = null;
  if (input.totalLandArea !== null && input.totalLandArea > 0) {
    floorAreaRatio = totalBuiltUpArea / input.totalLandArea;
    if (input.openSpaceArea !== null && input.openSpaceArea >= 0) {
      openSpaceRatio = input.openSpaceArea / input.totalLandArea;
    }
  }

  return {
    carpetArea: round(carpet, 4),
    builtUpArea: round(builtUp, 4),
    carpetToBuiltUpRatioPct: round(carpetToBuiltUpRatioPct, 4),
    numberOfUnits: input.numberOfUnits,
    superBuiltUpArea:
      superBuiltUpArea === null ? null : round(superBuiltUpArea, 4),
    totalBuiltUpArea: round(totalBuiltUpArea, 4),
    indoorArea: round(indoor, 4),
    wallsArea: round(walls, 4),
    commonArea: input.commonArea,
    openSpaceArea: input.openSpaceArea,
    totalLandArea: input.totalLandArea,
    loadingFactor:
      loadingFactor === null ? null : round(loadingFactor, 6),
    openSpaceRatio:
      openSpaceRatio === null ? null : round(openSpaceRatio, 6),
    floorAreaRatio:
      floorAreaRatio === null ? null : round(floorAreaRatio, 6),
    interpretation: `FAR ${floorAreaRatio === null ? '—' : round(floorAreaRatio, 4)}; total built-up ${round(totalBuiltUpArea, 2)}.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
