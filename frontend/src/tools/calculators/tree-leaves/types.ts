export interface TreeLeavesInput {
  speciesId: string;
  customLai: string;
  plateDiameterCm: string;
  plateLeaves: string;
  canopyDiameterM: string;
  numberOfTrees: string;
  squashedBallDiameterCm: string;
  squashedLeaves: string;
  bagVolumeL: string;
  massOfLeafG: string;
  showPile: boolean;
  smallPileDiameterCm: string;
  smallPileLeaves: string;
  pileDiameterM: string;
  pileHeightM: string;
}

export interface TreeLeavesResult {
  lai: number;
  leavesOnTree: number;
  bagsNeeded: number | null;
  averageLeafMassG: number | null;
  totalMassKg: number | null;
  bagWeightKg: number | null;
  pileLeaves: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type TreeLeavesFieldErrors = Partial<
  Record<keyof TreeLeavesInput | 'form', string>
>;

export const SPECIES = [
  { id: 'typical', name: 'Typical deciduous tree', lai: 4.7 },
  { id: 'red-maple', name: 'Red maple', lai: 5.97 },
  { id: 'sugar-maple', name: 'Sugar maple', lai: 6.64 },
  { id: 'grey-alder', name: 'Grey alder', lai: 3.18 },
  { id: 'paper-birch', name: 'Paper birch', lai: 4.65 },
  { id: 'american-beech', name: 'American beech', lai: 4.39 },
  { id: 'green-ash', name: 'Green ash', lai: 4.69 },
  { id: 'loblolly-pine', name: 'Loblolly pine', lai: 3.91 },
  { id: 'sweetgum', name: 'Sweetgum', lai: 5.5 },
  { id: 'quaking-aspen', name: 'Quaking aspen', lai: 2.73 },
  { id: 'white-oak', name: 'White oak', lai: 5.57 },
  { id: 'custom', name: 'Enter custom LAI value', lai: null },
] as const;

export function createDefaultInput(): TreeLeavesInput {
  return {
    speciesId: 'typical',
    customLai: '',
    plateDiameterCm: '',
    plateLeaves: '',
    canopyDiameterM: '',
    numberOfTrees: '1',
    squashedBallDiameterCm: '',
    squashedLeaves: '',
    bagVolumeL: '',
    massOfLeafG: '',
    showPile: false,
    smallPileDiameterCm: '',
    smallPileLeaves: '',
    pileDiameterM: '',
    pileHeightM: '',
  };
}

export function createEmptyInput(): TreeLeavesInput {
  return { ...createDefaultInput(), numberOfTrees: '' };
}
