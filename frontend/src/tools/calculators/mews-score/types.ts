/** Surgical six-parameter MEWS with urine (Gardner-Thorpe / Stenhouse lineage). */

export type UrineOutput = 'normal' | 'reduced' | 'none';
export type Avpu = 'alert' | 'voice' | 'pain' | 'unresponsive';
export type TempUnit = 'C' | 'F';

export interface MewsScoreInput {
  sbpRaw: string;
  hrRaw: string;
  tempRaw: string;
  tempUnit: TempUnit;
  rrRaw: string;
  urine: UrineOutput;
  avpu: Avpu;
}

export interface MewsComponentScores {
  sbp: number;
  hr: number;
  temp: number;
  rr: number;
  urine: number;
  avpu: number;
}

export interface MewsScoreResult {
  total: number;
  components: MewsComponentScores;
  bandLabel: string;
  editionNote: string;
  disclaimer: string;
}

export type MewsScoreFieldErrors = {
  sbpRaw?: string;
  hrRaw?: string;
  tempRaw?: string;
  rrRaw?: string;
};

export function createDefaultInput(): MewsScoreInput {
  return {
    sbpRaw: '',
    hrRaw: '',
    tempRaw: '37',
    tempUnit: 'C',
    rrRaw: '',
    urine: 'normal',
    avpu: 'alert',
  };
}

export function createEmptyInput(): MewsScoreInput {
  return {
    sbpRaw: '',
    hrRaw: '',
    tempRaw: '',
    tempUnit: 'C',
    rrRaw: '',
    urine: 'normal',
    avpu: 'alert',
  };
}

export function inputsEqual(a: MewsScoreInput, b: MewsScoreInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
