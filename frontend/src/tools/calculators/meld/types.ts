export interface MeldInput {
  bilirubinMgDl: string;
  creatinineMgDl: string;
  inr: string;
  sodiumMmolL: string;
}

export interface MeldResult {
  originalScore: number;
  originalMortalityPct: number;
  meldNaScore: number;
  meldNaMortalityPct: number;
  disclaimer: string;
}

export type MeldFieldErrors = {
  form?: string;
  bilirubinMgDl?: string;
  creatinineMgDl?: string;
  inr?: string;
  sodiumMmolL?: string;
};

export function createDefaultInput(): MeldInput {
  return {
    bilirubinMgDl: '',
    creatinineMgDl: '',
    inr: '',
    sodiumMmolL: '',
  };
}

export function createEmptyInput(): MeldInput {
  return createDefaultInput();
}

export function inputsEqual(a: MeldInput, b: MeldInput): boolean {
  return (
    a.bilirubinMgDl === b.bilirubinMgDl &&
    a.creatinineMgDl === b.creatinineMgDl &&
    a.inr === b.inr &&
    a.sodiumMmolL === b.sodiumMmolL
  );
}
