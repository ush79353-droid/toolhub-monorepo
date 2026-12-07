/**
 * Cell dilution: C1 × V1 = C2 × V2
 * Solve exactly one missing variable from the other three.
 * Source: https://www.omnicalculator.com/biology/cell-dilution
 */

import type { CellDilutionResult, CellDilutionSolvedField } from './types';

export const SOURCE_NOTE = 'Omni Cell Dilution Calculator — C1×V1 = C2×V2.';
export const DISCLAIMER =
  'Laboratory planning aid only — verify volumes and sterile technique for your protocol.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateCellDilution(input: {
  initialConcentration: number | null;
  volumeForSuspension: number | null;
  finalConcentration: number | null;
  finalVolume: number | null;
}): CellDilutionResult {
  const c1 = input.initialConcentration;
  const v1 = input.volumeForSuspension;
  const c2 = input.finalConcentration;
  const v2 = input.finalVolume;

  const known = [c1, v1, c2, v2].filter((x) => x != null).length;
  if (known !== 3) {
    throw new Error('Enter exactly three values to solve for the fourth.');
  }

  let solvedField: CellDilutionSolvedField;
  let outC1 = c1;
  let outV1 = v1;
  let outC2 = c2;
  let outV2 = v2;

  if (c1 == null) {
    if (!(v1! > 0)) throw new Error('Volume for suspension must be positive.');
    outC1 = (c2! * v2!) / v1!;
    solvedField = 'initialConcentration';
  } else if (v1 == null) {
    if (!(c1 > 0)) throw new Error('Initial concentration must be positive.');
    outV1 = (c2! * v2!) / c1;
    solvedField = 'volumeForSuspension';
  } else if (c2 == null) {
    if (!(v2! > 0)) throw new Error('Final volume must be positive.');
    outC2 = (c1 * v1) / v2!;
    solvedField = 'finalConcentration';
  } else {
    if (!(c2 > 0)) throw new Error('Final concentration must be positive.');
    outV2 = (c1 * v1) / c2;
    solvedField = 'finalVolume';
  }

  if (
    !(outC1! > 0) ||
    !(outV1! > 0) ||
    !(outC2! > 0) ||
    !(outV2! > 0) ||
    !Number.isFinite(outC1!) ||
    !Number.isFinite(outV1!) ||
    !Number.isFinite(outC2!) ||
    !Number.isFinite(outV2!)
  ) {
    throw new Error('Dilution values must be positive finite numbers.');
  }
  if (outV1! > outV2! + 1e-12) {
    throw new Error(
      'Impossible dilution: stock volume cannot exceed final volume.',
    );
  }

  const diluent = outV2! - outV1!;
  const factor = outC1! / outC2!;

  return {
    solvedField,
    initialConcentration: round(outC1!, 6),
    volumeForSuspension: round(outV1!, 6),
    finalConcentration: round(outC2!, 6),
    finalVolume: round(outV2!, 6),
    diluentVolume: round(diluent, 6),
    dilutionFactor: round(factor, 6),
    interpretation: `Solved ${solvedField}: C1×V1=C2×V2. Diluent ≈ ${round(diluent, 4)} mL; dilution factor ≈ ${round(factor, 4)}×.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
