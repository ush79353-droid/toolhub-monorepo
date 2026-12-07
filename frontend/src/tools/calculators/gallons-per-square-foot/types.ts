export interface GallonsPerSquareFootInput {
  areaFt2: string;
  heightFt: string;
  volumeGal: string;
  galPerFt2: string;
}

export interface GallonsPerSquareFootResult {
  areaFt2: number;
  heightFt: number | null;
  volumeGal: number;
  galPerFt2: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type GallonsPerSquareFootFieldErrors = Partial<
  Record<keyof GallonsPerSquareFootInput | 'form', string>
>;

export function createDefaultInput(): GallonsPerSquareFootInput {
  return {
    areaFt2: '',
    heightFt: '',
    volumeGal: '',
    galPerFt2: '',
  };
}

export function createEmptyInput(): GallonsPerSquareFootInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: GallonsPerSquareFootInput,
  b: GallonsPerSquareFootInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
