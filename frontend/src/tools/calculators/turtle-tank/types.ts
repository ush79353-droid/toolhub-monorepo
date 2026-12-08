export interface TurtleTankInput {
  speciesId: string;
  lengthCm: string;
}

export interface TurtleTankResult {
  speciesName: string;
  maxLengthCm: number;
  lengthIn: number;
  tankGallons: number;
  tankLiters: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type TurtleTankFieldErrors = Partial<
  Record<keyof TurtleTankInput | 'form', string>
>;

/** Omni Kind of Turtle adult sizes (inches). */
export const TURTLE_SPECIES = [
  { id: 'red-eared-slider', name: 'Red-Eared Slider', maxInches: 12 },
  { id: 'eastern-box', name: 'Eastern Box Turtle', maxInches: 7 },
  { id: 'western-painted', name: 'Western Painted Turtle', maxInches: 8 },
  { id: 'map', name: 'Map Turtle', maxInches: 10 },
  { id: 'wood', name: 'Wood Turtle', maxInches: 9 },
  { id: 'musk', name: 'Musk Turtle', maxInches: 5 },
] as const;

export const IN_TO_CM = 2.54;
export const GAL_TO_L = 3.785411784;
export const GALLONS_PER_INCH = 10;

export function createDefaultInput(): TurtleTankInput {
  return {
    speciesId: 'red-eared-slider',
    lengthCm: '',
  };
}

export function createEmptyInput(): TurtleTankInput {
  return createDefaultInput();
}
