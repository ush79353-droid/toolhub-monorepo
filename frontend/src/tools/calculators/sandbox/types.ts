export type SandboxShape =
  | 'round'
  | 'rect'
  | 'pentagon'
  | 'hexagon'
  | 'custom';

export type AgeBand =
  | 'infant'
  | 'toddler'
  | 'preschool'
  | 'grade'
  | 'custom';

export type LengthUnit = 'cm' | 'in' | 'm' | 'ft';
export type VolumeUnit = 'ft3' | 'm3' | 'in3';
export type WeightUnit = 'lb' | 'kg';

export const SHAPE_OPTIONS: readonly {
  id: SandboxShape;
  label: string;
}[] = [
  { id: 'round', label: 'Round' },
  { id: 'rect', label: '4-sided (rectangle/square)' },
  { id: 'pentagon', label: '5-sided (pentagon)' },
  { id: 'hexagon', label: '6-sided (hexagon)' },
  { id: 'custom', label: 'Custom shape' },
];

export const AGE_OPTIONS: readonly {
  id: AgeBand;
  label: string;
  /** Recommended depth in inches; null for custom. */
  depthInches: number | null;
}[] = [
  { id: 'infant', label: '1–2 years old (infant)', depthInches: 2.5 },
  { id: 'toddler', label: '2–3 years old (toddler)', depthInches: 3 },
  { id: 'preschool', label: '3–5 years old (preschool)', depthInches: 3 },
  { id: 'grade', label: '5–12 years old (grade school)', depthInches: 4 },
  { id: 'custom', label: 'Custom depth', depthInches: null },
];

/** Reference bulk density from calculator brief (lb per cubic inch). */
export const DEFAULT_DENSITY_LB_PER_IN3 = 0.087874;
export const DEFAULT_BAG_LB = 50;

export const LENGTH_UNIT_OPTIONS: readonly {
  value: LengthUnit;
  label: string;
}[] = [
  { value: 'cm', label: 'cm' },
  { value: 'in', label: 'in' },
  { value: 'm', label: 'm' },
  { value: 'ft', label: 'ft' },
];

export const MODEL_NOTE =
  'Volume = base area × sand depth. Sand mass uses bulk density (default 0.087874 lb/in³). Bags = ceil(mass ÷ bag weight). Age depths are planning recommendations from the calculator reference—not universal safety codes.';

export const DISCLAIMER =
  'Estimates for planning only. Actual sand needs vary with moisture, compaction, and product packaging. Supervise children; follow local playground and product guidance.';

export const GUIDANCE_NOTE =
  'Pick a shape, age (or custom depth), and dimensions. Sand volume and bag count update from geometry × density.';

export interface SandboxInput {
  shape: SandboxShape;
  ageBand: AgeBand;
  depth: string;
  depthUnit: LengthUnit;
  /** Round */
  radius: string;
  /** Rect */
  length: string;
  width: string;
  /** Regular pentagon / hexagon */
  side: string;
  /** Custom: base area in display unit */
  area: string;
  areaUnit: 'ft2' | 'm2' | 'in2';
  dimUnit: LengthUnit;
  densityLbPerIn3: string;
  bagWeightLb: string;
  volumeUnit: VolumeUnit;
  weightUnit: WeightUnit;
}

export interface SandboxResult {
  shape: SandboxShape;
  shapeLabel: string;
  ageBand: AgeBand;
  ageLabel: string;
  depthInches: number;
  depthDisplay: string;
  depthUnit: LengthUnit;
  baseAreaIn2: number;
  volumeIn3: number;
  volumeDisplay: string;
  volumeUnit: VolumeUnit;
  sandMassLb: number;
  sandMassDisplay: string;
  weightUnit: WeightUnit;
  densityLbPerIn3: number;
  bagWeightLb: number;
  bagsNeeded: number;
  modelNote: string;
  disclaimer: string;
}

export type SandboxFieldErrors = {
  form?: string;
  depth?: string;
  radius?: string;
  length?: string;
  width?: string;
  side?: string;
  area?: string;
  densityLbPerIn3?: string;
  bagWeightLb?: string;
};

export function createEmptyInput(): SandboxInput {
  return {
    shape: 'round',
    ageBand: 'infant',
    depth: '6.35',
    depthUnit: 'cm',
    radius: '100',
    length: '200',
    width: '150',
    side: '100',
    area: '20',
    areaUnit: 'ft2',
    dimUnit: 'cm',
    densityLbPerIn3: String(DEFAULT_DENSITY_LB_PER_IN3),
    bagWeightLb: String(DEFAULT_BAG_LB),
    volumeUnit: 'ft3',
    weightUnit: 'lb',
  };
}

export function createBlankInput(): SandboxInput {
  return createEmptyInput();
}

export function getRecommendedDepthInches(age: AgeBand): number | null {
  return AGE_OPTIONS.find((o) => o.id === age)?.depthInches ?? null;
}
