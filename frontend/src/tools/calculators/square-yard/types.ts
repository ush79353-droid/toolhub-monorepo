import type { SquareYardResult, SquareYardShape } from './calculation';

export type { SquareYardResult, SquareYardShape };

export interface SquareYardInput {
  shape: SquareYardShape;
  sideAFt: string;
  sideBFt: string;
  radiusFt: string;
  baseFt: string;
  heightFt: string;
  areaMaterialPerYd2: string;
  areaLaborPerYd2: string;
  borderMaterialPerYd: string;
  borderLaborPerYd: string;
}

export type SquareYardFieldErrors = Partial<
  Record<keyof SquareYardInput | 'form', string>
>;

export function createDefaultInput(): SquareYardInput {
  return {
    shape: 'square',
    sideAFt: '',
    sideBFt: '',
    radiusFt: '',
    baseFt: '',
    heightFt: '',
    areaMaterialPerYd2: '0',
    areaLaborPerYd2: '0',
    borderMaterialPerYd: '0',
    borderLaborPerYd: '0',
  };
}

export function createEmptyInput(): SquareYardInput {
  return {
    shape: 'square',
    sideAFt: '',
    sideBFt: '',
    radiusFt: '',
    baseFt: '',
    heightFt: '',
    areaMaterialPerYd2: '',
    areaLaborPerYd2: '',
    borderMaterialPerYd: '',
    borderLaborPerYd: '',
  };
}

export function inputsEqual(a: SquareYardInput, b: SquareYardInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
