/**
 * Quilt Calculator — backing/batting fabric yardage estimator.
 * Overhang is per side. Backing uses panel seam loss T=2S; batting piecing is estimate-only.
 */

export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft' | 'yd';

export type QuiltFabricType = 'backing' | 'batting';

export type QuiltFabricOrientation = 'non-directional' | 'directional';

export type PurchaseIncrement =
  | 'exact'
  | 'eighth-yard'
  | 'quarter-yard'
  | 'half-yard'
  | 'meter';

export type CuttingLayout = 'standard' | 'rotated';

export const LENGTH_UNIT_LABELS: Record<LengthUnit, string> = {
  mm: 'mm',
  cm: 'cm',
  m: 'm',
  in: 'in',
  ft: 'ft',
  yd: 'yd',
};

export const LENGTH_UNITS: readonly LengthUnit[] = [
  'mm',
  'cm',
  'm',
  'in',
  'ft',
  'yd',
];

export const FABRIC_TYPE_LABELS: Record<QuiltFabricType, string> = {
  backing: 'Backing',
  batting: 'Batting',
};

export const ORIENTATION_LABELS: Record<QuiltFabricOrientation, string> = {
  'non-directional': 'Non-directional',
  directional: 'Directional',
};

export const INCREMENT_LABELS: Record<PurchaseIncrement, string> = {
  exact: 'Exact length',
  'eighth-yard': 'Nearest 1/8 yard',
  'quarter-yard': 'Nearest 1/4 yard',
  'half-yard': 'Nearest 1/2 yard',
  meter: 'Nearest 1 meter',
};

/** Bolt width presets in inches (common quilting cotton / wide-back). */
export const BOLT_WIDTH_PRESETS_IN = [
  36, 42, 44, 45, 54, 60, 90, 108,
] as const;

/** Approximate finished quilt top sizes in inches (W×L) — conventions vary. */
export const QUILT_PRESETS: readonly {
  id: string;
  label: string;
  widthIn: number;
  lengthIn: number;
}[] = [
  { id: 'baby', label: 'Baby (36×52 in)', widthIn: 36, lengthIn: 52 },
  { id: 'crib', label: 'Crib (45×60 in)', widthIn: 45, lengthIn: 60 },
  { id: 'lap', label: 'Lap (50×65 in)', widthIn: 50, lengthIn: 65 },
  { id: 'throw', label: 'Throw (60×70 in)', widthIn: 60, lengthIn: 70 },
  { id: 'twin', label: 'Twin (70×90 in)', widthIn: 70, lengthIn: 90 },
  { id: 'full', label: 'Full (85×95 in)', widthIn: 85, lengthIn: 95 },
  { id: 'queen', label: 'Queen (90×100 in)', widthIn: 90, lengthIn: 100 },
  { id: 'king', label: 'King (110×110 in)', widthIn: 110, lengthIn: 110 },
];

export interface QuiltInput {
  fabricType: QuiltFabricType;
  quiltWidth: string;
  quiltLength: string;
  boltWidth: string;
  fabricOrientation: QuiltFabricOrientation;
  additionalOverhang: string;
  panelSeamAllowance: string;
  unit: LengthUnit;
  purchaseIncrement: PurchaseIncrement;
  showAdvanced: boolean;
}

export interface LayoutResult {
  layout: CuttingLayout;
  /** Dimension along the bolt (cutting length per panel). */
  cuttingLengthCm: number;
  /** Dimension across the bolt that must be covered. */
  spanAcrossBoltCm: number;
  panelCount: number;
  assembledWidthCm: number;
  totalFabricLengthCm: number;
  feasible: boolean;
}

export interface QuiltResult {
  fabricType: QuiltFabricType;
  orientation: QuiltFabricOrientation;
  requiredWidthCm: number;
  requiredLengthCm: number;
  quiltWidthCm: number;
  quiltLengthCm: number;
  overhangCm: number;
  boltWidthCm: number;
  seamAllowanceCm: number;
  seamLossPerJoinCm: number;
  selectedLayout: CuttingLayout;
  panelCount: number;
  assembledWidthCm: number;
  cuttingLengthPerPanelCm: number;
  totalFabricLengthCm: number;
  fabricYardageYd: number;
  fabricMeters: number;
  purchaseLengthCm: number;
  purchaseYards: number;
  purchaseMeters: number;
  areaCm2: number;
  alternateLayout: LayoutResult | null;
  savingsCm: number | null;
  formulaSteps: string[];
  explanation: string;
  warnings: string[];
}

export type QuiltFieldErrors = {
  quiltWidth?: string;
  quiltLength?: string;
  boltWidth?: string;
  additionalOverhang?: string;
  panelSeamAllowance?: string;
  form?: string;
};

export function createEmptyInput(): QuiltInput {
  return {
    fabricType: 'backing',
    quiltWidth: '150',
    quiltLength: '200',
    boltWidth: '110',
    fabricOrientation: 'non-directional',
    additionalOverhang: '10',
    panelSeamAllowance: '1',
    unit: 'cm',
    purchaseIncrement: 'exact',
    showAdvanced: false,
  };
}

export function createBlankInput(): QuiltInput {
  return {
    ...createEmptyInput(),
    quiltWidth: '',
    quiltLength: '',
    boltWidth: '',
    additionalOverhang: '',
    panelSeamAllowance: '',
  };
}
