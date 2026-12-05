export type BergSelect = '' | '0' | '1' | '2' | '3' | '4';

export type BergItem =
  | 'sitToStand'
  | 'standUnsupported'
  | 'sitUnsupported'
  | 'standToSit'
  | 'transfers'
  | 'standEyesClosed'
  | 'standFeetTogether'
  | 'reachForward'
  | 'pickObject'
  | 'lookBehind'
  | 'turn360'
  | 'alternateFoot'
  | 'tandemStance'
  | 'standOneLeg';

export type BergInput = Record<BergItem, BergSelect>;

export type BergBand = 'low' | 'medium' | 'high' | 'incomplete';

export interface BergResult {
  total: number;
  band: BergBand;
  bandLabel: string;
  disclaimer: string;
}

export type BergFieldErrors = {
  form?: string;
};

export function createDefaultInput(): BergInput {
  return {
    sitToStand: '',
    standUnsupported: '',
    sitUnsupported: '',
    standToSit: '',
    transfers: '',
    standEyesClosed: '',
    standFeetTogether: '',
    reachForward: '',
    pickObject: '',
    lookBehind: '',
    turn360: '',
    alternateFoot: '',
    tandemStance: '',
    standOneLeg: '',
  };
}

export function createEmptyInput(): BergInput {
  return createDefaultInput();
}

export function inputsEqual(a: BergInput, b: BergInput): boolean {
  return (Object.keys(a) as BergItem[]).every((k) => a[k] === b[k]);
}
