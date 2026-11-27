/** Alvarado (MANTRELS) appendicitis score — educational. */

export type TriState = 'yes' | 'no' | null;

export interface AlvaradoScoreInput {
  rlqTenderness: boolean;
  reboundTenderness: boolean;
  fever: TriState;
  migration: boolean;
  anorexia: boolean;
  nausea: boolean;
  leukocytosis: TriState;
  leftShift: boolean;
}

export interface AlvaradoScoreResult {
  total: number;
  signs: number;
  symptoms: number;
  labs: number;
  interpretation: string;
  disclaimer: string;
  sourceNote: string;
}

export type AlvaradoScoreFieldErrors = {
  form?: string;
  fever?: string;
  leukocytosis?: string;
};

export function createDefaultInput(): AlvaradoScoreInput {
  return {
    rlqTenderness: false,
    reboundTenderness: false,
    fever: null,
    migration: false,
    anorexia: false,
    nausea: false,
    leukocytosis: null,
    leftShift: false,
  };
}

export function createEmptyInput(): AlvaradoScoreInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: AlvaradoScoreInput,
  b: AlvaradoScoreInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
