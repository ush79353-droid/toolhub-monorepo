export const MODEL_NOTE =
  'V = d × A with compatible units. Internally: depth → m, area → m², V(m³)=d·A. 1 mm over 1 m² = 1 L theoretical rainfall volume (not collection efficiency).';

export const DISCLAIMER =
  'Educational estimate of theoretical rainfall volume over a uniform catchment. Actual harvested water is typically lower due to losses.';

export const GUIDANCE_NOTE =
  'Enter length × width (or advanced: area directly) and rainfall depth. Volume updates with automatic unit conversion.';

export type LengthUnit = 'm' | 'cm' | 'ft' | 'in' | 'km';
export type AreaUnit = 'm2' | 'ft2' | 'km2' | 'ac';
export type DepthUnit = 'mm' | 'cm' | 'in';
export type VolumeUnit = 'L' | 'm3' | 'ft3' | 'gal';
export type AreaSource = 'dimensions' | 'direct';

export const LENGTH_UNITS: readonly {
  value: LengthUnit;
  label: string;
  toM: number;
}[] = [
  { value: 'm', label: 'm', toM: 1 },
  { value: 'cm', label: 'cm', toM: 0.01 },
  { value: 'ft', label: 'ft', toM: 0.3048 },
  { value: 'in', label: 'in', toM: 0.0254 },
  { value: 'km', label: 'km', toM: 1000 },
];

export const AREA_UNITS: readonly {
  value: AreaUnit;
  label: string;
  toM2: number;
}[] = [
  { value: 'm2', label: 'm²', toM2: 1 },
  { value: 'ft2', label: 'ft²', toM2: 0.09290304 },
  { value: 'km2', label: 'km²', toM2: 1e6 },
  { value: 'ac', label: 'ac', toM2: 4046.8564224 },
];

export const DEPTH_UNITS: readonly {
  value: DepthUnit;
  label: string;
  toM: number;
}[] = [
  { value: 'mm', label: 'mm', toM: 0.001 },
  { value: 'cm', label: 'cm', toM: 0.01 },
  { value: 'in', label: 'in', toM: 0.0254 },
];

export const VOLUME_UNITS: readonly {
  value: VolumeUnit;
  label: string;
  /** Multiply m³ → unit */
  fromM3: number;
}[] = [
  { value: 'L', label: 'L', fromM3: 1000 },
  { value: 'm3', label: 'm³', fromM3: 1 },
  { value: 'ft3', label: 'ft³', fromM3: 35.314666721 },
  { value: 'gal', label: 'US gal', fromM3: 264.172052358 },
];

export interface RainfallInput {
  areaSource: AreaSource;
  length: string;
  lengthUnit: LengthUnit;
  width: string;
  widthUnit: LengthUnit;
  area: string;
  areaUnit: AreaUnit;
  depth: string;
  depthUnit: DepthUnit;
  volumeUnit: VolumeUnit;
}

export interface RainfallResult {
  lengthM: number | null;
  widthM: number | null;
  areaM2: number;
  depthM: number;
  volumeM3: number;
  areaFormatted: string;
  depthFormatted: string;
  volumeFormatted: string;
  areaSource: AreaSource;
  modelNote: string;
  disclaimer: string;
}

export type RainfallFieldErrors = {
  form?: string;
  length?: string;
  width?: string;
  area?: string;
  depth?: string;
};

/** Fixture: 10 m × 10 m = 100 m², 20 mm → 2000 L. */
export function createEmptyInput(): RainfallInput {
  return {
    areaSource: 'dimensions',
    length: '10',
    lengthUnit: 'm',
    width: '10',
    widthUnit: 'm',
    area: '100',
    areaUnit: 'm2',
    depth: '20',
    depthUnit: 'mm',
    volumeUnit: 'L',
  };
}

export function createBlankInput(): RainfallInput {
  return {
    areaSource: 'dimensions',
    length: '',
    lengthUnit: 'm',
    width: '',
    widthUnit: 'm',
    area: '',
    areaUnit: 'm2',
    depth: '',
    depthUnit: 'mm',
    volumeUnit: 'L',
  };
}
