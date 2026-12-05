export type PediatricEpworthItem =
  | 'reading'
  | 'watching'
  | 'classroom'
  | 'passenger'
  | 'lyingDown'
  | 'talking'
  | 'afterLunch'
  | 'eating';

export type PediatricEpworthAnswer = '' | '0' | '1' | '2' | '3';

export type PediatricEpworthInput = Record<
  PediatricEpworthItem,
  PediatricEpworthAnswer
>;

export type PediatricEpworthBandId =
  | 'lowerNormal'
  | 'higherNormal'
  | 'mildExcessive'
  | 'moderateExcessive'
  | 'severeExcessive';

export interface PediatricEpworthResult {
  total: number;
  bandId: PediatricEpworthBandId;
  bandLabel: string;
  disclaimer: string;
}

export type PediatricEpworthFieldErrors = { form?: string };

export function createDefaultInput(): PediatricEpworthInput {
  return {
    reading: '',
    watching: '',
    classroom: '',
    passenger: '',
    lyingDown: '',
    talking: '',
    afterLunch: '',
    eating: '',
  };
}

export function createEmptyInput(): PediatricEpworthInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: PediatricEpworthInput,
  b: PediatricEpworthInput,
): boolean {
  return (Object.keys(a) as PediatricEpworthItem[]).every(
    (k) => a[k] === b[k],
  );
}
