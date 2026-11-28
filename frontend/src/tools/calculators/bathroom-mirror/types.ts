/**
 * Bathroom Mirror Size Calculator — vanity/ceiling guidelines (not building code).
 * Internal unit: millimeters.
 */

export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';

export type MirrorType = 'circular' | 'rectangular' | 'double';

export type DoubleMirrorShape = 'circular' | 'rectangular';

export const LENGTH_UNIT_LABELS: Record<LengthUnit, string> = {
  mm: 'mm',
  cm: 'cm',
  m: 'm',
  in: 'in',
  ft: 'ft',
};

export const LENGTH_UNITS: readonly LengthUnit[] = [
  'mm',
  'cm',
  'm',
  'in',
  'ft',
];

export const MIRROR_TYPE_LABELS: Record<MirrorType, string> = {
  circular: 'Circular',
  rectangular: 'Rectangular',
  double: 'Double mirror',
};

export const DOUBLE_SHAPE_LABELS: Record<DoubleMirrorShape, string> = {
  circular: 'Circular pair',
  rectangular: 'Rectangular pair',
};

/** Defaults in inches (illustrative). */
export const DEFAULT_VANITY_HEIGHT_IN = 34;
export const DEFAULT_CEILING_HEIGHT_IN = 96;
export const DEFAULT_VANITY_WIDTH_IN = 36;
export const DEFAULT_SIDE_MARGIN_IN = 2;
export const DEFAULT_VANITY_GAP_IN = 6;
export const DEFAULT_CEILING_CLEARANCE_IN = 8;
export const DEFAULT_DOUBLE_GAP_IN = 4;
export const DEFAULT_ASPECT_RATIO = 1.2;

export interface BathroomMirrorInput {
  mirrorType: MirrorType;
  doubleMirrorShape: DoubleMirrorShape;
  unit: LengthUnit;
  vanityWidth: string;
  vanityHeight: string;
  ceilingHeight: string;
  showAdvanced: boolean;
  sideMargin: string;
  vanityGap: string;
  ceilingClearance: string;
  preferredAspectRatio: string;
  doubleMirrorGap: string;
  minMirrorWidth: string;
  maxMirrorWidth: string;
  useManual: boolean;
  manualWidth: string;
  manualHeight: string;
  manualDiameter: string;
  /** Optional sink centers as fraction of vanity width (0–1), comma-separated for double. */
  sinkCenters: string;
}

export interface BathroomMirrorResult {
  mirrorType: MirrorType;
  doubleMirrorShape: DoubleMirrorShape | null;
  mirrorCount: number;
  unit: LengthUnit;
  vanityWidthMm: number;
  vanityHeightMm: number;
  ceilingHeightMm: number;
  sideMarginMm: number;
  vanityGapMm: number;
  desiredCeilingClearanceMm: number;
  preferredAspectRatio: number;
  recommendedWidthMm: number | null;
  recommendedHeightMm: number | null;
  recommendedDiameterMm: number | null;
  availableHeightMm: number;
  bottomHeightMm: number;
  topHeightMm: number;
  centerHeightMm: number;
  actualCeilingClearanceMm: number;
  doubleMirrorGapMm: number | null;
  totalLayoutWidthMm: number;
  sizeLabel: string;
  explanation: string;
  warnings: string[];
  formulaSteps: string[];
  usedManual: boolean;
  sinkCenters: number[] | null;
}

export type BathroomMirrorFieldErrors = {
  vanityWidth?: string;
  vanityHeight?: string;
  ceilingHeight?: string;
  sideMargin?: string;
  vanityGap?: string;
  ceilingClearance?: string;
  preferredAspectRatio?: string;
  doubleMirrorGap?: string;
  minMirrorWidth?: string;
  maxMirrorWidth?: string;
  manualWidth?: string;
  manualHeight?: string;
  manualDiameter?: string;
  sinkCenters?: string;
  form?: string;
};

export function createEmptyInput(): BathroomMirrorInput {
  return {
    mirrorType: 'rectangular',
    doubleMirrorShape: 'rectangular',
    unit: 'in',
    vanityWidth: String(DEFAULT_VANITY_WIDTH_IN),
    vanityHeight: String(DEFAULT_VANITY_HEIGHT_IN),
    ceilingHeight: String(DEFAULT_CEILING_HEIGHT_IN),
    showAdvanced: false,
    sideMargin: String(DEFAULT_SIDE_MARGIN_IN),
    vanityGap: String(DEFAULT_VANITY_GAP_IN),
    ceilingClearance: String(DEFAULT_CEILING_CLEARANCE_IN),
    preferredAspectRatio: String(DEFAULT_ASPECT_RATIO),
    doubleMirrorGap: String(DEFAULT_DOUBLE_GAP_IN),
    minMirrorWidth: '',
    maxMirrorWidth: '',
    useManual: false,
    manualWidth: '',
    manualHeight: '',
    manualDiameter: '',
    sinkCenters: '',
  };
}

export function createBlankInput(): BathroomMirrorInput {
  return {
    ...createEmptyInput(),
    vanityWidth: '',
    vanityHeight: '',
    ceilingHeight: '',
    sideMargin: '',
    vanityGap: '',
    ceilingClearance: '',
    preferredAspectRatio: '',
    doubleMirrorGap: '',
  };
}
