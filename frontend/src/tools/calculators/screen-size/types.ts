/**
 * Screen Size Calculator — diagonal / W×H / curved geometry.
 */

export type LengthUnit = 'in' | 'cm' | 'mm';
export type AreaUnit = 'in2' | 'cm2' | 'mm2';
export type ScreenType = 'flat' | 'curved';
export type CalcMode = 'diagonal-ar' | 'width-height' | 'diagonal-side';
export type SideDrive = 'width' | 'height';

export type AspectPresetId =
  | '16-9'
  | '16-10'
  | '21-9'
  | '32-9'
  | '4-3'
  | '3-2'
  | '5-4'
  | '1-1'
  | 'custom';

export type CurvaturePresetId =
  | '1000R'
  | '1500R'
  | '1800R'
  | '2300R'
  | '3000R'
  | 'custom';

export const CM_PER_INCH = 2.54;
export const MM_PER_INCH = 25.4;

export const ASPECT_PRESETS: readonly {
  id: AspectPresetId;
  label: string;
  a: number;
  b: number;
  use: string;
}[] = [
  {
    id: '16-9',
    label: '16:9 — 4K / HD / Full HD TV, computer',
    a: 16,
    b: 9,
    use: 'HDTV, modern monitors',
  },
  {
    id: '16-10',
    label: '16:10 — laptop',
    a: 16,
    b: 10,
    use: 'Laptops and monitors',
  },
  {
    id: '21-9',
    label: '21:9 — ultrawide',
    a: 21,
    b: 9,
    use: 'Ultrawide monitors',
  },
  {
    id: '32-9',
    label: '32:9 — super ultrawide',
    a: 32,
    b: 9,
    use: 'Super ultrawide monitors',
  },
  {
    id: '4-3',
    label: '4:3 — standard display',
    a: 4,
    b: 3,
    use: 'Older televisions and displays',
  },
  {
    id: '3-2',
    label: '3:2 — laptop / tablet',
    a: 3,
    b: 2,
    use: 'Laptops and tablets',
  },
  {
    id: '5-4',
    label: '5:4 — monitor',
    a: 5,
    b: 4,
    use: 'Older computer monitors',
  },
  {
    id: '1-1',
    label: '1:1 — square',
    a: 1,
    b: 1,
    use: 'Square displays',
  },
  { id: 'custom', label: 'Custom aspect ratio', a: 16, b: 9, use: 'Custom' },
];

export const CURVATURE_PRESETS: readonly {
  id: CurvaturePresetId;
  label: string;
  /** Radius in millimeters when preset; null for custom. */
  radiusMm: number | null;
}[] = [
  { id: '1000R', label: '1000R', radiusMm: 1000 },
  { id: '1500R', label: '1500R', radiusMm: 1500 },
  { id: '1800R', label: '1800R', radiusMm: 1800 },
  { id: '2300R', label: '2300R', radiusMm: 2300 },
  { id: '3000R', label: '3000R', radiusMm: 3000 },
  { id: 'custom', label: 'Custom radius', radiusMm: null },
];

export const MODEL_NOTE =
  'Flat dims: W = D·a/√(a²+b²), H = D·b/√(a²+b²), D = √(W²+H²), A = W·H. Curved extras use chord C = 2R sin(θ/2), arc L = Rθ, sagitta S = R − √(R²−(C/2)²) with width as chord — curvature rating ≠ diagonal.';

export const DISCLAIMER =
  'Educational physical-size estimates. Manufacturer bezels, visible area, and curved-edge phone specs may differ. Curved geometry needs a known width (or chord) plus radius.';

export const GUIDANCE_NOTE =
  'Pick aspect ratio and mode, enter diagonal (or W/H), choose flat or curved, and review width, height, area, and optional curvature metrics.';

export interface ScreenSizeInput {
  aspectPreset: AspectPresetId;
  customAspectA: string;
  customAspectB: string;
  screenType: ScreenType;
  mode: CalcMode;
  sideDrive: SideDrive;
  diagonal: string;
  diagonalUnit: LengthUnit;
  width: string;
  height: string;
  sizeUnit: LengthUnit;
  areaUnit: AreaUnit;
  curvaturePreset: CurvaturePresetId;
  curvatureRadiusMm: string;
}

export interface ScreenSizeResult {
  aspectA: number;
  aspectB: number;
  aspectLabel: string;
  aspectUse: string;
  screenType: ScreenType;
  mode: CalcMode;
  diagonalIn: number;
  widthIn: number;
  heightIn: number;
  areaIn2: number;
  diagonalCm: number;
  widthCm: number;
  heightCm: number;
  areaCm2: number;
  diagonalMm: number;
  widthMm: number;
  heightMm: number;
  areaMm2: number;
  /** Curved metrics when applicable; null for flat or insufficient inputs. */
  curvatureRadiusMm: number | null;
  chordIn: number | null;
  arcIn: number | null;
  sagittaIn: number | null;
  centralAngleDeg: number | null;
  summaryText: string;
  explanation: string;
}

export interface ScreenSizeFieldErrors {
  form?: string;
  customAspectA?: string;
  customAspectB?: string;
  diagonal?: string;
  width?: string;
  height?: string;
  curvatureRadiusMm?: string;
}

export function createDefaultInput(): ScreenSizeInput {
  return {
    aspectPreset: '16-9',
    customAspectA: '16',
    customAspectB: '9',
    screenType: 'flat',
    mode: 'diagonal-ar',
    sideDrive: 'width',
    diagonal: '55',
    diagonalUnit: 'in',
    width: '47.94',
    height: '26.96',
    sizeUnit: 'in',
    areaUnit: 'in2',
    curvaturePreset: '1800R',
    curvatureRadiusMm: '1800',
  };
}

export function createEmptyInput(): ScreenSizeInput {
  return createDefaultInput();
}

export function createBlankInput(): ScreenSizeInput {
  return {
    ...createDefaultInput(),
    customAspectA: '',
    customAspectB: '',
    diagonal: '',
    width: '',
    height: '',
    curvatureRadiusMm: '',
    aspectPreset: 'custom',
    curvaturePreset: 'custom',
  };
}
