/**
 * Pleated Skirt Calculator — knife/box pleat fabric cutting estimator.
 * Distinguishes finished waist, visible pleat width, fold depth, and cutting dims.
 */

export type LengthUnit = 'mm' | 'cm' | 'in';

export type PleatType = 'knife' | 'box';

export type WaistbandConstruction = 'folded' | 'single-layer';

export const LENGTH_UNIT_LABELS: Record<LengthUnit, string> = {
  mm: 'mm',
  cm: 'cm',
  in: 'in',
};

export const LENGTH_UNITS: readonly LengthUnit[] = ['mm', 'cm', 'in'];

export const PLEAT_TYPE_LABELS: Record<PleatType, string> = {
  knife: 'Knife pleats',
  box: 'Box pleats',
};

export const WAISTBAND_LABELS: Record<WaistbandConstruction, string> = {
  folded: 'Folded waistband',
  'single-layer': 'Single-layer waistband',
};

/** Common bolt widths in cm (usable width estimate). */
export const FABRIC_WIDTH_PRESETS_CM = [90, 110, 115, 140, 150] as const;

export interface PleatedSkirtInput {
  waist: string;
  skirtLength: string;
  seamAllowance: string;
  hemAllowance: string;
  pleatType: PleatType;
  pleatWidth: string;
  /** Empty = default fold depth equal to visible pleat width (full-depth model). */
  foldDepth: string;
  waistbandThickness: string;
  waistbandConstruction: WaistbandConstruction;
  closureOverlap: string;
  availableFabricWidth: string;
  useCustomFabricWidth: boolean;
  unit: LengthUnit;
  showAdvanced: boolean;
  showPanels: boolean;
}

export interface PleatedSkirtResult {
  pleatType: PleatType;
  numberOfPleats: number;
  adjustedPleatWidthCm: number;
  foldDepthCm: number;
  fabricPerPleatCm: number;
  totalPleatTakeUpCm: number;
  flatPleatedWidthCm: number;
  skirtFabricLengthCm: number;
  skirtFabricWidthCm: number;
  sideSeamTotalCm: number;
  waistbandFabricLengthCm: number;
  waistbandFabricWidthCm: number;
  waistbandConstruction: WaistbandConstruction;
  numberOfPanels: number | null;
  widthPerPanelCm: number | null;
  estimatedFabricPurchaseLengthCm: number | null;
  totalFabricAreaCm2: number | null;
  formulaSteps: string[];
  explanation: string;
  warnings: string[];
}

export type PleatedSkirtFieldErrors = {
  waist?: string;
  skirtLength?: string;
  seamAllowance?: string;
  hemAllowance?: string;
  pleatWidth?: string;
  foldDepth?: string;
  waistbandThickness?: string;
  closureOverlap?: string;
  availableFabricWidth?: string;
  form?: string;
};

export function createEmptyInput(): PleatedSkirtInput {
  return {
    waist: '72',
    skirtLength: '60',
    seamAllowance: '1',
    hemAllowance: '4',
    pleatType: 'knife',
    pleatWidth: '6',
    foldDepth: '',
    waistbandThickness: '4',
    waistbandConstruction: 'folded',
    closureOverlap: '2',
    availableFabricWidth: '140',
    useCustomFabricWidth: false,
    unit: 'cm',
    showAdvanced: false,
    showPanels: false,
  };
}

export function createBlankInput(): PleatedSkirtInput {
  return {
    ...createEmptyInput(),
    waist: '',
    skirtLength: '',
    seamAllowance: '',
    hemAllowance: '',
    pleatWidth: '',
    foldDepth: '',
    waistbandThickness: '',
    closureOverlap: '',
    availableFabricWidth: '',
  };
}
