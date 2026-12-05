/**
 * Picture Frame Calculator — picture / collage frame measurements.
 * Lengths convert via exact inch factors (same as Linear Inches).
 */

export type FrameType = 'picture' | 'collage';
export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';

export const LENGTH_UNIT_OPTIONS: readonly {
  value: LengthUnit;
  label: string;
}[] = [
  { value: 'mm', label: 'mm' },
  { value: 'cm', label: 'cm' },
  { value: 'm', label: 'm' },
  { value: 'in', label: 'in' },
  { value: 'ft', label: 'ft' },
];

export const INCH_PER_FOOT = 12;
export const CM_PER_INCH = 2.54;
export const MM_PER_INCH = 25.4;
export const INCH_PER_METER = 100 / 2.54;

export const MODEL_NOTE =
  'All lengths normalize to inches for math, then display in your selected unit. Picture → opening (+ clearance) → mat outer (+ margins) → outer frame (+ moulding + frame clearance). Collage builds a uniform grid first. Manufacturer rabbet/overlap practices vary.';

export const DISCLAIMER =
  'Educational sizing helper only—not carpentry, glazing, or manufacturer advice. Verify moulding profiles, rabbet depth, and glass sizes before cutting.';

export interface PictureFrameInput {
  frameType: FrameType;
  unit: LengthUnit;

  pictureWidth: string;
  pictureHeight: string;
  pictureDepth: string;

  /** Uniform mat margin when unequalMargins is false */
  matMargin: string;
  unequalMargins: boolean;
  matLeft: string;
  matRight: string;
  matTop: string;
  matBottom: string;

  mouldingWidth: string;

  /** Adds to picture for opening (fitting tolerance) */
  pictureClearance: string;
  /** Extra around mat before moulding */
  matClearance: string;
  /** Extra beyond moulding on outer size */
  frameClearance: string;

  /** Collage grid */
  collageColumns: string;
  collageRows: string;
  collagePicWidth: string;
  collagePicHeight: string;
  horizontalSpacing: string;
  verticalSpacing: string;

  open: {
    frameSize: boolean;
    mat: boolean;
    additional: boolean;
    adjustments: boolean;
    results: boolean;
  };
}

export interface PictureFrameResult {
  frameType: FrameType;
  unit: LengthUnit;

  pictureWidth: number;
  pictureHeight: number;
  pictureDepth: number;
  pictureArea: number;

  openingWidth: number;
  openingHeight: number;

  matOuterWidth: number;
  matOuterHeight: number;

  frameOpeningWidth: number;
  frameOpeningHeight: number;

  outerWidth: number;
  outerHeight: number;
  outerDepth: number;

  perimeter: number;
  frameArea: number;

  /** Collage grid size before mat (null in picture mode) */
  collageWidth: number | null;
  collageHeight: number | null;
  collageCount: number | null;

  modelNote: string;
  disclaimer: string;
}

export type PictureFrameFieldErrors = {
  form?: string;
  [key: string]: string | undefined;
};

export function createEmptyInput(): PictureFrameInput {
  return {
    frameType: 'picture',
    unit: 'in',
    pictureWidth: '8',
    pictureHeight: '10',
    pictureDepth: '0',
    matMargin: '2',
    unequalMargins: false,
    matLeft: '2',
    matRight: '2',
    matTop: '2',
    matBottom: '2',
    mouldingWidth: '0.75',
    pictureClearance: '0',
    matClearance: '0',
    frameClearance: '0',
    collageColumns: '2',
    collageRows: '2',
    collagePicWidth: '4',
    collagePicHeight: '6',
    horizontalSpacing: '0.5',
    verticalSpacing: '0.5',
    open: {
      frameSize: true,
      mat: true,
      additional: false,
      adjustments: false,
      results: true,
    },
  };
}

export function createBlankInput(): PictureFrameInput {
  const e = createEmptyInput();
  return {
    ...e,
    pictureWidth: '',
    pictureHeight: '',
    pictureDepth: '',
    matMargin: '',
    matLeft: '',
    matRight: '',
    matTop: '',
    matBottom: '',
    mouldingWidth: '',
    pictureClearance: '',
    matClearance: '',
    frameClearance: '',
    collageColumns: '',
    collageRows: '',
    collagePicWidth: '',
    collagePicHeight: '',
    horizontalSpacing: '',
    verticalSpacing: '',
  };
}
