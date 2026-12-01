/** Injury Severity Score from six AIS region maxima. */

export type AisGrade = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface IssInput {
  headNeck: AisGrade;
  face: AisGrade;
  chest: AisGrade;
  abdomen: AisGrade;
  extremities: AisGrade;
  external: AisGrade;
}

export interface IssResult {
  iss: number;
  topThree: number[];
  maxAis: number;
  disclaimer: string;
  sourceNote: string;
}

export type IssFieldErrors = Record<string, never>;

export function createDefaultInput(): IssInput {
  return {
    headNeck: 0,
    face: 0,
    chest: 0,
    abdomen: 0,
    extremities: 0,
    external: 0,
  };
}

export function createEmptyInput(): IssInput {
  return createDefaultInput();
}

export function inputsEqual(a: IssInput, b: IssInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
