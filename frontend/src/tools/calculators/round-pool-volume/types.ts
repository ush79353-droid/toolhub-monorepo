export type PoolType = 'aboveGround' | 'inGround';
export type PoolShape = 'round' | 'oval';

export interface RoundPoolVolumeInput {
  poolType: PoolType;
  shape: PoolShape;
  diameterM: string;
  widthM: string;
  depthM: string;
  depth1M: string;
  depth2M: string;
  waterPricePerL: string;
}

export interface RoundPoolVolumeResult {
  poolType: PoolType;
  shape: PoolShape;
  volumeL: number;
  waterCost: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type RoundPoolVolumeFieldErrors = Partial<
  Record<keyof RoundPoolVolumeInput | 'form', string>
>;

export function createDefaultInput(): RoundPoolVolumeInput {
  return {
    poolType: 'aboveGround',
    shape: 'round',
    diameterM: '',
    widthM: '',
    depthM: '',
    depth1M: '',
    depth2M: '',
    waterPricePerL: '',
  };
}

export function createEmptyInput(): RoundPoolVolumeInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: RoundPoolVolumeInput,
  b: RoundPoolVolumeInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
