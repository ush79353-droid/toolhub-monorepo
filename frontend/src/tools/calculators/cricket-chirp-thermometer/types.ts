export type CricketFormula =
  | 'basic'
  | 'field'
  | 'snowy_tree'
  | 'common_true_katydid';

export type ChirpInterval = '15' | '60';

export interface CricketChirpThermometerInput {
  formula: CricketFormula;
  chirps: string;
  intervalSec: ChirpInterval;
}

export interface CricketChirpThermometerResult {
  chirpsPerMin: number;
  tempF: number;
  tempC: number;
  rangeNote: string | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type CricketChirpThermometerFieldErrors = Partial<
  Record<keyof CricketChirpThermometerInput | 'form', string>
>;

export function createDefaultInput(): CricketChirpThermometerInput {
  return {
    formula: 'basic',
    chirps: '',
    intervalSec: '15',
  };
}

export function createEmptyInput(): CricketChirpThermometerInput {
  return createDefaultInput();
}
