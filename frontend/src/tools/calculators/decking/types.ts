/** Decking board and fastener takeoff (Omni construction worksheet). */

export type LengthUnit = 'm' | 'cm' | 'mm' | 'ft' | 'in';
export type FastenerType = 'screws' | 'nails' | 'hidden';

export interface DeckingInput {
  deckLength: string;
  deckWidth: string;
  deckUnit: LengthUnit;
  squareProfiles: boolean;
  boardWidth: string;
  boardLength: string;
  boardUnit: LengthUnit;
  gap: string;
  gapUnit: LengthUnit;
  fastenerType: FastenerType;
  boardPrice: string;
  fastenerPackPrice: string;
  otherCosts: string;
}

export interface DeckingResult {
  deckAreaFt2: number;
  boardAreaFt2: number;
  boards: number;
  fasteners: number;
  fastenerType: FastenerType;
  boardsCost: number | null;
  fastenersCost: number | null;
  otherCosts: number;
  totalCost: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type DeckingFieldErrors = {
  form?: string;
  deckLength?: string;
  deckWidth?: string;
  boardWidth?: string;
  boardLength?: string;
  gap?: string;
  boardPrice?: string;
  fastenerPackPrice?: string;
  otherCosts?: string;
};

/** Prompt defaults: 140 mm board width; square-profiles off. */
export function createDefaultInput(): DeckingInput {
  return {
    deckLength: '',
    deckWidth: '',
    deckUnit: 'm',
    squareProfiles: false,
    boardWidth: '140',
    boardLength: '',
    boardUnit: 'mm',
    gap: '0',
    gapUnit: 'mm',
    fastenerType: 'screws',
    boardPrice: '',
    fastenerPackPrice: '',
    otherCosts: '',
  };
}

export function createEmptyInput(): DeckingInput {
  return {
    ...createDefaultInput(),
    boardWidth: '',
    gap: '',
  };
}

export function inputsEqual(a: DeckingInput, b: DeckingInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
