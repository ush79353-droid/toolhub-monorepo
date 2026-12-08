import type { LengthUnit, WeightUnit } from './units';

export type MeasureMethod = 'gsm' | 'basis' | 'customGsm';

export type PaperSizeId =
  | 'A0'
  | 'A1'
  | 'A2'
  | 'A3'
  | 'A4'
  | 'A5'
  | 'A6'
  | 'Letter'
  | 'Legal'
  | 'Tabloid'
  | 'Custom';

export type GsmCategoryId =
  | 'newsprint'
  | 'lightweight'
  | 'standard'
  | 'premium'
  | 'offset'
  | 'text'
  | 'heavy'
  | 'cover'
  | 'cardstock'
  | 'heavyCardstock'
  | 'photo'
  | 'custom';

export type BasisGradeId =
  | 'bond'
  | 'text'
  | 'cover'
  | 'index'
  | 'bristol'
  | 'newsprint';

/** Dimensions stored in mm for ISO; Letter/Legal/Tabloid in inches then converted. */
export interface PaperSizeDef {
  id: PaperSizeId;
  label: string;
  width: number;
  height: number;
  unit: LengthUnit;
}

export const PAPER_SIZES: readonly PaperSizeDef[] = [
  { id: 'A0', label: 'A0', width: 841, height: 1189, unit: 'mm' },
  { id: 'A1', label: 'A1', width: 594, height: 841, unit: 'mm' },
  { id: 'A2', label: 'A2', width: 420, height: 594, unit: 'mm' },
  { id: 'A3', label: 'A3', width: 297, height: 420, unit: 'mm' },
  { id: 'A4', label: 'A4', width: 210, height: 297, unit: 'mm' },
  { id: 'A5', label: 'A5', width: 148, height: 210, unit: 'mm' },
  { id: 'A6', label: 'A6', width: 105, height: 148, unit: 'mm' },
  { id: 'Letter', label: 'Letter', width: 8.5, height: 11, unit: 'in' },
  { id: 'Legal', label: 'Legal', width: 8.5, height: 14, unit: 'in' },
  { id: 'Tabloid', label: 'Tabloid', width: 11, height: 17, unit: 'in' },
  { id: 'Custom', label: 'Custom', width: 210, height: 297, unit: 'mm' },
];

export const GSM_CATEGORIES: readonly {
  id: GsmCategoryId;
  label: string;
  gsm: number | null;
  classification: string;
  uses: string;
}[] = [
  {
    id: 'newsprint',
    label: 'Newsprint',
    gsm: 45,
    classification: 'Lightweight',
    uses: 'Newspapers',
  },
  {
    id: 'lightweight',
    label: 'Lightweight Paper',
    gsm: 60,
    classification: 'Lightweight',
    uses: 'Flyers and inserts',
  },
  {
    id: 'standard',
    label: 'Standard Copy Paper',
    gsm: 80,
    classification: 'Standard',
    uses: 'Office printing',
  },
  {
    id: 'premium',
    label: 'Premium Copy Paper',
    gsm: 100,
    classification: 'Standard',
    uses: 'Documents and reports',
  },
  {
    id: 'offset',
    label: 'Offset Paper',
    gsm: 120,
    classification: 'Medium',
    uses: 'Books and printing',
  },
  {
    id: 'text',
    label: 'Text Paper',
    gsm: 150,
    classification: 'Medium',
    uses: 'Brochures',
  },
  {
    id: 'heavy',
    label: 'Heavy Paper',
    gsm: 200,
    classification: 'Heavy',
    uses: 'Covers and promotional materials',
  },
  {
    id: 'cover',
    label: 'Cover Paper',
    gsm: 250,
    classification: 'Heavy',
    uses: 'Business cards and covers',
  },
  {
    id: 'cardstock',
    label: 'Cardstock',
    gsm: 300,
    classification: 'Cardstock',
    uses: 'Cards and packaging',
  },
  {
    id: 'heavyCardstock',
    label: 'Heavy Cardstock',
    gsm: 350,
    classification: 'Cardstock',
    uses: 'Premium cards and crafts',
  },
  {
    id: 'photo',
    label: 'Photo Paper',
    gsm: 200,
    classification: 'Heavy',
    uses: 'Photo printing',
  },
  {
    id: 'custom',
    label: 'Custom paper',
    gsm: null,
    classification: 'Custom',
    uses: 'User-defined GSM',
  },
];

