export type EpworthItem =
  | 'reading'
  | 'watchingTv'
  | 'publicPlace'
  | 'passenger'
  | 'lyingDown'
  | 'talking'
  | 'afterLunch'
  | 'inTraffic';

/** '' = unanswered; '0'|'1'|'2'|'3' = Never|Slight|Moderate|High */
export type EpworthAnswer = '' | '0' | '1' | '2' | '3';

export type EpworthInput = Record<EpworthItem, EpworthAnswer>;

export type EpworthBandId =
  | 'lowerNormal'
  | 'higherNormal'
  | 'mildExcessive'
  | 'moderateExcessive'
  | 'severeExcessive';

export interface EpworthResult {
  total: number;
  bandId: EpworthBandId;
  bandLabel: string;
  disclaimer: string;
}

export type EpworthFieldErrors = {
  form?: string;
};

export function createDefaultInput(): EpworthInput {
  return {
    reading: '',
    watchingTv: '',
    publicPlace: '',
    passenger: '',
    lyingDown: '',
    talking: '',
    afterLunch: '',
    inTraffic: '',
  };
}

export function createEmptyInput(): EpworthInput {
  return createDefaultInput();
}

export function inputsEqual(a: EpworthInput, b: EpworthInput): boolean {
  return (Object.keys(a) as EpworthItem[]).every((k) => a[k] === b[k]);
}
