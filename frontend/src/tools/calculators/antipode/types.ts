export const MODEL_NOTE =
  'Antipode latitude = −latitude. Antipode longitude shifts by 180° (λ≥0 → λ−180; λ<0 → λ+180), staying in [−180°, 180°].';

export const DISCLAIMER =
  'Educational geographic coordinate math on a sphere. Not a navigation or mapping product.';

export const GUIDANCE_NOTE =
  'Enter latitude (−90…90) and longitude (−180…180) in decimal degrees. Results update as you type.';

export interface AntipodeInput {
  latitude: string;
  longitude: string;
}

export interface AntipodeResult {
  latitude: number;
  longitude: number;
  antipodeLatitude: number;
  antipodeLongitude: number;
  latitudeFormatted: string;
  longitudeFormatted: string;
  antipodeLatitudeFormatted: string;
  antipodeLongitudeFormatted: string;
  originalDirectional: string;
  antipodeDirectional: string;
  modelNote: string;
  disclaimer: string;
}

export type AntipodeFieldErrors = {
  form?: string;
  latitude?: string;
  longitude?: string;
};

/** Demo: 40° N, 30° E → 40° S, 150° W (−40, −150). */
export function createEmptyInput(): AntipodeInput {
  return {
    latitude: '40',
    longitude: '30',
  };
}

export function createBlankInput(): AntipodeInput {
  return {
    latitude: '',
    longitude: '',
  };
}
