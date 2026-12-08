import type { AreaUnit, DepthUnit, LengthUnit, VolumeUnit } from './units';

export type AreaMode = 'total' | 'dimensions';

export interface MulchInput {
  mode: AreaMode;
  totalArea: string;
  totalAreaUnit: AreaUnit;
  length: string;
  lengthUnit: LengthUnit;
  width: string;
  widthUnit: LengthUnit;
  depth: string;
  depthUnit: DepthUnit;
  price: string;
  priceUnit: VolumeUnit;
}

export interface MulchResult {
  areaM2: number;
  areaDisplay: number;
  areaUnit: AreaUnit;
  depthM: number;
  depthDisplay: number;
  depthUnit: DepthUnit;
  volumeM3: number;
  volumeFt3: number;
  volumeYd3: number;
  volumeL: number;
  cost: number | null;
  costLabel: string | null;
  primaryLabel: string;
  primaryValue: string;
  summaryText: string;
}

export type MulchFieldErrors = {
  form?: string;
  totalArea?: string;
  length?: string;
  width?: string;
  depth?: string;
  price?: string;
};

export const MODEL_NOTE =
  'Mulch volume = coverage area × layer depth (converted to m² × m → m³). Optional price multiplies volume after converting to the selected price unit.';

export const DISCLAIMER =
  'Educational landscaping estimate—not a delivery ticket or soil-science prescription. Add waste for irregular beds as needed.';

export const GUIDANCE_NOTE =
  'The following calculator helps estimate the amount of mulch needed to cover an area such as a garden bed on the necessary depth of the mulch layer. It also estimates the cost of the mulch required.';

export function createDefaultInput(): MulchInput {
  return {
    mode: 'total',
    totalArea: '200',
    totalAreaUnit: 'm2',
    length: '20',
    lengthUnit: 'm',
    width: '10',
    widthUnit: 'm',
    depth: '2',
    depthUnit: 'cm',
    price: '',
    priceUnit: 'm3',
  };
}

export function createBlankInput(): MulchInput {
  return {
    ...createDefaultInput(),
    totalArea: '',
    length: '',
    width: '',
    depth: '',
    price: '',
  };
}