/**
 * Category-specific lb (basis) → GSM factors.
 * Source: common North American paper converters (basis ream of 500 sheets at
 * the grade’s parent size). Not a universal constant across grades.
 */
export const BASIS_GRADES: readonly {
  id: BasisGradeId;
  label: string;
  parentSize: string;
  /** Approximate GSM ≈ basisLb × factor */
  factorToGsm: number;
  defaultBasisLb: number;
  note: string;
}[] = [
  {
    id: 'bond',
    label: 'Bond',
    parentSize: '17″ × 22″',
    factorToGsm: 3.76,
    defaultBasisLb: 20,
    note: 'Bond/writing; GSM ≈ lb × 3.76',
  },
  {
    id: 'text',
    label: 'Text / Book',
    parentSize: '25″ × 38″',
    factorToGsm: 1.48,
    defaultBasisLb: 60,
    note: 'Text/book; GSM ≈ lb × 1.48',
  },
  {
    id: 'cover',
    label: 'Cover',
    parentSize: '20″ × 26″',
    factorToGsm: 2.7,
    defaultBasisLb: 80,
    note: 'Cover; GSM ≈ lb × 2.70',
  },
  {
    id: 'index',
    label: 'Index',
    parentSize: '25.5″ × 30.5″',
    factorToGsm: 1.81,
    defaultBasisLb: 90,
    note: 'Index; GSM ≈ lb × 1.81',
  },
  {
    id: 'bristol',
    label: 'Bristol',
    parentSize: '22.5″ × 28.5″',
    factorToGsm: 2.19,
    defaultBasisLb: 67,
    note: 'Bristol; GSM ≈ lb × 2.19',
  },
  {
    id: 'newsprint',
    label: 'Newsprint',
    parentSize: '24″ × 36″',
    factorToGsm: 1.63,
    defaultBasisLb: 30,
    note: 'Newsprint; GSM ≈ lb × 1.63',
  },
];

export const QUANTITY_PRESETS = [1, 10, 100, 500, 1000] as const;

export interface PaperWeightInput {
  method: MeasureMethod;
  gsmCategory: GsmCategoryId;
  customGsm: string;
  basisGrade: BasisGradeId;
  basisLb: string;
  paperSize: PaperSizeId;
  width: string;
  height: string;
  dimUnit: LengthUnit;
  quantity: string;
  outputUnit: WeightUnit;
}

export interface PaperWeightResult {
  gsm: number;
  gsmSource: string;
  paperSizeLabel: string;
  widthM: number;
  heightM: number;
  areaM2: number;
  quantity: number;
  sheetWeightG: number;
  totalWeightG: number;
  outputUnit: WeightUnit;
  sheetWeightFormatted: string;
  totalWeightFormatted: string;
  totalKgFormatted: string;
  formulaBreakdown: string;
  summaryText: string;
}

export type PaperWeightFieldErrors = {
  form?: string;
  gsm?: string;
  basisLb?: string;
  width?: string;
  height?: string;
  quantity?: string;
};

export const MODEL_NOTE =
  'Sheet weight (g) = GSM × area (m²). Total = sheet × quantity. Basis weight uses grade-specific lb→GSM factors (documented parent sizes)—not one universal multiplier.';

export const DISCLAIMER =
  'Educational paper takeoff. GSM presets and basis conversions are reference estimates; mill specs vary. Not a shipping ticket.';

export const GUIDANCE_NOTE =
  'Estimate the weight of paper sheets and stacks from paper type (GSM or basis weight), sheet size, and quantity. Paper weight can be expressed as GSM (g/m²), basis weight, or other industry systems.';

export function createDefaultInput(): PaperWeightInput {
  return {
    method: 'gsm',
    gsmCategory: 'standard',
    customGsm: '80',
    basisGrade: 'bond',
    basisLb: '20',
    paperSize: 'A4',
    width: '210',
    height: '297',
    dimUnit: 'mm',
    quantity: '1',
    outputUnit: 'g',
  };
}

export function createBlankInput(): PaperWeightInput {
  return {
    ...createDefaultInput(),
    customGsm: '',
    basisLb: '',
    width: '',
    height: '',
    quantity: '',
  };
}
