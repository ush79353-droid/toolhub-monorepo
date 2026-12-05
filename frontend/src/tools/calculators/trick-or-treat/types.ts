/**
 * Trick-or-Treat Calculator — Halloween candy planning + container estimates.
 * Decoration/weather are labels only—no undocumented attendance multipliers.
 */

export const MODEL_NOTE =
  'Need mode: pieces = visitors × pieces/child, plus optional reserve %, packs = ceil(final/piecesPerPack), cost = packs × packPrice. Container mode: V×packing÷candy volume (floor). Estimates only—attendance varies by neighborhood.';

export const DISCLAIMER =
  'Planning estimates only—not a prediction of actual visitors or exact bowl counts. Follow local Halloween safety guidance.';

export const GUIDANCE_NOTE =
  'Choose how much candy you need or estimate what is already in a container. Decoration and weather are context notes—you set the visitor count yourself.';

export type CalcMode = 'need' | 'container';
export type Decoration = 'generally' | 'minimally';
export type WeatherStyle = 'pleasant' | 'unpredictable' | 'inhospitable';
export type CandyType =
  | 'wrapped'
  | 'chocolate'
  | 'gummies'
  | 'hard'
  | 'mixed'
  | 'other';
export type ContainerType =
  | 'bowl'
  | 'bucket'
  | 'jar'
  | 'box'
  | 'bag'
  | 'custom';
export type ContainerShape = 'rect' | 'cylinder' | 'direct';
export type CandySizePreset = 'small' | 'medium' | 'large' | 'custom';
export type LengthUnit = 'cm' | 'in';
export type VolumeUnit = 'cm3' | 'ml' | 'L' | 'in3';

export const LENGTH_UNITS: readonly {
  value: LengthUnit;
  label: string;
  toCm: number;
}[] = [
  { value: 'cm', label: 'cm', toCm: 1 },
  { value: 'in', label: 'in', toCm: 2.54 },
];

export const VOLUME_UNITS: readonly {
  value: VolumeUnit;
  label: string;
  toCm3: number;
}[] = [
  { value: 'cm3', label: 'cm³', toCm3: 1 },
  { value: 'ml', label: 'mL', toCm3: 1 },
  { value: 'L', label: 'L', toCm3: 1000 },
  { value: 'in3', label: 'in³', toCm3: 16.387064 },
];

export const CANDY_SIZE_PRESETS: readonly {
  id: CandySizePreset;
  label: string;
  /** Approximate L×W×H in cm for packing estimates. */
  dimsCm: [number, number, number] | null;
}[] = [
  { id: 'small', label: 'Small (~2×1×1 cm)', dimsCm: [2, 1, 1] },
  { id: 'medium', label: 'Medium (~3×2×1.5 cm)', dimsCm: [3, 2, 1.5] },
  { id: 'large', label: 'Large (~5×3×2 cm)', dimsCm: [5, 3, 2] },
  { id: 'custom', label: 'Custom dimensions', dimsCm: null },
];

export interface TrickOrTreatInput {
  mode: CalcMode;
  visitors: string;
  decoration: Decoration;
  weather: WeatherStyle;
  piecesPerChild: string;
  candyType: CandyType;
  reservePercent: string;
  budgetPerChild: string;
  packPrice: string;
  piecesPerPack: string;
  currency: string;
  containerType: ContainerType;
  containerShape: ContainerShape;
  length: string;
  width: string;
  height: string;
  diameter: string;
  directVolume: string;
  lengthUnit: LengthUnit;
  volumeUnit: VolumeUnit;
  candySize: CandySizePreset;
  candyL: string;
  candyW: string;
  candyH: string;
  packingPercent: string;
  measuredCount: string;
  servePiecesPerChild: string;
}

export interface NeedResult {
  visitors: number;
  decoration: Decoration;
  weather: WeatherStyle;
  piecesPerChild: number;
  candyType: CandyType;
  basePieces: number;
  reservePieces: number;
  finalPieces: number;
  reservePercent: number;
  piecesPerPack: number;
  requiredPacks: number;
  purchasedPieces: number;
  remainingPieces: number;
  budgetPerChild: number;
  packPrice: number;
  currency: string;
  estimatedBudgetByChild: number;
  totalPurchaseCost: number;
  costPerVisitor: number | null;
}

export interface ContainerResult {
  containerType: ContainerType;
  containerShape: ContainerShape;
  volumeCm3: number;
  candyVolumeCm3: number;
  packingPercent: number;
  estimatedCount: number;
  usedCount: number;
  measuredOverride: boolean;
  servePiecesPerChild: number;
  childrenServed: number;
  leftoverPieces: number;
}

export interface TrickOrTreatResult {
  mode: CalcMode;
  need: NeedResult | null;
  container: ContainerResult | null;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type TotFieldErrors = {
  form?: string;
  visitors?: string;
  piecesPerChild?: string;
  reservePercent?: string;
  budgetPerChild?: string;
  packPrice?: string;
  piecesPerPack?: string;
  length?: string;
  width?: string;
  height?: string;
  diameter?: string;
  directVolume?: string;
  candyL?: string;
  candyW?: string;
  candyH?: string;
  packingPercent?: string;
  measuredCount?: string;
  servePiecesPerChild?: string;
};

export function createEmptyInput(): TrickOrTreatInput {
  return {
    mode: 'need',
    visitors: '100',
    decoration: 'generally',
    weather: 'pleasant',
    piecesPerChild: '2',
    candyType: 'mixed',
    reservePercent: '10',
    budgetPerChild: '1.50',
    packPrice: '8',
    piecesPerPack: '40',
    currency: 'USD',
    containerType: 'bowl',
    containerShape: 'cylinder',
    length: '20',
    width: '20',
    height: '12',
    diameter: '24',
    directVolume: '',
    lengthUnit: 'cm',
    volumeUnit: 'cm3',
    candySize: 'medium',
    candyL: '3',
    candyW: '2',
    candyH: '1.5',
    packingPercent: '65',
    measuredCount: '',
    servePiecesPerChild: '2',
  };
}

export function createBlankInput(): TrickOrTreatInput {
  return {
    ...createEmptyInput(),
    visitors: '',
    piecesPerChild: '',
    reservePercent: '',
    budgetPerChild: '',
    packPrice: '',
    piecesPerPack: '',
    length: '',
    width: '',
    height: '',
    diameter: '',
    directVolume: '',
    candyL: '',
    candyW: '',
    candyH: '',
    packingPercent: '',
    measuredCount: '',
    servePiecesPerChild: '',
  };
}
