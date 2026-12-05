/**
 * GSD Calculator — Ground Sample Distance types and defaults.
 */

export type AltitudeUnit = 'm' | 'km' | 'ft';
export type FocalUnit = 'mm' | 'cm' | 'm';
export type SensorUnit = 'cm' | 'mm' | 'm' | 'in';

export const ALTITUDE_UNITS: readonly AltitudeUnit[] = ['m', 'km', 'ft'];
export const FOCAL_UNITS: readonly FocalUnit[] = ['mm', 'cm', 'm'];
export const SENSOR_UNITS: readonly SensorUnit[] = ['cm', 'mm', 'm', 'in'];

export interface GsdInput {
  altitude: string;
  altitudeUnit: AltitudeUnit;
  focalLength: string;
  focalUnit: FocalUnit;
  imageWidth: string;
  sensorWidth: string;
  sensorUnit: SensorUnit;
}

export interface GsdResult {
  gsdMPerPx: number;
  gsdCmPerPx: number;
  gsdMmPerPx: number;
  coverageWidthM: number;
  displayGsdCm: string;
  displayGsdM: string;
  displayGsdMm: string;
  displayCoverage: string;
  breakdownText: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type GsdFieldErrors = {
  altitude?: string;
  focalLength?: string;
  imageWidth?: string;
  sensorWidth?: string;
  form?: string;
};

export const GUIDANCE_NOTE =
  'Enter flight altitude, focal length, image width (px), and sensor width. GSD = (A × S) / (f × I) with all lengths converted to meters.';

export const MODEL_NOTE =
  'Assumes nadir camera geometry over locally planar ground. Terrain slope, tilt, and distortion can change actual sampling.';

export const DISCLAIMER =
  'Nominal GSD is a planning estimate of ground distance per pixel—not a guarantee of survey positional accuracy or mapping RMSE.';

/** Worked example: 100 m · 10 mm · 5000 px · 13 mm (= 1.3 cm) → 2.6 cm/px */
export function createEmptyInput(): GsdInput {
  return {
    altitude: '100',
    altitudeUnit: 'm',
    focalLength: '10',
    focalUnit: 'mm',
    imageWidth: '5000',
    sensorWidth: '1.3',
    sensorUnit: 'cm',
  };
}

export function createBlankInput(): GsdInput {
  return {
    altitude: '',
    altitudeUnit: 'm',
    focalLength: '',
    focalUnit: 'mm',
    imageWidth: '',
    sensorWidth: '',
    sensorUnit: 'cm',
  };
}
