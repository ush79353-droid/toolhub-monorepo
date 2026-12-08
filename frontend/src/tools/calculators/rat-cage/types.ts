export type RatSpaceMode = '57' | '71' | 'custom';

export interface RatCageInput {
  heightCm: string;
  lengthCm: string;
  widthCm: string;
  spaceMode: RatSpaceMode;
  customLitersPerRat: string;
}

export interface RatCageResult {
  volumeL: number;
  litersPerRat: number;
  maxRats: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type RatCageFieldErrors = Partial<
  Record<keyof RatCageInput | 'form', string>
>;

export function createDefaultInput(): RatCageInput {
  return {
    heightCm: '50',
    lengthCm: '80',
    widthCm: '50',
    spaceMode: '71',
    customLitersPerRat: '',
  };
}

export function createEmptyInput(): RatCageInput {
  return {
    heightCm: '',
    lengthCm: '',
    widthCm: '',
    spaceMode: '71',
    customLitersPerRat: '',
  };
}
