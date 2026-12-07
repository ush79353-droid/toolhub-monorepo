export type QolScore = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export type QolDomainId =
  | 'hurt'
  | 'hunger'
  | 'hydration'
  | 'hygiene'
  | 'happiness'
  | 'mobility'
  | 'moreGoodDays';

export type CatQualityOfLifeInput = Record<QolDomainId, QolScore>;

export type QolBand = 'unacceptable' | 'acceptable' | 'excellent';

export interface CatQualityOfLifeResult {
  total: number;
  band: QolBand;
  bandLabel: string;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type CatQualityOfLifeFieldErrors = Partial<Record<'form', string>>;

export function createDefaultInput(): CatQualityOfLifeInput {
  return {
    hurt: 10,
    hunger: 10,
    hydration: 10,
    hygiene: 10,
    happiness: 10,
    mobility: 10,
    moreGoodDays: 10,
  };
}

export function createEmptyInput(): CatQualityOfLifeInput {
  return createDefaultInput();
}
