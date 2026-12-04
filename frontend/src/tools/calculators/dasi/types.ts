export type YesNo = '' | 'yes' | 'no';

export type DasiItem =
  | 'selfCare'
  | 'walkIndoors'
  | 'walkBlocks'
  | 'climbStairs'
  | 'run'
  | 'lightHousework'
  | 'moderateHousework'
  | 'heavyHousework'
  | 'yardwork'
  | 'sexualRelations'
  | 'moderateRecreation'
  | 'strenuousSports';

export type DasiInput = Record<DasiItem, YesNo>;

export interface DasiResult {
  dasi: number;
  vo2Peak: number;
  mets: number;
  formattedDasi: string;
  formattedVo2: string;
  formattedMets: string;
  disclaimer: string;
}

export type DasiFieldErrors = {
  form?: string;
};

export function createDefaultInput(): DasiInput {
  return {
    selfCare: '',
    walkIndoors: '',
    walkBlocks: '',
    climbStairs: '',
    run: '',
    lightHousework: '',
    moderateHousework: '',
    heavyHousework: '',
    yardwork: '',
    sexualRelations: '',
    moderateRecreation: '',
    strenuousSports: '',
  };
}

export function createEmptyInput(): DasiInput {
  return createDefaultInput();
}

export function inputsEqual(a: DasiInput, b: DasiInput): boolean {
  return (Object.keys(a) as DasiItem[]).every((k) => a[k] === b[k]);
}
