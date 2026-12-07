export type LengthUnit = 'm' | 'cm' | 'mm' | 'ft' | 'in' | 'yd';

export const LENGTH_UNITS: readonly {
  value: LengthUnit;
  label: string;
  toMeters: number;
}[] = [
  { value: 'm', label: 'm', toMeters: 1 },
  { value: 'cm', label: 'cm', toMeters: 0.01 },
  { value: 'mm', label: 'mm', toMeters: 0.001 },
  { value: 'ft', label: 'ft', toMeters: 0.3048 },
  { value: 'in', label: 'in', toMeters: 0.0254 },
  { value: 'yd', label: 'yd', toMeters: 0.9144 },
];

/** Omni tile-size presets → default thinset thickness (mm) + trowel note. */
export type TileSizePreset =
  | '2in_v'
  | '4in_v'
  | '8in_sq'
  | '8in_u'
  | '12in_sq'
  | '12in_u'
  | '12plus_sq'
  | '12plus_u_half'
  | '12plus_u_large';

export const TILE_SIZE_OPTIONS: readonly {
  value: TileSizePreset;
  label: string;
  thicknessMm: number;
  trowelNote: string;
}[] = [
  {
    value: '2in_v',
    label: '2″ × 2″ (5 × 5 cm) and smaller',
    thicknessMm: 2.0,
    trowelNote: '3/16″ × 5/32″ (5 × 5 mm) V-notch trowel.',
  },
  {
    value: '4in_v',
    label: '4″ × 4″ (10 × 10 cm) and smaller',
    thicknessMm: 2.4,
    trowelNote: '1/4″ × 3/16″ (6 × 5 mm) V-notch trowel.',
  },
  {
    value: '8in_sq',
    label: '8″ × 8″ (20 × 20 cm) and smaller — square-notch',
    thicknessMm: 3.5,
    trowelNote: '1/4″ × 1/4″ (6 × 6 mm) square-notch trowel.',
  },
  {
    value: '8in_u',
    label: '8″ × 8″ (20 × 20 cm) and smaller',
    thicknessMm: 4.0,
    trowelNote:
      'You can use a size 1/4″ × 5/16″ (6 × 8 mm) U-notch trowel to achieve this thinset thickness.',
  },
  {
    value: '12in_sq',
    label: '12″ × 12″ (30 × 30 cm) and smaller — square-notch',
    thicknessMm: 5.0,
    trowelNote: '1/4″ × 3/8″ (6 × 9.5 mm) square-notch trowel.',
  },
  {
    value: '12in_u',
    label: '12″ × 12″ (30 × 30 cm) and smaller — U-notch',
    thicknessMm: 5.0,
    trowelNote: '1/4″ × 3/8″ (6 × 9.5 mm) U-notch trowel.',
  },
  {
    value: '12plus_sq',
    label: '12″ × 12″ (30 × 30 cm) and larger — square-notch',
    thicknessMm: 7.0,
    trowelNote: '1/2″ × 1/2″ (13 × 13 mm) square-notch trowel.',
  },
  {
    value: '12plus_u_half',
    label: '12″ × 12″ (30 × 30 cm) and larger — U-notch 1/4×1/2',
    thicknessMm: 7.0,
    trowelNote: '1/4″ × 1/2″ (6 × 12 mm) U-notch trowel.',
  },
  {
    value: '12plus_u_large',
    label: '12″ × 12″ (30 × 30 cm) and larger — U-notch 3/4×5/8',
    thicknessMm: 8.0,
    trowelNote: '3/4″ × 5/8″ (19 × 16 mm) U-notch trowel.',
  },
];

export interface ThinsetInput {
  length: string;
  lengthUnit: LengthUnit;
  width: string;
  widthUnit: LengthUnit;
  /** Optional direct area override (m²). When set with L/W blank, used alone. */
  totalAreaM2: string;
  tileSize: TileSizePreset;
  thicknessMm: string;
  modifySpecs: boolean;
  densityKgM3: string;
  dryMaterialPercent: string;
  wastagePercent: string;
  weightPerBagKg: string;
  costPerBagPkr: string;
}

export interface ThinsetResult {
  areaM2: number;
  thicknessM: number;
  volumeM3: number;
  wetWeightKg: number;
  dryWeightKg: number;
  bagsNeeded: number;
  totalCostPkr: number;
  densityKgM3: number;
  dryMaterialPercent: number;
  wastagePercent: number;
  trowelNote: string;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type ThinsetFieldErrors = Partial<
  Record<
    | 'length'
    | 'width'
    | 'totalAreaM2'
    | 'thicknessMm'
    | 'densityKgM3'
    | 'dryMaterialPercent'
    | 'wastagePercent'
    | 'weightPerBagKg'
    | 'costPerBagPkr'
    | 'form',
    string
  >
>;

export function createDefaultInput(): ThinsetInput {
  return {
    length: '',
    lengthUnit: 'm',
    width: '',
    widthUnit: 'm',
    totalAreaM2: '',
    tileSize: '8in_u',
    thicknessMm: '4',
    modifySpecs: false,
    densityKgM3: '2162',
    dryMaterialPercent: '50',
    wastagePercent: '10',
    weightPerBagKg: '20',
    costPerBagPkr: '11100',
  };
}

export function createEmptyInput(): ThinsetInput {
  return {
    length: '',
    lengthUnit: 'm',
    width: '',
    widthUnit: 'm',
    totalAreaM2: '',
    tileSize: '8in_u',
    thicknessMm: '',
    modifySpecs: false,
    densityKgM3: '',
    dryMaterialPercent: '',
    wastagePercent: '',
    weightPerBagKg: '',
    costPerBagPkr: '',
  };
}

export function inputsEqual(a: ThinsetInput, b: ThinsetInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function thicknessForTile(preset: TileSizePreset): number {
  return TILE_SIZE_OPTIONS.find((o) => o.value === preset)!.thicknessMm;
}

export function trowelNoteForTile(preset: TileSizePreset): string {
  return TILE_SIZE_OPTIONS.find((o) => o.value === preset)!.trowelNote;
}
