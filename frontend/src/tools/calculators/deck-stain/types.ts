/** Deck stain quantity from floor/railing/steps area (Omni worksheet). */

export type LengthUnit = 'm' | 'cm' | 'ft' | 'in';
export type AreaUnit = 'm2' | 'ft2';
export type RailingMode = 'none' | 'with' | 'custom';
export type StepsMode = 'none' | 'with';

export interface DeckStainInput {
  floorLength: string;
  floorWidth: string;
  floorUnit: LengthUnit;
  railingMode: RailingMode;
  railingLength: string;
  railingHeight: string;
  railingUnit: LengthUnit;
  customRailingArea: string;
  customRailingUnit: AreaUnit;
  stepsMode: StepsMode;
  stepCount: string;
  stepWidth: string;
  stepUnit: LengthUnit;
  coats: string;
  coverage: string;
  coverageUnit: 'ft2_gal' | 'm2_l';
  showElementAreas: boolean;
}

export interface DeckStainResult {
  floorAreaFt2: number;
  railingAreaFt2: number;
  stepsAreaFt2: number;
  totalAreaFt2: number;
  gallons: number;
  liters: number;
  coats: number;
  coverageFt2PerGal: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type DeckStainFieldErrors = {
  form?: string;
  floorLength?: string;
  floorWidth?: string;
  railingLength?: string;
  railingHeight?: string;
  customRailingArea?: string;
  stepCount?: string;
  stepWidth?: string;
  coats?: string;
  coverage?: string;
};

export function createDefaultInput(): DeckStainInput {
  return {
    floorLength: '',
    floorWidth: '',
    floorUnit: 'ft',
    railingMode: 'none',
    railingLength: '',
    railingHeight: '',
    railingUnit: 'ft',
    customRailingArea: '',
    customRailingUnit: 'ft2',
    stepsMode: 'none',
    stepCount: '',
    stepWidth: '',
    stepUnit: 'ft',
    coats: '1',
    coverage: '175',
    coverageUnit: 'ft2_gal',
    showElementAreas: false,
  };
}

export function createEmptyInput(): DeckStainInput {
  return {
    ...createDefaultInput(),
    coats: '',
    coverage: '',
  };
}

export function inputsEqual(a: DeckStainInput, b: DeckStainInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
