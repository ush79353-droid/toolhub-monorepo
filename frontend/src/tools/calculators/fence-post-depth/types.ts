export interface FencePostDepthInput {
  heightM: string;
  modifyRatio: boolean;
  ratio: string;
}

export interface FencePostDepthResult {
  depthM: number;
  postLengthM: number;
  ratioUsed: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type FencePostDepthFieldErrors = Partial<
  Record<keyof FencePostDepthInput | 'form', string>
>;

export function createDefaultInput(): FencePostDepthInput {
  return {
    heightM: '',
    modifyRatio: false,
    ratio: '0.33',
  };
}

export function createEmptyInput(): FencePostDepthInput {
  return {
    heightM: '',
    modifyRatio: false,
    ratio: '',
  };
}

export function inputsEqual(
  a: FencePostDepthInput,
  b: FencePostDepthInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
