export type BagTypeId = 'plastic' | 'paper' | 'reusable' | 'cotton';

export interface EcoFriendlyBagsInput {
  bagTypeId: BagTypeId;
  reuseTimes: string;
  thrownPerWeek: string;
}

export interface BagEquivalence {
  id: BagTypeId;
  name: string;
  usesForEquivalentFootprint: number;
}

export interface EcoFriendlyBagsResult {
  bagName: string;
  reuseTimes: number;
  equivalences: BagEquivalence[];
  bagsPerYear: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type EcoFriendlyBagsFieldErrors = Partial<
  Record<keyof EcoFriendlyBagsInput | 'form', string>
>;

/** Omni carbon break-even uses vs one HDPE plastic bag use. */
export const BREAK_EVEN_VS_PLASTIC: Record<BagTypeId, number> = {
  plastic: 1,
  paper: 3,
  reusable: 4,
  cotton: 131,
};

export const BAG_TYPES: { id: BagTypeId; name: string }[] = [
  { id: 'plastic', name: 'plastic bag' },
  { id: 'paper', name: 'paper bag' },
  { id: 'reusable', name: 'reusable plastic bag' },
  { id: 'cotton', name: 'cotton / material bag' },
];

export const WEEKS_PER_YEAR = 52.1785714286;

export function createDefaultInput(): EcoFriendlyBagsInput {
  return {
    bagTypeId: 'plastic',
    reuseTimes: '1',
    thrownPerWeek: '5',
  };
}

export function createEmptyInput(): EcoFriendlyBagsInput {
  return createDefaultInput();
}
