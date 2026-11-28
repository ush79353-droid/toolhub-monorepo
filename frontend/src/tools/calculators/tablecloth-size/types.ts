/**
 * Tablecloth Size Calculator — shape + drop → finished cloth & optional fabric cut.
 * Internal unit: millimeters.
 */

export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';

export type TableShape = 'rectangle' | 'square' | 'round' | 'oval';

export type DropStyle =
  | 'short'
  | 'standard'
  | 'formal'
  | 'floor-length'
  | 'custom';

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

export const SHAPE_LABELS: Record<TableShape, string> = {
  rectangle: 'Rectangular table',
  square: 'Square table',
  round: 'Round table',
  oval: 'Oval table',
};

export const SHAPES: readonly TableShape[] = [
  'rectangle',
  'square',
  'round',
  'oval',
];

export const DROP_STYLE_LABELS: Record<DropStyle, string> = {
  short: 'Short / casual',
  standard: 'Standard',
  formal: 'Formal',
  'floor-length': 'Floor-length',
  custom: 'Custom drop',
};

/** Preset drops in mm (Omega guidance examples, not universal standards). */
export const DROP_PRESETS_MM: Record<
  Exclude<DropStyle, 'floor-length' | 'custom'>,
  number
> = {
  short: 152.4, // 6 in
  standard: 203.2, // 8 in
  formal: 304.8, // 12 in
};

export interface TableclothInput {
  shape: TableShape;
  unit: LengthUnit;
  dropStyle: DropStyle;
  /** Used when dropStyle is custom. */
  customDrop: string;
  length: string;
  width: string;
  diameter: string;
  height: string;
  floorClearance: string;
  showFabric: boolean;
  hemAllowance: string;
  fabricWidth: string;
  shrinkagePercent: string;
}

export interface TableclothResult {
  shape: TableShape;
  dropMm: number;
  dropStyle: DropStyle;
  tableLengthMm: number | null;
  tableWidthMm: number | null;
  tableDiameterMm: number | null;
  tableHeightMm: number | null;
  floorClearanceMm: number | null;
  finishedLengthMm: number | null;
  finishedWidthMm: number | null;
  finishedDiameterMm: number | null;
  finishedAreaMm2: number;
  cutLengthMm: number | null;
  cutWidthMm: number | null;
  cutDiameterMm: number | null;
  fabricLengthRequiredMm: number | null;
  fabricFitsWidth: boolean | null;
  sizeLabel: string;
  explanation: string;
  warnings: string[];
  formulaSteps: string[];
}

export type TableclothFieldErrors = {
  length?: string;
  width?: string;
  diameter?: string;
  height?: string;
  customDrop?: string;
  floorClearance?: string;
  hemAllowance?: string;
  fabricWidth?: string;
  shrinkagePercent?: string;
  form?: string;
};

export function createEmptyInput(): TableclothInput {
  return {
    shape: 'rectangle',
    unit: 'cm',
    dropStyle: 'custom',
    customDrop: '20',
    length: '180',
    width: '90',
    diameter: '120',
    height: '75',
    floorClearance: '0',
    showFabric: false,
    hemAllowance: '2',
    fabricWidth: '150',
    shrinkagePercent: '0',
  };
}

export function createBlankInput(): TableclothInput {
  return {
    ...createEmptyInput(),
    customDrop: '',
    length: '',
    width: '',
    diameter: '',
    height: '',
    floorClearance: '',
    hemAllowance: '',
    fabricWidth: '',
    shrinkagePercent: '',
  };
}
