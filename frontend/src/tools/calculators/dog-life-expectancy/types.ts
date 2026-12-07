import { DEFAULT_BREED_ID } from './breeds';

export interface DogLifeExpectancyInput {
  breedId: string;
}

export interface DogLifeExpectancyResult {
  breedId: string;
  breedName: string;
  low: number;
  high: number;
  rangeLabel: string;
  lifeExpectancyDisplay: string;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type DogLifeExpectancyFieldErrors = Partial<
  Record<keyof DogLifeExpectancyInput | 'form', string>
>;

export function createDefaultInput(): DogLifeExpectancyInput {
  return { breedId: DEFAULT_BREED_ID };
}

export function createEmptyInput(): DogLifeExpectancyInput {
  return createDefaultInput();
}
