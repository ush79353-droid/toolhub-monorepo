import type { AreaUnit, LengthUnit } from './units';

export type ShapeId =
  | 'rectangle'
  | 'rectangleBorder'
  | 'circle'
  | 'ring'
  | 'triangleEdges'
  | 'triangleBase'
  | 'trapezoid'
  | 'sector'
  | 'parallelogram';

export type AngleUnit = 'deg' | 'rad';

export interface ShapeFields {
  // dimensions as strings for inputs
  length: string;
  width: string;
  border: string;
  diameter: string;
  outerDiameter: string;
  edgeA: string;
  edgeB: string;
  edgeC: string;
  base: string;
  height: string;
  base1: string;
  base2: string;
  radius: string;
  angle: string;
  lengthUnit: LengthUnit;
  angleUnit: AngleUnit;
  quantity: string;
  price: string;
  priceUnit: AreaUnit;
  resultUnit: AreaUnit;
}

export interface ShapeResult {
  shapeId: ShapeId;
  shapeLabel: string;
  formula: string;
  areaM2: number;
  areaPerItem: number;
  areaPerItemUnit: AreaUnit;
  quantity: number;
  totalAreaM2: number;
  totalInResultUnit: number;
  resultUnit: AreaUnit;
  areaFt2: number;
  areaYd2: number;
  estimatedCost: number | null;
  priceUnit: AreaUnit | null;
  primaryLabel: string;
  primaryValue: string;
  breakdown: string;
  summaryText: string;
}

export type ShapeFieldErrors = Partial<Record<keyof ShapeFields | 'form', string>>;

export const SHAPE_LABELS: Record<ShapeId, string> = {
  rectangle: 'Rectangle',
  rectangleBorder: 'Rectangle Border',
  circle: 'Circle',
  ring: 'Ring',
  triangleEdges: 'Triangle with Edge Lengths',
  triangleBase: 'Triangle with Base & Height',
  trapezoid: 'Trapezoid',
  sector: 'Sector',
  parallelogram: 'Parallelogram',
};

export const SHAPE_ORDER: readonly ShapeId[] = [
  'rectangle',
  'rectangleBorder',
  'circle',
  'ring',
  'triangleEdges',
  'triangleBase',
  'trapezoid',
  'sector',
  'parallelogram',
];

export const MODEL_NOTE =
  'Areas computed in square meters internally, then converted. Price multiplies total area after converting to the selected price unit. Educational estimate only.';

export const DISCLAIMER =
  'Educational area and cost estimate. Confirm field measurements and local pricing before purchasing materials.';

export const GUIDANCE_NOTE =
  'Each shape calculates independently. Enter dimensions, optional quantity and price per area, then review area and cost.';

export function createDefaultFields(shape: ShapeId): ShapeFields {
  const base: ShapeFields = {
    length: '30',
    width: '20',
    border: '2',
    diameter: '30',
    outerDiameter: '30',
    edgeA: '30',
    edgeB: '45',
    edgeC: '50',
    base: '30',
    height: '20',
    base1: '30',
    base2: '45',
    radius: '30',
    angle: '90',
    lengthUnit: 'm',
    angleUnit: 'deg',
    quantity: '1',
    price: '',
    priceUnit: 'm2',
    resultUnit: 'm2',
  };
  if (shape === 'sector') {
    base.radius = '30';
    base.angle = '90';
  }
  return base;
}

export function createBlankFields(shape: ShapeId): ShapeFields {
  const d = createDefaultFields(shape);
  return {
    ...d,
    length: '',
    width: '',
    border: '',
    diameter: '',
    outerDiameter: '',
    edgeA: '',
    edgeB: '',
    edgeC: '',
    base: '',
    height: '',
    base1: '',
    base2: '',
    radius: '',
    angle: '',
    quantity: '',
    price: '',
  };
}
