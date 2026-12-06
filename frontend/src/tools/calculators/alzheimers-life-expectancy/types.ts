export type AlzheimersStage =
  | '1'
  | '2'
  | '3'
  | '4'
  | '5'
  | '6'
  | '7';

export interface AlzheimersInput {
  stage: AlzheimersStage;
}

export interface AlzheimersResult {
  stage: AlzheimersStage;
  stageLabel: string;
  duration: string;
  lifeExpectancy: string;
  disclaimer: string;
}

export type AlzheimersFieldErrors = {
  form?: string;
};

export function createDefaultInput(): AlzheimersInput {
  return { stage: '1' };
}

export function createEmptyInput(): AlzheimersInput {
  return createDefaultInput();
}

export function inputsEqual(a: AlzheimersInput, b: AlzheimersInput): boolean {
  return a.stage === b.stage;
}
