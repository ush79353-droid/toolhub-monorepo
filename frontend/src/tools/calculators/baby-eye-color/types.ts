/** Simplified 3-allele Mendelian eye-color model — educational. */

export type EyeColor = 'brown' | 'green' | 'blue';

/** Allele pairs: B=brown, G=green, b=blue. Order is display-only. */
export type GenotypeId =
  | 'brown-brown'
  | 'brown-green'
  | 'brown-blue'
  | 'green-green'
  | 'green-blue'
  | 'blue-blue';

export type GenotypeMix = Record<GenotypeId, number>;

export interface BabyEyeColorInput {
  fatherColor: EyeColor;
  motherColor: EyeColor;
  fatherGenes: GenotypeMix;
  motherGenes: GenotypeMix;
}

export interface BabyEyeColorResult {
  brownPercent: number;
  greenPercent: number;
  bluePercent: number;
  disclaimer: string;
  sourceNote: string;
}

export type BabyEyeColorFieldErrors = {
  form?: string;
  fatherGenes?: string;
  motherGenes?: string;
};

export const GENOTYPE_LABELS: Record<GenotypeId, string> = {
  'brown-brown': 'Brown-Brown',
  'brown-green': 'Brown-Green',
  'brown-blue': 'Brown-Blue',
  'green-green': 'Green-Green',
  'green-blue': 'Green-Blue',
  'blue-blue': 'Blue-Blue',
};

export const EMPTY_MIX: GenotypeMix = {
  'brown-brown': 0,
  'brown-green': 0,
  'brown-blue': 0,
  'green-green': 0,
  'green-blue': 0,
  'blue-blue': 0,
};

export function defaultMixForColor(color: EyeColor): GenotypeMix {
  const mix = { ...EMPTY_MIX };
  if (color === 'brown') {
    mix['brown-brown'] = 0;
    mix['brown-green'] = 50;
    mix['brown-blue'] = 50;
  } else if (color === 'green') {
    mix['green-green'] = 50;
    mix['green-blue'] = 50;
  } else {
    mix['blue-blue'] = 100;
  }
  return mix;
}

export function genotypesForColor(color: EyeColor): GenotypeId[] {
  if (color === 'brown') {
    return ['brown-brown', 'brown-green', 'brown-blue'];
  }
  if (color === 'green') {
    return ['green-green', 'green-blue'];
  }
  return ['blue-blue'];
}

export function createDefaultInput(): BabyEyeColorInput {
  return {
    fatherColor: 'brown',
    motherColor: 'brown',
    fatherGenes: defaultMixForColor('brown'),
    motherGenes: defaultMixForColor('brown'),
  };
}

export function createEmptyInput(): BabyEyeColorInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: BabyEyeColorInput,
  b: BabyEyeColorInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
