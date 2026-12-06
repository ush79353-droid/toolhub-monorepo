/**
 * Advanced square-yard area/perimeter + cost (Omni construction reference).
 * Input lengths in feet; area in yd²; perimeter in yd (1 yd = 3 ft).
 * Total cost = area×(areaMat+areaLabor) + perimeter×(borderMat+borderLabor).
 */

export type SquareYardShape = 'square' | 'rectangle' | 'circle' | 'triangle';

export interface SquareYardResult {
  areaYd2: number;
  perimeterYd: number;
  totalCost: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export const SOURCE_NOTE =
  'Convert feet→yards (÷3); area/perimeter by shape; cost = area×unit area prices + perimeter×border prices.';

export const DISCLAIMER =
  'Educational estimate. Diagrams are schematic; verify field measurements before purchasing.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

const FT_PER_YD = 3;

export function calculateSquareYard(input: {
  shape: SquareYardShape;
  sideAFt: number | null;
  sideBFt: number | null;
  radiusFt: number | null;
  baseFt: number | null;
  heightFt: number | null;
  areaMaterialPerYd2: number;
  areaLaborPerYd2: number;
  borderMaterialPerYd: number;
  borderLaborPerYd: number;
}): SquareYardResult {
  let areaYd2 = 0;
  let perimeterYd = 0;

  switch (input.shape) {
    case 'square': {
      if (input.sideAFt === null || !(input.sideAFt > 0)) {
        throw new Error('Enter a positive square side length.');
      }
      const a = input.sideAFt / FT_PER_YD;
      areaYd2 = a * a;
      perimeterYd = 4 * a;
      break;
    }
    case 'rectangle': {
      if (
        input.sideAFt === null ||
        input.sideBFt === null ||
        !(input.sideAFt > 0) ||
        !(input.sideBFt > 0)
      ) {
        throw new Error('Enter positive rectangle length and width.');
      }
      const a = input.sideAFt / FT_PER_YD;
      const b = input.sideBFt / FT_PER_YD;
      areaYd2 = a * b;
      perimeterYd = 2 * (a + b);
      break;
    }
    case 'circle': {
      if (input.radiusFt === null || !(input.radiusFt > 0)) {
        throw new Error('Enter a positive circle radius.');
      }
      const r = input.radiusFt / FT_PER_YD;
      areaYd2 = Math.PI * r * r;
      perimeterYd = 2 * Math.PI * r;
      break;
    }
    case 'triangle': {
      if (
        input.baseFt === null ||
        input.heightFt === null ||
        !(input.baseFt > 0) ||
        !(input.heightFt > 0)
      ) {
        throw new Error('Enter positive triangle base and height.');
      }
      const base = input.baseFt / FT_PER_YD;
      const height = input.heightFt / FT_PER_YD;
      areaYd2 = (base * height) / 2;
      // Right-triangle perimeter from legs base & height (Omni-style two-dim entry).
      const hypot = Math.sqrt(base * base + height * height);
      perimeterYd = base + height + hypot;
      break;
    }
  }

  for (const price of [
    input.areaMaterialPerYd2,
    input.areaLaborPerYd2,
    input.borderMaterialPerYd,
    input.borderLaborPerYd,
  ]) {
    if (!(price >= 0)) throw new Error('Prices cannot be negative.');
  }

  const totalCost =
    areaYd2 * (input.areaMaterialPerYd2 + input.areaLaborPerYd2) +
    perimeterYd * (input.borderMaterialPerYd + input.borderLaborPerYd);

  return {
    areaYd2: round(areaYd2, 6),
    perimeterYd: round(perimeterYd, 6),
    totalCost: round(totalCost, 2),
    interpretation: `${round(areaYd2, 2)} yd², perimeter ${round(perimeterYd, 2)} yd → ${round(totalCost, 2)} PKR.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
