export const EARTH_RADIUS_KM = 6371.0088;

export const MODEL_NOTE =
  'Great-circle distance via Haversine on a sphere (R = 6371.0088 km). Not driving/route distance; not an ellipsoidal geodesic.';

export const DISCLAIMER =
  'Educational spherical-Earth approximation. For surveying or navigation use a geodesic model and certified data.';

export const GUIDANCE_NOTE =
  'Enter Point A and Point B in decimal degrees or DMS. Distance updates when all coordinates are valid.';

export type CoordinateFormat = 'degrees' | 'dms';
export type LatHemisphere = 'N' | 'S';
export type LonHemisphere = 'E' | 'W';
export type DistanceUnit = 'km' | 'm' | 'mi' | 'nmi';

export const DISTANCE_UNITS: readonly {
  value: DistanceUnit;
  label: string;
  /** Multiply km → unit */
  fromKm: number;
}[] = [
  { value: 'km', label: 'km', fromKm: 1 },
  { value: 'm', label: 'm', fromKm: 1000 },
  { value: 'mi', label: 'mi', fromKm: 0.621371 },
  { value: 'nmi', label: 'nmi', fromKm: 0.539957 },
];

export interface PointDms {
  latDeg: string;
  latMin: string;
  latSec: string;
  latHem: LatHemisphere;
  lonDeg: string;
  lonMin: string;
  lonSec: string;
  lonHem: LonHemisphere;
}

export interface LatLonDistanceInput {
  format: CoordinateFormat;
  /** Decimal degrees (signed) when format === 'degrees' */
  aLat: string;
  aLon: string;
  bLat: string;
  bLon: string;
  aDms: PointDms;
  bDms: PointDms;
  distanceUnit: DistanceUnit;
}

export interface LatLonDistanceResult {
  aLat: number;
  aLon: number;
  bLat: number;
  bLon: number;
  distanceKm: number;
  distanceInUnit: number;
  distanceUnit: DistanceUnit;
  distanceFormatted: string;
  aFormatted: string;
  bFormatted: string;
  modelNote: string;
  disclaimer: string;
}

export type LatLonDistanceFieldErrors = {
  form?: string;
  aLat?: string;
  aLon?: string;
  bLat?: string;
  bLon?: string;
  aLatDeg?: string;
  aLatMin?: string;
  aLatSec?: string;
  aLonDeg?: string;
  aLonMin?: string;
  aLonSec?: string;
  bLatDeg?: string;
  bLatMin?: string;
  bLatSec?: string;
  bLonDeg?: string;
  bLonMin?: string;
  bLonSec?: string;
};

export function emptyDms(latHem: LatHemisphere, lonHem: LonHemisphere): PointDms {
  return {
    latDeg: '',
    latMin: '',
    latSec: '',
    latHem,
    lonDeg: '',
    lonMin: '',
    lonSec: '',
    lonHem,
  };
}

/** Demo: equator eastward 0°→90° ≈ quarter meridian. */
export function createEmptyInput(): LatLonDistanceInput {
  return {
    format: 'degrees',
    aLat: '0',
    aLon: '0',
    bLat: '0',
    bLon: '90',
    aDms: {
      latDeg: '0',
      latMin: '0',
      latSec: '0',
      latHem: 'N',
      lonDeg: '0',
      lonMin: '0',
      lonSec: '0',
      lonHem: 'E',
    },
    bDms: {
      latDeg: '0',
      latMin: '0',
      latSec: '0',
      latHem: 'N',
      lonDeg: '90',
      lonMin: '0',
      lonSec: '0',
      lonHem: 'E',
    },
    distanceUnit: 'km',
  };
}

export function createBlankInput(): LatLonDistanceInput {
  return {
    format: 'degrees',
    aLat: '',
    aLon: '',
    bLat: '',
    bLon: '',
    aDms: emptyDms('N', 'E'),
    bDms: emptyDms('N', 'E'),
    distanceUnit: 'km',
  };
}
