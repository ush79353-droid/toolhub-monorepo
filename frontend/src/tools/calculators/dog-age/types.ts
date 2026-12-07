export type DogBreedMode = 'labrador' | 'other';
export type DogSize = 'small' | 'medium' | 'large';
export type DogAgeDirection = 'dog_to_human' | 'human_to_dog';

export interface DogAgeInput {
  breed: DogBreedMode;
  size: DogSize;
  direction: DogAgeDirection;
  value: string;
}

export interface DogAgeResult {
  dogYears: number;
  humanYears: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type DogAgeFieldErrors = Partial<
  Record<keyof DogAgeInput | 'form', string>
>;

export function createDefaultInput(): DogAgeInput {
  return {
    breed: 'labrador',
    size: 'medium',
    direction: 'dog_to_human',
    value: '',
  };
}

export function createEmptyInput(): DogAgeInput {
  return createDefaultInput();
}
