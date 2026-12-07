export type PoolShape = 'rectangle' | 'oval';

export interface PoolInput {
  shape: PoolShape;
  lengthM: string;
  widthM: string;
  depth1M: string;
  depth2M: string;
  waterPricePerL: string;
}

export interface PoolResult {
  shape: PoolShape;
  areaM2: number;
  avgDepthM: number;
  volumeL: number;
  waterPricePerL: number | null;
  waterCost: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type PoolFieldErrors = Partial<
  Record<keyof PoolInput | 'form', string>
>;

export function createDefaultInput(): PoolInput {
  return {
    shape: 'rectangle',
    lengthM: '',
    widthM: '',
    depth1M: '',
    depth2M: '',
    waterPricePerL: '',
  };
}

export function createEmptyInput(): PoolInput {
  return createDefaultInput();
}

export function inputsEqual(a: PoolInput, b: PoolInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
