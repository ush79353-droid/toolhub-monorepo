/**
 * Cubic yard volume (Omni Cubic Yard Calculator).
 * Convert ft³ → yd³ by ÷27. Cost = volume × price/yd³.
 * Shapes: box LWH; cube s³; cylinder πr²h; cone πr²h/3; pyramid LWH/3;
 * hemisphere 2πr³/3; rectangular tube (LW−lw)h; hollow cylinder π(R²−r²)h
 * Source: https://www.omnicalculator.com/construction/cubic-yard
 */

import type { CubicYardResult, YardShape } from './types';

export const SOURCE_NOTE =
  'Omni cubic yard: shape volume in ft³ ÷ 27; optional cost = yd³ × price.';

export const DISCLAIMER =
  'Educational yardage estimate. Confirm supplier units and waste separately.';

export const YARD_SHAPES: Record<YardShape, string> = {
  box: 'Box',
  cube: 'Cube',
  cylinder: 'Cylinder',
  cone: 'Cone',
  pyramid: 'Pyramid',
  hemisphere: 'Hemisphere',
  rectangular_tube: 'Rectangular tube',
  hollow_cylinder: 'Hollow cylinder',
};

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateCubicYard(input: {
  shape: YardShape;
  lengthFt?: number;
  widthFt?: number;
  heightFt?: number;
  radiusFt?: number;
  innerLengthFt?: number;
  innerWidthFt?: number;
  innerRadiusFt?: number;
  pricePerYd3Pkr?: number;
}): CubicYardResult {
  let volumeFt3: number;
  switch (input.shape) {
    case 'box': {
      if (
        !(input.lengthFt! > 0) ||
        !(input.widthFt! > 0) ||
        !(input.heightFt! > 0)
      ) {
        throw new Error('Box length, width, and height must be positive.');
      }
      volumeFt3 = input.lengthFt! * input.widthFt! * input.heightFt!;
      break;
    }
    case 'cube': {
      if (!(input.lengthFt! > 0)) throw new Error('Cube side must be positive.');
      volumeFt3 = input.lengthFt! ** 3;
      break;
    }
    case 'cylinder': {
      if (!(input.radiusFt! > 0) || !(input.heightFt! > 0)) {
        throw new Error('Cylinder radius and height must be positive.');
      }
      volumeFt3 = Math.PI * input.radiusFt! ** 2 * input.heightFt!;
      break;
    }
    case 'cone': {
      if (!(input.radiusFt! > 0) || !(input.heightFt! > 0)) {
        throw new Error('Cone radius and height must be positive.');
      }
      volumeFt3 = (Math.PI * input.radiusFt! ** 2 * input.heightFt!) / 3;
      break;
    }
    case 'pyramid': {
      if (
        !(input.lengthFt! > 0) ||
        !(input.widthFt! > 0) ||
        !(input.heightFt! > 0)
      ) {
        throw new Error('Pyramid base and height must be positive.');
      }
      volumeFt3 =
        (input.lengthFt! * input.widthFt! * input.heightFt!) / 3;
      break;
    }
    case 'hemisphere': {
      if (!(input.radiusFt! > 0)) {
        throw new Error('Hemisphere radius must be positive.');
      }
      volumeFt3 = (2 / 3) * Math.PI * input.radiusFt! ** 3;
      break;
    }
    case 'rectangular_tube': {
      if (
        !(input.lengthFt! > 0) ||
        !(input.widthFt! > 0) ||
        !(input.heightFt! > 0) ||
        !(input.innerLengthFt! > 0) ||
        !(input.innerWidthFt! > 0)
      ) {
        throw new Error('Rectangular tube dimensions must be positive.');
      }
      if (
        !(input.innerLengthFt! < input.lengthFt!) ||
        !(input.innerWidthFt! < input.widthFt!)
      ) {
        throw new Error('Inner tube dimensions must be smaller than outer.');
      }
      volumeFt3 =
        (input.lengthFt! * input.widthFt! -
          input.innerLengthFt! * input.innerWidthFt!) *
        input.heightFt!;
      break;
    }
    case 'hollow_cylinder': {
      if (
        !(input.radiusFt! > 0) ||
        !(input.heightFt! > 0) ||
        !(input.innerRadiusFt! >= 0)
      ) {
        throw new Error('Hollow cylinder radii and height must be valid.');
      }
      if (!(input.innerRadiusFt! < input.radiusFt!)) {
        throw new Error('Inner radius must be smaller than outer radius.');
      }
      volumeFt3 =
        Math.PI *
        (input.radiusFt! ** 2 - input.innerRadiusFt! ** 2) *
        input.heightFt!;
      break;
    }
    default:
      throw new Error('Unsupported shape.');
  }

  const volumeYd3 = volumeFt3 / 27;
  const totalPricePkr =
    input.pricePerYd3Pkr === undefined
      ? null
      : round(volumeYd3 * input.pricePerYd3Pkr, 2);

  return {
    volumeYd3: round(volumeYd3, 6),
    totalPricePkr,
    interpretation: `${round(volumeYd3, 4)} cu yd (${YARD_SHAPES[input.shape]}).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
