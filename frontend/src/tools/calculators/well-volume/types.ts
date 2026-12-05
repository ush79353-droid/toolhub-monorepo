/**
 * Well Volume Calculator — cylindrical water-column volume.
 * Geometric borehole volume ≠ aquifer yield.
 */

export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';
export type VolumeUnit = 'm3' | 'liters' | 'us-gallons' | 'ft3';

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

export const VOLUME_UNIT_OPTIONS: readonly {
  value: VolumeUnit;
  label: string;
}[] = [
  { value: 'm3', label: 'm³' },
  { value: 'liters', label: 'L' },
  { value: 'us-gallons', label: 'US gal' },
  { value: 'ft3', label: 'ft³' },
];

export const M_PER_INCH = 0.0254;
export const M_PER_FOOT = 0.3048;
export const LITERS_PER_M3 = 1000;
export const US_GALLONS_PER_M3 = 264.172052;
export const FT3_PER_M3 = 35.314667;

export const MODEL_NOTE =
  'Assumes a vertical circular cylinder with uniform internal diameter. Water volume uses water-column height = total depth − static water depth. Geometric total volume uses full borehole depth. Neither equals sustainable well yield or aquifer supply.';

export const DISCLAIMER =
  'Educational geometry helper only—not hydrogeology, well construction, disinfection dosing, or water-quality advice. Follow local public-health and product guidance for treatment.';

export interface WellVolumeInput {
  dimensionsOpen: boolean;
  volumeOpen: boolean;

  diameter: string;
  diameterUnit: LengthUnit;
  totalDepth: string;
  totalDepthUnit: LengthUnit;
  staticWaterDepth: string;
  staticWaterDepthUnit: LengthUnit;
  resultUnit: VolumeUnit;
}

export interface WellVolumeResult {
  diameterMeters: number;
  totalDepthMeters: number;
  staticWaterDepthMeters: number;
  waterColumnHeightMeters: number;
  crossSectionAreaM2: number;
  totalGeometricVolumeM3: number;
  wellWaterVolumeM3: number;
  threeWellVolumesM3: number;
  resultUnit: VolumeUnit;
  wellWaterVolumeDisplay: number;
  threeWellVolumesDisplay: number;
  totalGeometricVolumeDisplay: number;
  liters: number;
  usGallons: number;
  modelNote: string;
  disclaimer: string;
}

export type WellVolumeFieldErrors = {
  form?: string;
  diameter?: string;
  totalDepth?: string;
  staticWaterDepth?: string;
};

export function createEmptyInput(): WellVolumeInput {
  return {
    dimensionsOpen: true,
    volumeOpen: true,
    diameter: '0.2',
    diameterUnit: 'm',
    totalDepth: '30',
    totalDepthUnit: 'm',
    staticWaterDepth: '10',
    staticWaterDepthUnit: 'm',
    resultUnit: 'm3',
  };
}

export function createBlankInput(): WellVolumeInput {
  return {
    ...createEmptyInput(),
    diameter: '',
    totalDepth: '',
    staticWaterDepth: '',
  };
}
