export type FenceType =
  | 'woven'
  | 'barbed'
  | 'ht'
  | 'htElectric'
  | 'polywire'
  | 'custom';

export type PostMaterial = 'wood' | 'steel';

/** Staple / wire spacing options in inches (Omni dropdown). */
export type SpacingInches = 4 | 6 | 8 | 10 | 12 | 14 | 16;

export interface LivestockFenceCostInput {
  fenceType: FenceType;
  lengthM: string;
  heightM: string;
  postSpacingM: string;
  material: PostMaterial;
  wovenRollLengthM: string;
  wovenUnitPrice: string;
  wood8UnitPrice: string;
  linePostUnitPrice: string;
  stapleSpacingIn: SpacingInches;
  stapleUnitPrice: string;
  installAdditionalBarbed: boolean;
  additionalBarbedRuns: string;
  barbedRollLengthM: string;
  barbedUnitPrice: string;
  barbedSpacingIn: SpacingInches;
  htSpacingIn: SpacingInches;
  htUnitPrice: string;
  springsUnitPrice: string;
  strainerUnitPrice: string;
  polywireSpacingIn: SpacingInches;
  polywireUnitPrice: string;
  fiberglassUnitPrice: string;
  energizerUnitPrice: string;
  rodsRequired: string;
  rodsUnitPrice: string;
  switchUnitPrice: string;
  includeLabor: boolean;
  laborHours: string;
  laborHourlyRate: string;
  useStays: boolean;
  staysSpacingCm: string;
  staysUnitPrice: string;
  useHingeJoint: boolean;
  hingeJointRollLengthM: string;
  hingeJointUnitPrice: string;
  addConcrete: boolean;
  concreteUnitPrice: string;
}

export interface LivestockFenceLineItem {
  label: string;
  quantity: number;
  unitPrice: number | null;
  total: number | null;
}

export interface LivestockFenceCostResult {
  wood8Posts: number;
  linePosts: number;
  fiberglassPosts: number;
  wovenRolls: number;
  barbedRolls: number;
  additionalBarbedRolls: number;
  htWireLengthM: number;
  polywireLengthM: number;
  staplesOrClips: number;
  springs: number;
  strainers: number;
  stays: number;
  hingeJointRolls: number;
  energizers: number;
  groundingRods: number;
  switches: number;
  lineItems: LivestockFenceLineItem[];
  totalCost: number;
  costPerMeter: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type LivestockFenceCostFieldErrors = Partial<
  Record<keyof LivestockFenceCostInput | 'form', string>
>;

export function createDefaultInput(): LivestockFenceCostInput {
  return {
    fenceType: 'woven',
    lengthM: '30',
    heightM: '1.2',
    postSpacingM: '2.5',
    material: 'wood',
    wovenRollLengthM: '10',
    wovenUnitPrice: '',
    wood8UnitPrice: '',
    linePostUnitPrice: '',
    stapleSpacingIn: 4,
    stapleUnitPrice: '',
    installAdditionalBarbed: false,
    additionalBarbedRuns: '1',
    barbedRollLengthM: '10',
    barbedUnitPrice: '',
    barbedSpacingIn: 8,
    htSpacingIn: 6,
    htUnitPrice: '',
    springsUnitPrice: '',
    strainerUnitPrice: '',
    polywireSpacingIn: 12,
    polywireUnitPrice: '',
    fiberglassUnitPrice: '',
    energizerUnitPrice: '',
    rodsRequired: '1',
    rodsUnitPrice: '',
    switchUnitPrice: '',
    includeLabor: false,
    laborHours: '',
    laborHourlyRate: '',
    useStays: false,
    staysSpacingCm: '45',
    staysUnitPrice: '',
    useHingeJoint: false,
    hingeJointRollLengthM: '10',
    hingeJointUnitPrice: '',
    addConcrete: false,
    concreteUnitPrice: '',
  };
}

export function createEmptyInput(): LivestockFenceCostInput {
  return {
    ...createDefaultInput(),
    lengthM: '',
    heightM: '',
    postSpacingM: '',
    wovenRollLengthM: '',
    wovenUnitPrice: '',
    wood8UnitPrice: '',
    linePostUnitPrice: '',
    stapleUnitPrice: '',
    additionalBarbedRuns: '',
    barbedRollLengthM: '',
    barbedUnitPrice: '',
    htUnitPrice: '',
    springsUnitPrice: '',
    strainerUnitPrice: '',
    polywireUnitPrice: '',
    fiberglassUnitPrice: '',
    energizerUnitPrice: '',
    rodsRequired: '',
    rodsUnitPrice: '',
    switchUnitPrice: '',
    laborHours: '',
    laborHourlyRate: '',
    staysSpacingCm: '',
    staysUnitPrice: '',
    hingeJointRollLengthM: '',
    hingeJointUnitPrice: '',
    concreteUnitPrice: '',
  };
}

export function inputsEqual(
  a: LivestockFenceCostInput,
  b: LivestockFenceCostInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
