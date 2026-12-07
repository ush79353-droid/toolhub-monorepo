export type WebCount = 2 | 3 | 4;

export interface ConcreteBlockFillInput {
  wallWidthM: string;
  wallHeightM: string;
  webCount: WebCount;
  blockWidthCm: string;
  blockHeightCm: string;
  blockThicknessCm: string;
  endWebCm: string;
  shellCm: string;
  wastePct: string;
}

export interface ConcreteBlockFillResult {
  coreVolumeCm3: number;
  coreVolumeM3: number;
  blocksNeeded: number;
  fillVolumeM3: number;
  finalVolumeM3: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type ConcreteBlockFillFieldErrors = Partial<
  Record<keyof ConcreteBlockFillInput | 'form', string>
>;

export function createDefaultInput(): ConcreteBlockFillInput {
  return {
    wallWidthM: '',
    wallHeightM: '',
    webCount: 2,
    blockWidthCm: '40',
    blockHeightCm: '20',
    blockThicknessCm: '20',
    endWebCm: '3.175',
    shellCm: '3.175',
    wastePct: '5',
  };
}

export function createEmptyInput(): ConcreteBlockFillInput {
  return {
    wallWidthM: '',
    wallHeightM: '',
    webCount: 2,
    blockWidthCm: '',
    blockHeightCm: '',
    blockThicknessCm: '',
    endWebCm: '',
    shellCm: '',
    wastePct: '',
  };
}

export function inputsEqual(
  a: ConcreteBlockFillInput,
  b: ConcreteBlockFillInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
