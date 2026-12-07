import type { DogQolDomainId } from './domains';

export type DogQolScore = 0 | 1 | 2;

export type DogQualityOfLifeInput = Record<DogQolDomainId, DogQolScore | null>;

export type DogQolBand = 'low' | 'moderate' | 'good';

export interface DogQualityOfLifeResult {
  total: number;
  band: DogQolBand;
  bandLabel: string;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type DogQualityOfLifeFieldErrors = Partial<
  Record<DogQolDomainId | 'form', string>
>;

export function createDefaultInput(): DogQualityOfLifeInput {
  return {
    mobility: null,
    nutrition: null,
    hydration: null,
    elimination: null,
    interaction: null,
    favoriteThings: null,
  };
}

export function createEmptyInput(): DogQualityOfLifeInput {
  return createDefaultInput();
}
