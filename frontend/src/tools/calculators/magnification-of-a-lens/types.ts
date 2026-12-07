/**
 * Magnification of a Lens Calculator — thin-lens, real-is-positive convention.
 */

export type LengthUnit = 'mm' | 'cm' | 'm';

/** Which optional field last drove height / alternate distance solves. */
export type DriveField = 'f-u' | 'v' | 'm' | 'ho' | 'hi';

export const LENGTH_UNITS: readonly {
  id: LengthUnit;
  label: string;
  toMm: number;
}[] = [
  { id: 'mm', label: 'mm', toMm: 1 },
  { id: 'cm', label: 'cm', toMm: 10 },
  { id: 'm', label: 'm', toMm: 1_000 },
];

export const MODEL_NOTE =
  'Real-is-positive thin lens: 1/f = 1/v + 1/u; m = −v/u = hi/ho. Converging f > 0; diverging f < 0; real object/image distances > 0; virtual image v < 0; inverted m < 0; upright m > 0.';

export const DISCLAIMER =
  'Educational thin-lens estimate. Compound photographic lenses, focus breathing, and principal-plane offsets can differ from this ideal model.';

export const GUIDANCE_NOTE =
  'Enter focal length and object distance to get image distance and magnification. Open further properties for heights or to drive the solve from v, m, or hi/ho.';

export const SIGN_CONVENTION_NOTE =
  'Sign convention (real-is-positive): positive f for converging lenses; positive u for a real object; positive v for a real image; negative v for a virtual image; negative m for an inverted image; positive m for an upright image. Do not mix with Cartesian optics conventions.';

export interface MagnificationLensInput {
  focalLength: string;
  focalUnit: LengthUnit;
  objectDistance: string;
  objectUnit: LengthUnit;
  imageDistance: string;
  imageUnit: LengthUnit;
  magnification: string;
  objectHeight: string;
  objectHeightUnit: LengthUnit;
  imageHeight: string;
  imageHeightUnit: LengthUnit;
  drive: DriveField;
}

export type ImageOrientation = 'upright' | 'inverted' | 'same-line';
export type ImageType = 'real' | 'virtual' | 'at-infinity';
export type SizeClass = 'enlarged' | 'reduced' | 'same-size';

export interface MagnificationLensResult {
  focalLengthMm: number;
  objectDistanceMm: number;
  imageDistanceMm: number;
  magnification: number;
  magnificationAbs: number;
  objectHeightMm: number | null;
  imageHeightMm: number | null;
  orientation: ImageOrientation;
  imageType: ImageType;
  sizeClass: SizeClass;
  method: string;
  displayUnit: LengthUnit;
  summaryText: string;
  explanation: string;
}

export interface MagnificationLensFieldErrors {
  form?: string;
  focalLength?: string;
  objectDistance?: string;
  imageDistance?: string;
  magnification?: string;
  objectHeight?: string;
  imageHeight?: string;
}

export function createDefaultInput(): MagnificationLensInput {
  return {
    focalLength: '50',
    focalUnit: 'mm',
    objectDistance: '150',
    objectUnit: 'mm',
    imageDistance: '75',
    imageUnit: 'mm',
    magnification: '-0.5',
    objectHeight: '10',
    objectHeightUnit: 'mm',
    imageHeight: '-5',
    imageHeightUnit: 'mm',
    drive: 'f-u',
  };
}

export function createEmptyInput(): MagnificationLensInput {
  return createDefaultInput();
}

export function createBlankInput(): MagnificationLensInput {
  return {
    focalLength: '',
    focalUnit: 'mm',
    objectDistance: '',
    objectUnit: 'mm',
    imageDistance: '',
    imageUnit: 'mm',
    magnification: '',
    objectHeight: '',
    objectHeightUnit: 'mm',
    imageHeight: '',
    imageHeightUnit: 'mm',
    drive: 'f-u',
  };
}
