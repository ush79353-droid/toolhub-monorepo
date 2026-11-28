/**
 * Quilt Binding Calculator — straight-grain & bias binding yardage.
 * Perimeter P=2(W+L); Lb=P+A. Straight strips join with loss J.
 * Bias: continuous (square from area×waste) or individual diagonal strips.
 */

export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft' | 'yd';

export type BindingType = 'straight' | 'bias';

export type BiasCuttingMethod = 'continuous' | 'individual';

export type PurchaseIncrement =
  | 'exact'
  | 'eighth-yard'
  | 'quarter-yard'
  | 'half-yard'
  | 'yard';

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

export const BINDING_TYPE_LABELS: Record<BindingType, string> = {
  straight: 'Straight-grain',
  bias: 'Bias tape',
};

export const BIAS_METHOD_LABELS: Record<BiasCuttingMethod, string> = {
  continuous: 'Continuous bias',
  individual: 'Individual diagonal strips',
};

export const INCREMENT_LABELS: Record<PurchaseIncrement, string> = {
  exact: 'Exact yardage',
  'eighth-yard': 'Nearest 1/8 yard',
  'quarter-yard': 'Nearest 1/4 yard',
  'half-yard': 'Nearest 1/2 yard',
  yard: 'Nearest 1 yard',
};

/** Fabric WOF presets in inches. */
export const FABRIC_WIDTH_PRESETS_IN = [36, 40, 42, 44, 45, 54, 60] as const;

/** Approx quilt sizes in inches (W×L). */
export const QUILT_PRESETS: readonly {
  id: string;
  label: string;
  widthIn: number;
  lengthIn: number;
}[] = [
  { id: 'baby', label: 'Baby (36×52 in)', widthIn: 36, lengthIn: 52 },
  { id: 'throw', label: 'Throw (60×70 in)', widthIn: 60, lengthIn: 70 },
  { id: 'twin', label: 'Twin (70×90 in)', widthIn: 70, lengthIn: 90 },
  { id: 'queen', label: 'Queen (90×100 in)', widthIn: 90, lengthIn: 100 },
  { id: 'king', label: 'King (110×110 in)', widthIn: 110, lengthIn: 110 },
];

/**
 * Continuous-bias waste factor on theoretical √(Lb·S) square.
 * Accounts for tube seams, start/end waste — documented Omega assumption, not a lab constant.
 */
export const CONTINUOUS_BIAS_WASTE_FACTOR = 1.15;

export interface QuiltBindingInput {
  quiltWidth: string;
  quiltLength: string;
  stripWidth: string;
  fabricWidth: string;
  bindingType: BindingType;
  additionalAllowance: string;
  joiningLoss: string;
  biasCuttingMethod: BiasCuttingMethod;
  unit: LengthUnit;
  purchaseIncrement: PurchaseIncrement;
  showAdvanced: boolean;
}

export interface QuiltBindingResult {
  bindingType: BindingType;
  perimeterIn: number;
  allowanceIn: number;
  requiredBindingLengthIn: number;
  stripWidthIn: number;
  fabricWidthIn: number;
  joiningLossIn: number;
  /** Straight or individual-bias strip count; null for continuous. */
  numberOfStrips: number | null;
  /** Assembled binding length after joins (straight/individual). */
  assembledLengthIn: number | null;
  /** Fabric length along bolt / cutting depth. */
  fabricLengthIn: number;
  fabricYardageYd: number;
  purchaseYardageYd: number;
  purchaseLengthIn: number;
  /** Bias theoretical strip area Lb×S. */
  biasTheoreticalAreaIn2: number | null;
  /** Bias theoretical √area square (minimum, not cut size). */
  biasTheoreticalSquareIn: number | null;
  /** Continuous bias recommended cutting square (with waste factor). */
  biasCuttingSquareIn: number | null;
  biasMethod: BiasCuttingMethod | null;
  formulaSteps: string[];
  explanation: string;
  warnings: string[];
}

export type QuiltBindingFieldErrors = {
  quiltWidth?: string;
  quiltLength?: string;
  stripWidth?: string;
  fabricWidth?: string;
  additionalAllowance?: string;
  joiningLoss?: string;
  form?: string;
};

export function createEmptyInput(): QuiltBindingInput {
  return {
    quiltWidth: '60',
    quiltLength: '80',
    stripWidth: '2.5',
    fabricWidth: '42',
    bindingType: 'straight',
    additionalAllowance: '12',
    joiningLoss: '2.5',
    biasCuttingMethod: 'continuous',
    unit: 'in',
    purchaseIncrement: 'exact',
    showAdvanced: false,
  };
}

export function createBlankInput(): QuiltBindingInput {
  return {
    ...createEmptyInput(),
    quiltWidth: '',
    quiltLength: '',
    stripWidth: '',
    fabricWidth: '',
    additionalAllowance: '',
    joiningLoss: '',
  };
}
