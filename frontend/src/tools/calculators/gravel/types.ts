import type {
  AreaUnit,
  DepthUnit,
  LengthUnit,
  PriceUnit,
} from './units';

export type AreaMode = 'total' | 'rectangle' | 'circle';

export type DensityProfileId =
  | 'gravel_std'
  | 'pea'
  | 'standard'
  | 'crushed'
  | 'river'
  | 'bank'
  | 'fine'
  | 'coarse'
  | 'custom';

export interface DensityProfile {
  id: DensityProfileId;
  label: string;
  /** Documented bulk density (kg/m³). Null for custom. */
  densityKgM3: number | null;
  note: string;
}

/**
 * Bulk densities are typical dry / loose aggregate values (Engineering Toolbox
 * style ranges). Profiles use a documented midpoint so weight is not silent.
 */
export const DENSITY_PROFILES: readonly DensityProfile[] = [
  {
    id: 'gravel_std',
    label: 'Gravel (0.2 - 2" or 0.5 - 5 cm)',
    densityKgM3: 1680,
    note: 'Typical dry landscaping gravel ~0.5–5 cm; ~1680 kg/m³ (near Engineering Toolbox dry ¼–2″ gravel ≈1682 kg/m³).',
  },
  {
    id: 'pea',
    label: 'Pea Gravel',
    densityKgM3: 1788,
    note: 'Small rounded pea gravel; ~1788 kg/m³ (aligned with Omega Pea Gravel tool).',
  },
  {
    id: 'standard',
    label: 'Standard Gravel',
    densityKgM3: 1600,
    note: 'General-purpose loose gravel bulk density ≈1600 kg/m³.',
  },
  {
    id: 'crushed',
    label: 'Crushed Stone',
    densityKgM3: 1520,
    note: 'Loose crushed stone / angular aggregate ≈1520 kg/m³.',
  },
  {
    id: 'river',
    label: 'River Gravel',
    densityKgM3: 1860,
    note: 'Rounded river stone / gravel ≈1860 kg/m³.',
  },
  {
    id: 'bank',
    label: 'Bank Gravel',
    densityKgM3: 1920,
    note: 'Bank gravel with sand/fines ≈1920 kg/m³ (near gravel-with-sand tables).',
  },
  {
    id: 'fine',
    label: 'Fine Gravel',
    densityKgM3: 1690,
    note: 'Fine graded gravel ≈1690 kg/m³.',
  },
  {
    id: 'coarse',
    label: 'Coarse Gravel',
    densityKgM3: 1500,
    note: 'Coarse open-graded gravel ≈1500 kg/m³.',
  },
  {
    id: 'custom',
    label: 'Custom density',
    densityKgM3: null,
    note: 'Enter supplier bulk density in kg/m³ (or convert from lb/ft³).',
  },
];

export const DEFAULT_DENSITY_KG_M3 = 1680;

export interface GravelInput {
  mode: AreaMode;
  totalArea: string;
  totalAreaUnit: AreaUnit;
  length: string;
  lengthUnit: LengthUnit;
  width: string;
  widthUnit: LengthUnit;
  diameter: string;
  diameterUnit: LengthUnit;
  depth: string;
  depthUnit: DepthUnit;
  densityProfile: DensityProfileId;
  /** Used when densityProfile === 'custom' (kg/m³). */
  customDensityKgM3: string;
  price: string;
  priceUnit: PriceUnit;
}

export interface GravelResult {
  mode: AreaMode;
  areaM2: number;
  areaDisplay: number;
  areaUnit: AreaUnit;
  depthM: number;
  depthDisplay: number;
  depthUnit: DepthUnit;
  densityKgM3: number;
  densityLbFt3: number;
  densityLabel: string;
  densityNote: string;
  volumeM3: number;
  volumeFt3: number;
  volumeYd3: number;
  volumeL: number;
  weightKg: number;
  weightTonne: number;
  weightShortTon: number;
  weightLb: number;
  cost: number | null;
  costLabel: string | null;
  priceUnit: PriceUnit | null;
  pricingQuantity: number | null;
  unitPrice: number | null;
  primaryLabel: string;
  primaryValue: string;
  summaryText: string;
}

export type GravelFieldErrors = {
  form?: string;
  totalArea?: string;
  length?: string;
  width?: string;
  diameter?: string;
  depth?: string;
  density?: string;
  price?: string;
};

export const MODEL_NOTE =
  'Volume = coverage area × gravel depth (m² × m → m³). Weight = volume × bulk density (kg/m³). Optional price uses weight- or volume-based units as selected.';

export const DISCLAIMER =
  'Educational takeoff estimate—not a delivery ticket. Compaction, moisture, and grading change real tonnage; confirm with your supplier.';

export const GUIDANCE_NOTE =
  'The following calculator helps estimate the amount of gravel needed to cover an area based on the density and desired depth of the gravel. It also estimates the cost of purchasing a given amount of gravel.';

export function createDefaultInput(): GravelInput {
  return {
    mode: 'total',
    totalArea: '200',
    totalAreaUnit: 'm2',
    length: '20',
    lengthUnit: 'm',
    width: '10',
    widthUnit: 'm',
    diameter: '10',
    diameterUnit: 'm',
    depth: '3',
    depthUnit: 'cm',
    densityProfile: 'gravel_std',
    customDensityKgM3: String(DEFAULT_DENSITY_KG_M3),
    price: '',
    priceUnit: 'kg',
  };
}

export function createBlankInput(): GravelInput {
  return {
    ...createDefaultInput(),
    totalArea: '',
    length: '',
    width: '',
    diameter: '',
    depth: '',
    customDensityKgM3: '',
    price: '',
  };
}
