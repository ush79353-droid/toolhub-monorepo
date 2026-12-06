export type GreenhouseType = 'gabled' | 'quonset' | 'lean_to' | 'arched';

export type CoverMaterial =
  | 'poly_4mm'
  | 'poly_6mm'
  | 'polycarbonate'
  | 'glass'
  | 'custom';

export interface HoopHouseInput {
  greenhouseType: GreenhouseType;
  sidewallHeightM: string;
  gableHeightM: string;
  widthM: string;
  lengthM: string;
  coverMaterial: CoverMaterial;
  heatLossCoefficient: string;
  insideTempC: string;
  outsideTempC: string;
  heaterEfficiencyPercent: string;
  materialPricePerM2: string;
}

export interface HoopHouseResult {
  totalHeightM: number;
  surfaceAreaM2: number;
  heatLossCoefficient: number;
  conductiveHeatLossW: number;
  heaterCapacityW: number | null;
  materialCost: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type HoopHouseFieldErrors = Partial<
  Record<keyof HoopHouseInput | 'form', string>
>;

/** Omni / prompt polyethylene 4 mm heat-loss coefficient. */
export const MATERIAL_U: Record<Exclude<CoverMaterial, 'custom'>, number> = {
  poly_4mm: 6.809,
  poly_6mm: 6.525, // matched to Omni 6 mm polyethylene sample ≈50.16 kW
  polycarbonate: 3.6,
  glass: 5.8,
};

export function uForMaterial(m: CoverMaterial): string {
  if (m === 'custom') return '';
  return String(MATERIAL_U[m]);
}

export function createDefaultInput(): HoopHouseInput {
  return {
    greenhouseType: 'gabled',
    sidewallHeightM: '7.5',
    gableHeightM: '2.5',
    widthM: '8',
    lengthM: '10',
    coverMaterial: 'poly_4mm',
    heatLossCoefficient: String(MATERIAL_U.poly_4mm),
    insideTempC: '30',
    outsideTempC: '10',
    heaterEfficiencyPercent: '80',
    materialPricePerM2: '',
  };
}

export function createEmptyInput(): HoopHouseInput {
  return {
    greenhouseType: 'gabled',
    sidewallHeightM: '',
    gableHeightM: '',
    widthM: '',
    lengthM: '',
    coverMaterial: 'poly_4mm',
    heatLossCoefficient: String(MATERIAL_U.poly_4mm),
    insideTempC: '',
    outsideTempC: '',
    heaterEfficiencyPercent: '100',
    materialPricePerM2: '',
  };
}

export function inputsEqual(a: HoopHouseInput, b: HoopHouseInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
