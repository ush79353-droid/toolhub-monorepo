/**
 * Sunglasses Size Calculator — face / frame measurements → size & fit guidance.
 * Internal unit: millimeters. Recommendations are approximate; brands vary.
 */

export type LengthUnit = 'mm' | 'cm' | 'in';

export type MeasurementMode = 'face' | 'frame';

export type FaceShape =
  | 'oval'
  | 'round'
  | 'square'
  | 'oblong'
  | 'heart'
  | 'diamond'
  | 'triangle';

export type FrameSize = 'XS' | 'S' | 'M' | 'L' | 'XL';

export const UNIT_LABELS: Record<LengthUnit, string> = {
  mm: 'mm',
  cm: 'cm',
  in: 'in',
};

export const LENGTH_UNITS: readonly LengthUnit[] = ['mm', 'cm', 'in'];

export const MODE_LABELS: Record<MeasurementMode, string> = {
  face: 'I know my face measurements',
  frame: 'I know my current sunglasses measurements',
};

export const FACE_SHAPE_LABELS: Record<FaceShape, string> = {
  oval: 'Oval',
  round: 'Round',
  square: 'Square',
  oblong: 'Rectangle / Oblong',
  heart: 'Heart',
  diamond: 'Diamond',
  triangle: 'Triangle',
};

export const FACE_SHAPES: readonly FaceShape[] = [
  'oval',
  'round',
  'square',
  'oblong',
  'heart',
  'diamond',
  'triangle',
];

export interface FrameSizeRow {
  size: FrameSize;
  label: string;
  frameWidthMinMm: number;
  frameWidthMaxMm: number;
  lensWidthMinMm: number;
  lensWidthMaxMm: number;
  bridgeMinMm: number;
  bridgeMaxMm: number;
  templeMinMm: number;
  templeMaxMm: number;
}

export interface SunglassesInput {
  mode: MeasurementMode;
  unit: LengthUnit;
  faceWidth: string;
  faceLength: string;
  templeToTemple: string;
  lensWidth: string;
  bridgeWidth: string;
  templeLength: string;
  lensHeight: string;
  actualFrameWidth: string;
  /** Optional combined endpiece/rim extra (mm equivalent via unit). */
  additionalFrameWidth: string;
  faceShape: FaceShape | '';
  showAdvanced: boolean;
}

export interface SunglassesResult {
  mode: MeasurementMode;
  faceWidthMm: number | null;
  faceLengthMm: number | null;
  templeToTempleMm: number | null;
  lensWidthMm: number | null;
  bridgeWidthMm: number | null;
  templeLengthMm: number | null;
  lensHeightMm: number | null;
  additionalFrameWidthMm: number;
  nominalLensBridgeMm: number | null;
  estimatedFrameWidthMm: number | null;
  actualFrameWidthMm: number | null;
  comparisonWidthMm: number | null;
  widthDifferenceMm: number | null;
  recommendedSize: FrameSize | null;
  recommendedRangeMm: { min: number; max: number } | null;
  lensWidthSuggestion: string | null;
  bridgeSuggestion: string | null;
  templeSuggestion: string | null;
  fitAssessment: string;
  faceShape: FaceShape | null;
  frameStyles: string[];
  chartSource: string;
  approximate: boolean;
  explanation: string;
  warnings: string[];
  formulaSteps: string[];
}

export type SunglassesFieldErrors = {
  faceWidth?: string;
  faceLength?: string;
  templeToTemple?: string;
  lensWidth?: string;
  bridgeWidth?: string;
  templeLength?: string;
  lensHeight?: string;
  actualFrameWidth?: string;
  additionalFrameWidth?: string;
  form?: string;
};

export function createEmptyInput(): SunglassesInput {
  return {
    mode: 'face',
    unit: 'mm',
    faceWidth: '135',
    faceLength: '',
    templeToTemple: '140',
    lensWidth: '52',
    bridgeWidth: '18',
    templeLength: '140',
    lensHeight: '',
    actualFrameWidth: '',
    additionalFrameWidth: '0',
    faceShape: 'oval',
    showAdvanced: false,
  };
}

export function createBlankInput(): SunglassesInput {
  return {
    ...createEmptyInput(),
    faceWidth: '',
    faceLength: '',
    templeToTemple: '',
    lensWidth: '',
    bridgeWidth: '',
    templeLength: '',
    lensHeight: '',
    actualFrameWidth: '',
    additionalFrameWidth: '',
    faceShape: '',
  };
}
