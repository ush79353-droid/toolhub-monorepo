/**
 * TV Mounting Height Calculator — screen size / eye height / angles → mount plan.
 */

export type DiagonalUnit = 'in' | 'cm';
export type LengthUnit = 'cm' | 'in' | 'm';
export type DistanceMode = 'optimal' | 'custom';

/** Fixed 16:9 consumer TV aspect (Omni default). */
export const ASPECT_A = 16;
export const ASPECT_B = 9;

export const M_PER_INCH = 0.0254;
export const CM_PER_M = 100;
export const IN_PER_M = 1 / M_PER_INCH;

export const MODEL_NOTE =
  '16:9 screen: W,H from diagonal. Optimal D = W/(2 tan(θ/2)). TV center TVH = WH + D·tan(θ). Physical tilt β shrinks vertical span via Hv = H·cos(β). Bottom/top = TVH ± Hv/2.';

export const DISCLAIMER =
  'Planning estimate only. Comfort varies by seating, content, and room. Verify clearances, studs, and mount ratings before drilling.';

export const GUIDANCE_NOTE =
  'Enter screen size, seated eye height, viewing angle, and tilt. Choose optimal or custom watching distance to get TV center and edge heights.';

export interface TvMountingHeightInput {
  screenSize: string;
  screenUnit: DiagonalUnit;
  watchingHeight: string;
  watchingUnit: LengthUnit;
  viewingAngleDeg: string;
  tiltAngleDeg: string;
  distanceMode: DistanceMode;
  customDistance: string;
  customDistanceUnit: LengthUnit;
}

export interface TvMountingHeightResult {
  diagonalM: number;
  widthM: number;
  heightM: number;
  watchingHeightM: number;
  viewingAngleDeg: number;
  tiltAngleDeg: number;
  distanceMode: DistanceMode;
  distanceM: number;
  optimalDistanceM: number;
  tvCenterM: number;
  tvBottomM: number;
  tvTopM: number;
  projectedHeightM: number;
  summaryText: string;
  explanation: string;
}

export interface TvMountingHeightFieldErrors {
  form?: string;
  screenSize?: string;
  watchingHeight?: string;
  viewingAngleDeg?: string;
  tiltAngleDeg?: string;
  customDistance?: string;
}

export function createDefaultInput(): TvMountingHeightInput {
  return {
    screenSize: '55',
    screenUnit: 'in',
    watchingHeight: '100',
    watchingUnit: 'cm',
    viewingAngleDeg: '30',
    tiltAngleDeg: '0',
    distanceMode: 'optimal',
    customDistance: '227.8',
    customDistanceUnit: 'cm',
  };
}

export function createEmptyInput(): TvMountingHeightInput {
  return createDefaultInput();
}

export function createBlankInput(): TvMountingHeightInput {
  return {
    screenSize: '',
    screenUnit: 'in',
    watchingHeight: '',
    watchingUnit: 'cm',
    viewingAngleDeg: '',
    tiltAngleDeg: '',
    distanceMode: 'optimal',
    customDistance: '',
    customDistanceUnit: 'cm',
  };
}
