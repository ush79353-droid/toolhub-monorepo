export type AlbuminUnit = 'g/dL' | 'g/L';
export type TestosteroneUnit = 'ng/dL' | 'nmol/L' | 'ng/mL';
export type ShbgUnit = 'nmol/L' | 'µg/mL';

export interface FreeTestosteroneInput {
  albumin: string;
  albuminUnit: AlbuminUnit;
  totalTestosterone: string;
  testosteroneUnit: TestosteroneUnit;
  shbg: string;
  shbgUnit: ShbgUnit;
}

export interface FreeTestosteroneResult {
  freeNgDl: number;
  freePercent: number;
  bioavailableNgDl: number;
  bioavailablePercent: number;
  formattedFree: string;
  formattedBioavailable: string;
  formattedFreePercent: string;
  formattedBioavailablePercent: string;
  disclaimer: string;
}

export type FreeTestosteroneFieldErrors = {
  form?: string;
  albumin?: string;
  totalTestosterone?: string;
  shbg?: string;
};

export function createDefaultInput(): FreeTestosteroneInput {
  return {
    albumin: '4.3',
    albuminUnit: 'g/dL',
    totalTestosterone: '',
    testosteroneUnit: 'ng/dL',
    shbg: '',
    shbgUnit: 'nmol/L',
  };
}

export function createEmptyInput(): FreeTestosteroneInput {
  return {
    albumin: '',
    albuminUnit: 'g/dL',
    totalTestosterone: '',
    testosteroneUnit: 'ng/dL',
    shbg: '',
    shbgUnit: 'nmol/L',
  };
}

export function inputsEqual(
  a: FreeTestosteroneInput,
  b: FreeTestosteroneInput,
): boolean {
  return (
    a.albumin === b.albumin &&
    a.albuminUnit === b.albuminUnit &&
    a.totalTestosterone === b.totalTestosterone &&
    a.testosteroneUnit === b.testosteroneUnit &&
    a.shbg === b.shbg &&
    a.shbgUnit === b.shbgUnit
  );
}
