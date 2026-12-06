export type PunchMaterialKey =
  | 'Al6061-O'
  | 'Al6061-T6'
  | 'Al1100-O'
  | 'Al2024-O'
  | 'Al2024-T3'
  | 'Al5052-H32'
  | 'Al7075-O'
  | 'Al7075-T6'
  | 'custom';

/** Verified shear strengths (MPa = N/mm²), UniPunch / Omni construction presets. */
export const MATERIAL_SHEAR_MPA: Record<
  Exclude<PunchMaterialKey, 'custom'>,
  number
> = {
  'Al6061-O': 82.7,
  'Al6061-T6': 207,
  'Al1100-O': 62,
  'Al2024-O': 124,
  'Al2024-T3': 283,
  'Al5052-H32': 138,
  'Al7075-O': 152,
  'Al7075-T6': 331,
};

export const MATERIAL_OPTIONS: { key: PunchMaterialKey; label: string }[] = [
  { key: 'Al6061-O', label: 'Al6061-O' },
  { key: 'Al6061-T6', label: 'Al6061-T6' },
  { key: 'Al1100-O', label: 'Al1100-O' },
  { key: 'Al2024-O', label: 'Al2024-O' },
  { key: 'Al2024-T3', label: 'Al2024-T3' },
  { key: 'Al5052-H32', label: 'Al5052-H32' },
  { key: 'Al7075-O', label: 'Al7075-O' },
  { key: 'Al7075-T6', label: 'Al7075-T6' },
  { key: 'custom', label: 'Custom shear strength' },
];

export interface PunchForceInput {
  perimeterMm: string;
  thicknessMm: string;
  material: PunchMaterialKey;
  shearMpa: string;
}

export interface PunchForceResult {
  forceN: number;
  forceKN: number;
  shearMpa: number;
  shearedAreaMm2: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type PunchForceFieldErrors = Partial<
  Record<keyof PunchForceInput | 'form', string>
>;

export function createDefaultInput(): PunchForceInput {
  return {
    perimeterMm: '',
    thicknessMm: '',
    material: 'Al6061-O',
    shearMpa: String(MATERIAL_SHEAR_MPA['Al6061-O']),
  };
}

export function createEmptyInput(): PunchForceInput {
  return {
    perimeterMm: '',
    thicknessMm: '',
    material: 'Al6061-O',
    shearMpa: '',
  };
}

export function inputsEqual(a: PunchForceInput, b: PunchForceInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
