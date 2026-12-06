/** Enzyme activity units shown in the reference (U/L ≡ IU/L numerically). */
export type EnzymeUnit = 'U/L' | 'IU/L';

export interface AstAltInput {
  ast: string;
  alt: string;
  unit: EnzymeUnit;
}

export interface AstAltResult {
  ratio: number;
  formattedRatio: string;
  disclaimer: string;
}

export type AstAltFieldErrors = {
  form?: string;
  ast?: string;
  alt?: string;
};

export function createDefaultInput(): AstAltInput {
  return { ast: '', alt: '', unit: 'U/L' };
}

export function createEmptyInput(): AstAltInput {
  return createDefaultInput();
}

export function inputsEqual(a: AstAltInput, b: AstAltInput): boolean {
  return a.ast === b.ast && a.alt === b.alt && a.unit === b.unit;
}
