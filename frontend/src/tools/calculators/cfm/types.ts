/** CFM / room ventilation worksheet. */

export interface CfmInput {
  lengthM: string;
  widthM: string;
  floorAreaM2: string;
  ceilingHeightM: string;
  volumeM3: string;
  ach: string;
}

export interface CfmResult {
  floorAreaM2: number;
  volumeM3: number;
  cfm: number;
  airflowM3s: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type CfmFieldErrors = Partial<
  Record<keyof CfmInput | 'form', string>
>;

export function createDefaultInput(): CfmInput {
  return {
    lengthM: '',
    widthM: '',
    floorAreaM2: '',
    ceilingHeightM: '',
    volumeM3: '',
    ach: '4',
  };
}

export function createEmptyInput(): CfmInput {
  return {
    lengthM: '',
    widthM: '',
    floorAreaM2: '',
    ceilingHeightM: '',
    volumeM3: '',
    ach: '',
  };
}

export function inputsEqual(a: CfmInput, b: CfmInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
