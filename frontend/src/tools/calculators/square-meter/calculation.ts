/**
 * Square meter area by shape (Omni Square Meter Calculator).
 *
 * square:     side²
 * rectangle:  A × B
 * circle:     π r²
 * triangle:   (base × height) / 2
 * pentagon:   side² × √(25 + 10√5) / 4
 * hexagon:    (3/2) × √3 × side²
 * octagon:    2 × (1 + √2) × side²
 * custom:     user area already in m²
 */

import type { SquareMeterResult, SquareMeterShape } from './types';

export const SOURCE_NOTE =
  'Omni Square Meter: rectangle A×B; circle πr²; triangle bh/2; regular pentagon/hexagon/octagon side formulas.';

export const DISCLAIMER =
  'Educational area estimate. Confirm measurements on site before ordering materials.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function regularPentagonArea(sideM: number): number {
  return (sideM * sideM * Math.sqrt(25 + 10 * Math.sqrt(5))) / 4;
}

export function regularHexagonArea(sideM: number): number {
  return (3 / 2) * Math.sqrt(3) * sideM * sideM;
}

export function regularOctagonArea(sideM: number): number {
  return 2 * (1 + Math.SQRT2) * sideM * sideM;
}

export function calculateSquareMeter(input: {
  shape: SquareMeterShape;
  sideAM?: number;
  sideBM?: number;
  radiusM?: number;
  baseM?: number;
  heightM?: number;
  sideM?: number;
  areaM2?: number;
}): SquareMeterResult {
  let areaM2: number;

  switch (input.shape) {
    case 'square': {
      const s = input.sideAM!;
      if (!(s > 0)) throw new Error('Side must be positive');
      areaM2 = s * s;
      break;
    }
    case 'rectangle': {
      const a = input.sideAM!;
      const b = input.sideBM!;
      if (!(a > 0) || !(b > 0)) throw new Error('Sides must be positive');
      areaM2 = a * b;
      break;
    }
    case 'circle': {
      const r = input.radiusM!;
      if (!(r > 0)) throw new Error('Radius must be positive');
      areaM2 = Math.PI * r * r;
      break;
    }
    case 'triangle': {
      const b = input.baseM!;
      const h = input.heightM!;
      if (!(b > 0) || !(h > 0)) throw new Error('Base and height must be positive');
      areaM2 = (b * h) / 2;
      break;
    }
    case 'pentagon': {
      const s = input.sideM!;
      if (!(s > 0)) throw new Error('Side must be positive');
      areaM2 = regularPentagonArea(s);
      break;
    }
    case 'hexagon': {
      const s = input.sideM!;
      if (!(s > 0)) throw new Error('Side must be positive');
      areaM2 = regularHexagonArea(s);
      break;
    }
    case 'octagon': {
      const s = input.sideM!;
      if (!(s > 0)) throw new Error('Side must be positive');
      areaM2 = regularOctagonArea(s);
      break;
    }
    case 'custom': {
      const a = input.areaM2!;
      if (!(a > 0)) throw new Error('Area must be positive');
      areaM2 = a;
      break;
    }
    default:
      throw new Error('Unsupported shape');
  }

  return {
    areaM2: round(areaM2, 6),
    interpretation: `Area ${round(areaM2, 4)} m².`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
