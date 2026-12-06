export type ScorePoint = 1 | 2 | 3;

export interface ChildPughInput {
  bilirubin: ScorePoint | null;
  albumin: ScorePoint | null;
  inr: ScorePoint | null;
  ascites: ScorePoint | null;
  encephalopathy: ScorePoint | null;
}

export type ChildPughClass = 'A' | 'B' | 'C';

export interface ChildPughResult {
  total: number;
  childClass: ChildPughClass;
  disclaimer: string;
}

export type ChildPughFieldErrors = {
  form?: string;
};

export function createDefaultInput(): ChildPughInput {
  return {
    bilirubin: null,
    albumin: null,
    inr: null,
    ascites: null,
    encephalopathy: null,
  };
}

export function createEmptyInput(): ChildPughInput {
  return createDefaultInput();
}

export function inputsEqual(a: ChildPughInput, b: ChildPughInput): boolean {
  return (
    a.bilirubin === b.bilirubin &&
    a.albumin === b.albumin &&
    a.inr === b.inr &&
    a.ascites === b.ascites &&
    a.encephalopathy === b.encephalopathy
  );
}
