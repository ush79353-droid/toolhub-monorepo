/**
 * Clay Shrinkage Calculator — linear & volumetric shrinkage for pottery.
 * Lengths normalized to centimeters internally.
 */

export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';

export type CalcMode = 'originalToFinal' | 'finalToOriginal';

export type ClayPreset =
  | 'earthenware'
  | 'stoneware'
  | 'porcelain'
  | 'terracotta'
  | 'custom';

export const LENGTH_UNIT_LABELS: Record<LengthUnit, string> = {
  mm: 'mm',
  cm: 'cm',
  m: 'm',
  in: 'in',
  ft: 'ft',
};

export const CLAY_PRESET_LABELS: Record<ClayPreset, string> = {
  earthenware: 'Earthenware (illustrative)',
  stoneware: 'Stoneware (illustrative)',
  porcelain: 'Porcelain (illustrative)',
  terracotta: 'Terracotta (illustrative)',
  custom: 'Custom clay',
};

/** Indicative total linear shrinkage % — not manufacturer specs. */
export const CLAY_PRESET_SHRINKAGE: Record<ClayPreset, number | null> = {
  earthenware: 12,
  stoneware: 11,
  porcelain: 14,
  terracotta: 10,
  custom: null,
};

export const MODEL_NOTE =
  'Assumes uniform isotropic linear shrinkage on a rectangular volume. Real clay can shrink unevenly; prefer manufacturer or test-tile percentages.';

export interface ClayShrinkageInput {
  mode: CalcMode;
  length: string;
  height: string;
  width: string;
  unit: LengthUnit;
  clayPreset: ClayPreset;
  shrinkagePct: string;
  stagesOpen: boolean;
  dryingPct: string;
  firingPct: string;
  useCombinedStages: boolean;
  testOpen: boolean;
  testOriginal: string;
  testDried: string;
  testFired: string;
  testUnit: LengthUnit;
}

export interface DimensionTriplet {
  length: number;
  height: number;
  width: number;
}

export interface TestTileResult {
  dryingShrinkagePct: number;
  firingShrinkagePct: number;
  totalShrinkagePct: number;
  notes: string[];
}

export interface ClayShrinkageResult {
  mode: CalcMode;
  unit: LengthUnit;
  linearShrinkagePct: number;
  remainingFactor: number;
  original: DimensionTriplet;
  final: DimensionTriplet;
  reduction: DimensionTriplet;
  originalVolumeCm3: number;
  finalVolumeCm3: number;
  volumeReductionCm3: number;
  volumetricShrinkagePct: number;
  combinedFromStages: number | null;
  stagesApplied: boolean;
  testTile: TestTileResult | null;
  modelNote: string;
  clayPreset: ClayPreset;
}

export type ClayShrinkageFieldErrors = Partial<
  Record<
    | 'form'
    | 'length'
    | 'height'
    | 'width'
    | 'shrinkagePct'
    | 'dryingPct'
    | 'firingPct'
    | 'testOriginal'
    | 'testDried'
    | 'testFired',
    string
  >
>;

export function createEmptyInput(): ClayShrinkageInput {
  return {
    mode: 'originalToFinal',
    length: '20',
    height: '10',
    width: '15',
    unit: 'cm',
    clayPreset: 'custom',
    shrinkagePct: '12',
    stagesOpen: false,
    dryingPct: '6',
    firingPct: '7',
    useCombinedStages: false,
    testOpen: false,
    testOriginal: '100',
    testDried: '94',
    testFired: '87.42',
    testUnit: 'mm',
  };
}

export function createBlankInput(): ClayShrinkageInput {
  return {
    ...createEmptyInput(),
    length: '',
    height: '',
    width: '',
    shrinkagePct: '',
    dryingPct: '',
    firingPct: '',
    useCombinedStages: false,
    stagesOpen: false,
    testOpen: false,
    testOriginal: '',
    testDried: '',
    testFired: '',
  };
}

export const EXAMPLE_PRESETS = [
  {
    id: 'ex1',
    label: '20 cm @ 12%',
    patch: {
      mode: 'originalToFinal' as const,
      length: '20',
      height: '10',
      width: '15',
      unit: 'cm' as const,
      shrinkagePct: '12',
      clayPreset: 'custom' as const,
      useCombinedStages: false,
    },
  },
  {
    id: 'ex2',
    label: 'Reverse 15 cm @ 12%',
    patch: {
      mode: 'finalToOriginal' as const,
      length: '15',
      height: '9',
      width: '12',
      unit: 'cm' as const,
      shrinkagePct: '12',
      clayPreset: 'custom' as const,
      useCombinedStages: false,
    },
  },
  {
    id: 'ex3',
    label: '20×15×10 @ 10%',
    patch: {
      mode: 'originalToFinal' as const,
      length: '20',
      height: '10',
      width: '15',
      unit: 'cm' as const,
      shrinkagePct: '10',
      clayPreset: 'custom' as const,
      useCombinedStages: false,
    },
  },
] as const;
