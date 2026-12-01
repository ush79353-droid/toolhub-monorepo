/** Educational Swiss-cheese layers explainer — qualitative only. */

export type YesNo = 'yes' | 'no';
export type DistanceBand = 'under6ft' | 'over6ft';

export interface CoronavirusSwissCheeseInput {
  meMask: YesNo;
  meHands: YesNo;
  meEyes: YesNo;
  otherMask: YesNo;
  otherHands: YesNo;
  distance: DistanceBand;
}

export interface CoronavirusSwissCheeseResult {
  headline: string;
  tips: string[];
  activeLayers: string[];
  inactiveLayers: string[];
  disclaimer: string;
  sourceNote: string;
}

export type CoronavirusSwissCheeseFieldErrors = {
  form?: string;
};

export function createDefaultInput(): CoronavirusSwissCheeseInput {
  return {
    meMask: 'no',
    meHands: 'no',
    meEyes: 'no',
    otherMask: 'no',
    otherHands: 'no',
    distance: 'under6ft',
  };
}

export function createEmptyInput(): CoronavirusSwissCheeseInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: CoronavirusSwissCheeseInput,
  b: CoronavirusSwissCheeseInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
