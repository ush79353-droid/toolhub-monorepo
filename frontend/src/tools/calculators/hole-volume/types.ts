export type HoleShape = 'circular' | 'rectangular';

export interface HoleVolumeInput {
  circDepthCm: string;
  circRadiusCm: string;
  circDiameterCm: string;
  rectDepthCm: string;
  rectLengthCm: string;
  rectWidthCm: string;
  postShape: HoleShape;
  wastePct: string;
  postCount: string;
}

export interface HoleVolumeResult {
  circVolumeM3: number | null;
  rectVolumeM3: number | null;
  postHoleVolumeM3: number | null;
  wastePct: number;
  postCount: number;
  concreteVolumeM3: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type HoleVolumeFieldErrors = Partial<
  Record<keyof HoleVolumeInput | 'form', string>
>;

export function createDefaultInput(): HoleVolumeInput {
  return {
    circDepthCm: '',
    circRadiusCm: '',
    circDiameterCm: '',
    rectDepthCm: '',
    rectLengthCm: '',
    rectWidthCm: '',
    postShape: 'circular',
    wastePct: '7',
    postCount: '',
  };
}

export function createEmptyInput(): HoleVolumeInput {
  return {
    ...createDefaultInput(),
    wastePct: '',
  };
}

export function inputsEqual(a: HoleVolumeInput, b: HoleVolumeInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
