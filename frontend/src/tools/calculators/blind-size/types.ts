/**
 * Blind Size Calculator — inside/outside mount ordering dimensions.
 * Internal unit: inches. Product deductions are never assumed universally.
 */

export type BlindUnit = 'in' | 'cm' | 'mm';

export type BlindMountType = 'inside' | 'outside';

export type DeductionMode = 'manufacturer' | 'manual';

export type SizingMethod = 'custom' | 'ready-made';

export type BlindType =
  | 'roller'
  | 'venetian'
  | 'vertical'
  | 'roman'
  | 'cellular'
  | 'wooden'
  | 'faux-wood'
  | 'zebra'
  | 'pleated';

export const BLIND_UNIT_LABELS: Record<BlindUnit, string> = {
  in: 'in',
  cm: 'cm',
  mm: 'mm',
};

export const BLIND_UNITS: readonly BlindUnit[] = ['in', 'cm', 'mm'];

export const MOUNT_LABELS: Record<BlindMountType, string> = {
  inside: 'Inside Mount',
  outside: 'Outside Mount',
};

export const DEDUCTION_MODE_LABELS: Record<DeductionMode, string> = {
  manufacturer: 'Manufacturer makes the deduction',
  manual: 'I specify the final manufactured width',
};

export const SIZING_METHOD_LABELS: Record<SizingMethod, string> = {
  custom: 'Custom size',
  'ready-made': 'Standard ready-made sizes',
};

export const BLIND_TYPE_LABELS: Record<BlindType, string> = {
  roller: 'Roller Blinds',
  venetian: 'Venetian Blinds',
  vertical: 'Vertical Blinds',
  roman: 'Roman Blinds',
  cellular: 'Cellular / Honeycomb Blinds',
  wooden: 'Wooden Blinds',
  'faux-wood': 'Faux Wood Blinds',
  zebra: 'Zebra Blinds',
  pleated: 'Pleated Blinds',
};

/** Illustrative ready-made sizes (inches) — not a product catalog. */
export const ILLUSTRATIVE_READY_MADE: readonly {
  widthIn: number;
  heightIn: number;
  label: string;
}[] = [
  { widthIn: 23, heightIn: 64, label: '23 × 64 in' },
  { widthIn: 27, heightIn: 64, label: '27 × 64 in' },
  { widthIn: 30, heightIn: 64, label: '30 × 64 in' },
  { widthIn: 33, heightIn: 64, label: '33 × 64 in' },
  { widthIn: 35, heightIn: 64, label: '35 × 64 in' },
  { widthIn: 36, heightIn: 72, label: '36 × 72 in' },
  { widthIn: 39, heightIn: 72, label: '39 × 72 in' },
  { widthIn: 48, heightIn: 72, label: '48 × 72 in' },
];

export const DEFAULT_TOP_WIDTH = '35.25';
export const DEFAULT_MIDDLE_WIDTH = '35';
export const DEFAULT_BOTTOM_WIDTH = '34.875';
export const DEFAULT_LEFT_HEIGHT = '60';
export const DEFAULT_CENTER_HEIGHT = '60.25';
export const DEFAULT_RIGHT_HEIGHT = '59.875';
export const DEFAULT_OUTSIDE_WIDTH = '36';
export const DEFAULT_OUTSIDE_HEIGHT = '60';
export const DEFAULT_OVERLAP_LR = '1.5';
export const DEFAULT_OVERLAP_TOP = '3';
export const DEFAULT_OVERLAP_BOTTOM = '2';

export type RecessStatus =
  | 'meets'
  | 'insufficient'
  | 'unknown'
  | null;

export interface BlindSizeInput {
  mountType: BlindMountType;
  unit: BlindUnit;
  blindType: BlindType;
  sizingMethod: SizingMethod;
  // Inside (and shared three-point) measurements as display strings
  topWidth: string;
  middleWidth: string;
  bottomWidth: string;
  leftHeight: string;
  centerHeight: string;
  rightHeight: string;
  // Outside opening (can mirror averages when switching)
  openingWidth: string;
  openingHeight: string;
  overlapLeft: string;
  overlapRight: string;
  overlapTop: string;
  overlapBottom: string;
  deductionMode: DeductionMode;
  manualWidthDeduction: string;
  showAdvanced: boolean;
  recessDepth: string;
  requiredRecessDepth: string;
  diagonal1: string;
  diagonal2: string;
  manufacturerTolerance: string;
}

export interface BlindSizeResult {
  mountType: BlindMountType;
  unit: BlindUnit;
  blindType: BlindType;
  sizingMethod: SizingMethod;
  measuredWidthIn: number;
  measuredHeightIn: number;
  averageWidthIn: number;
  averageHeightIn: number;
  widthVariationIn: number;
  heightVariationIn: number;
  orderingWidthIn: number;
  orderingHeightIn: number;
  manufacturedWidthIn: number | null;
  deductionMode: DeductionMode;
  manualDeductionIn: number | null;
  diagonalDifferenceIn: number | null;
  recessStatus: RecessStatus;
  recessNote: string | null;
  readyMadeMatch: string | null;
  explanation: string;
  warnings: string[];
  formulaSteps: string[];
}

export type BlindSizeFieldErrors = {
  topWidth?: string;
  middleWidth?: string;
  bottomWidth?: string;
  leftHeight?: string;
  centerHeight?: string;
  rightHeight?: string;
  openingWidth?: string;
  openingHeight?: string;
  overlapLeft?: string;
  overlapRight?: string;
  overlapTop?: string;
  overlapBottom?: string;
  manualWidthDeduction?: string;
  recessDepth?: string;
  requiredRecessDepth?: string;
  diagonal1?: string;
  diagonal2?: string;
  manufacturerTolerance?: string;
  form?: string;
};

export function createEmptyInput(): BlindSizeInput {
  return {
    mountType: 'inside',
    unit: 'in',
    blindType: 'roller',
    sizingMethod: 'custom',
    topWidth: DEFAULT_TOP_WIDTH,
    middleWidth: DEFAULT_MIDDLE_WIDTH,
    bottomWidth: DEFAULT_BOTTOM_WIDTH,
    leftHeight: DEFAULT_LEFT_HEIGHT,
    centerHeight: DEFAULT_CENTER_HEIGHT,
    rightHeight: DEFAULT_RIGHT_HEIGHT,
    openingWidth: DEFAULT_OUTSIDE_WIDTH,
    openingHeight: DEFAULT_OUTSIDE_HEIGHT,
    overlapLeft: DEFAULT_OVERLAP_LR,
    overlapRight: DEFAULT_OVERLAP_LR,
    overlapTop: DEFAULT_OVERLAP_TOP,
    overlapBottom: DEFAULT_OVERLAP_BOTTOM,
    deductionMode: 'manufacturer',
    manualWidthDeduction: '0.125',
    showAdvanced: false,
    recessDepth: '',
    requiredRecessDepth: '',
    diagonal1: '',
    diagonal2: '',
    manufacturerTolerance: '',
  };
}

export function createBlankInput(): BlindSizeInput {
  return {
    ...createEmptyInput(),
    topWidth: '',
    middleWidth: '',
    bottomWidth: '',
    leftHeight: '',
    centerHeight: '',
    rightHeight: '',
    openingWidth: '',
    openingHeight: '',
    overlapLeft: '',
    overlapRight: '',
    overlapTop: '',
    overlapBottom: '',
    manualWidthDeduction: '',
    recessDepth: '',
    requiredRecessDepth: '',
    diagonal1: '',
    diagonal2: '',
    manufacturerTolerance: '',
  };
}
