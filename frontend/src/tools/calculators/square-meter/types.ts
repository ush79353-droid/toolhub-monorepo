/** Square meter area by shape (Omni Square Meter Calculator). */

export type SquareMeterShape =
  | 'square'
  | 'rectangle'
  | 'circle'
  | 'triangle'
  | 'pentagon'
  | 'hexagon'
  | 'octagon'
  | 'custom';

export interface SquareMeterInput {
  shape: SquareMeterShape;
  sideA: string;
  sideB: string;
  radius: string;
  base: string;
  height: string;
  side: string;
  areaManual: string;
}

export interface SquareMeterResult {
  areaM2: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type SquareMeterFieldErrors = Partial<
  Record<keyof SquareMeterInput | 'form', string>
>;

export const SHAPE_OPTIONS: { value: SquareMeterShape; label: string }[] = [
  { value: 'rectangle', label: 'Rectangle' },
  { value: 'square', label: 'Square' },
  { value: 'circle', label: 'Circle' },
  { value: 'triangle', label: 'Triangle' },
  { value: 'pentagon', label: 'Pentagon' },
  { value: 'hexagon', label: 'Hexagon' },
  { value: 'octagon', label: 'Octagon' },
  { value: 'custom', label: 'Custom' },
];

export function createDefaultInput(): SquareMeterInput {
  return {
    shape: 'rectangle',
    sideA: '',
    sideB: '',
    radius: '',
    base: '',
    height: '',
    side: '',
    areaManual: '',
  };
}

export function createEmptyInput(): SquareMeterInput {
  return createDefaultInput();
}

export function inputsEqual(a: SquareMeterInput, b: SquareMeterInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
