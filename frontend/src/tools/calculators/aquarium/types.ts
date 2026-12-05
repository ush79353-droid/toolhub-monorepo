/**
 * Aquarium Calculator — geometric tank volume by shape.
 * Theoretical footprint × height; not usable water after glass/substrate/decor.
 */

export type AquariumShape =
  | 'rectangular'
  | 'cube'
  | 'bow-front'
  | 'corner-bow-front'
  | 'cylinder'
  | 'half-cylinder'
  | 'quarter-cylinder';

export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';

export type VolumeUnit = 'L' | 'us-gal' | 'uk-gal' | 'cm3' | 'm3';

export const SHAPE_OPTIONS: readonly {
  id: AquariumShape;
  label: string;
  description: string;
}[] = [
  {
    id: 'rectangular',
    label: 'Rectangular prism',
    description: 'Standard box tank: length × width × height.',
  },
  {
    id: 'cube',
    label: 'Cube',
    description: 'Equal side lengths (a³).',
  },
  {
    id: 'bow-front',
    label: 'Bow front',
    description: 'Rectangular body plus circular-segment front bulge.',
  },
  {
    id: 'corner-bow-front',
    label: 'Corner bow front',
    description: 'Quarter-circle footprint in a room corner.',
  },
  {
    id: 'cylinder',
    label: 'Cylinder',
    description: 'Full circular tank: π r² h.',
  },
  {
    id: 'half-cylinder',
    label: 'Half cylinder',
    description: 'Semicircular footprint: π r² h / 2.',
  },
  {
    id: 'quarter-cylinder',
    label: 'Quarter cylinder',
    description: 'Quarter-circle footprint: π r² h / 4.',
  },
];

export const LENGTH_UNITS: readonly LengthUnit[] = [
  'mm',
  'cm',
  'm',
  'in',
  'ft',
];

export const LENGTH_UNIT_LABELS: Record<LengthUnit, string> = {
  mm: 'mm',
  cm: 'cm',
  m: 'm',
  in: 'in',
  ft: 'ft',
};

export const VOLUME_UNITS: readonly {
  id: VolumeUnit;
  label: string;
}[] = [
  { id: 'L', label: 'Liters (L)' },
  { id: 'us-gal', label: 'US gallons' },
  { id: 'uk-gal', label: 'Imperial gallons' },
  { id: 'cm3', label: 'Cubic centimeters (cm³)' },
  { id: 'm3', label: 'Cubic meters (m³)' },
];

/** Centimeters per length unit. */
export const CM_PER: Record<LengthUnit, number> = {
  mm: 0.1,
  cm: 1,
  m: 100,
  in: 2.54,
  ft: 30.48,
};

export const CM3_PER_LITER = 1000;
export const LITERS_PER_US_GAL = 3.785411784;
export const LITERS_PER_UK_GAL = 4.54609;
export const LITERS_PER_M3 = 1000;

export const MODEL_NOTE =
  'Volume is geometric: footprint area × water-column height in a common centimeter basis, then converted. Bow-front uses a rectangular body plus a circular-segment bulge. Corner bow-front uses a quarter-circle footprint. Result is theoretical capacity—not usable water after glass thickness, substrate, décor, or fill line.';

export const DISCLAIMER =
  'Educational geometry helper only—not stocking advice, filtration sizing, or manufacturer capacity claims.';

export const GUIDANCE_NOTE =
  'Select the tank shape, enter internal dimensions when possible, then choose a volume unit. Curved shapes use the formulas shown in the breakdown—not a rectangular approximation.';

export interface AquariumInput {
  shape: AquariumShape;
  lengthUnit: LengthUnit;
  volumeUnit: VolumeUnit;
  /** Rectangular / bow-front length. */
  length: string;
  /** Rectangular / bow-front width (depth). */
  width: string;
  height: string;
  /** Cube side. */
  side: string;
  /** Cylinder family radius. */
  radius: string;
  /** Bow-front sagitta (front bulge beyond the flat chord). */
  bowDepth: string;
  /** Corner bow-front radius along each wall. */
  cornerRadius: string;
}

export interface AquariumResult {
  shape: AquariumShape;
  shapeLabel: string;
  volumeCm3: number;
  volumeLiters: number;
  displayVolume: number;
  displayLabel: string;
  volumeUnit: VolumeUnit;
  equivalents: { unit: VolumeUnit; label: string; value: number }[];
  formulaSteps: string[];
  dimensionSummary: string[];
  modelNote: string;
  disclaimer: string;
}

export type AquariumFieldErrors = {
  form?: string;
  length?: string;
  width?: string;
  height?: string;
  side?: string;
  radius?: string;
  bowDepth?: string;
  cornerRadius?: string;
};

export function createEmptyInput(): AquariumInput {
  return {
    shape: 'rectangular',
    lengthUnit: 'cm',
    volumeUnit: 'L',
    length: '100',
    width: '40',
    height: '50',
    side: '50',
    radius: '20',
    bowDepth: '10',
    cornerRadius: '40',
  };
}

export function createBlankInput(): AquariumInput {
  return {
    ...createEmptyInput(),
    length: '',
    width: '',
    height: '',
    side: '',
    radius: '',
    bowDepth: '',
    cornerRadius: '',
  };
}

export function shapeLabel(shape: AquariumShape): string {
  return SHAPE_OPTIONS.find((s) => s.id === shape)?.label ?? shape;
}
