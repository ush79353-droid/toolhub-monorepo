export type BirdSpeciesId =
  | 'parakeet'
  | 'cockatiel'
  | 'lovebird'
  | 'zebra_finch'
  | 'canary'
  | 'african_grey'
  | 'conure';

export interface BirdAgeInput {
  species: BirdSpeciesId;
  birdAgeYears: string;
  humanAgeYears: string;
  showLifespans: boolean;
  humanLifespanYears: string;
}

export interface BirdAgeResult {
  birdAgeYears: number;
  humanAgeYears: number;
  birdLifespanYears: number;
  humanLifespanYears: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type BirdAgeFieldErrors = Partial<
  Record<keyof BirdAgeInput | 'form', string>
>;

export function createDefaultInput(): BirdAgeInput {
  return {
    species: 'parakeet',
    birdAgeYears: '',
    humanAgeYears: '',
    showLifespans: false,
    humanLifespanYears: '72.6',
  };
}

export function createEmptyInput(): BirdAgeInput {
  return createDefaultInput();
}
