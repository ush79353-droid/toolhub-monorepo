export type WeightUnit = 'kg' | 'lb';
export type Sex = 'female' | 'male';
export type PainLevel = 0 | 1 | 2 | 3;
export type WellBeingLevel = 0 | 1 | 2 | 3 | 4;
export type AbdominalMass = 0 | 2 | 5;

export interface CdaiComplications {
  arthritis: boolean;
  iritis: boolean;
  skin: boolean;
  anal: boolean;
  otherFistula: boolean;
  fever: boolean;
}

export interface CdaiInput {
  currentWeight: string;
  idealWeight: string;
  weightUnit: WeightUnit;
  sex: Sex | null;
  liquidStools: string;
  antidiarrheal: boolean;
  abdominalPain: PainLevel;
  wellBeing: WellBeingLevel;
  abdominalMass: AbdominalMass;
  hematocrit: string;
  complications: CdaiComplications;
}

export type CdaiBand = 'remission' | 'active' | 'severe';

export interface CdaiResult {
  score: number;
  formattedScore: string;
  band: CdaiBand;
  interpretation: string;
  disclaimer: string;
}

export type CdaiFieldErrors = {
  form?: string;
  currentWeight?: string;
  idealWeight?: string;
  sex?: string;
  liquidStools?: string;
  hematocrit?: string;
};

export function createDefaultInput(): CdaiInput {
  return {
    currentWeight: '',
    idealWeight: '',
    weightUnit: 'kg',
    sex: null,
    liquidStools: '',
    antidiarrheal: false,
    abdominalPain: 0,
    wellBeing: 0,
    abdominalMass: 0,
    hematocrit: '',
    complications: {
      arthritis: false,
      iritis: false,
      skin: false,
      anal: false,
      otherFistula: false,
      fever: false,
    },
  };
}

export function createEmptyInput(): CdaiInput {
  return createDefaultInput();
}

export function inputsEqual(a: CdaiInput, b: CdaiInput): boolean {
  return (
    a.currentWeight === b.currentWeight &&
    a.idealWeight === b.idealWeight &&
    a.weightUnit === b.weightUnit &&
    a.sex === b.sex &&
    a.liquidStools === b.liquidStools &&
    a.antidiarrheal === b.antidiarrheal &&
    a.abdominalPain === b.abdominalPain &&
    a.wellBeing === b.wellBeing &&
    a.abdominalMass === b.abdominalMass &&
    a.hematocrit === b.hematocrit &&
    a.complications.arthritis === b.complications.arthritis &&
    a.complications.iritis === b.complications.iritis &&
    a.complications.skin === b.complications.skin &&
    a.complications.anal === b.complications.anal &&
    a.complications.otherFistula === b.complications.otherFistula &&
    a.complications.fever === b.complications.fever
  );
}
