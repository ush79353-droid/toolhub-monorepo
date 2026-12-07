export type SupplyMode = 'premix' | 'site_mix';

export type CylinderMixId =
  | '1:5:10'
  | '1:4:8'
  | '1:3:6'
  | '1:2:4'
  | '1:1.5:3';

export interface ConcreteCylinderInput {
  diameterCm: string;
  heightCm: string;
  quantity: string;
  supplyMode: SupplyMode;
  densityKgM3: string;
  bagSizeKg: string;
  wastePct: string;
  mixId: CylinderMixId;
  pricePerBagPkr: string;
}

export interface ConcreteCylinderResult {
  volumeCm3: number;
  volumeWithWasteCm3: number;
  weightKg: number | null;
  bagsNeeded: number | null;
  cementVolumeCm3: number | null;
  sandVolumeCm3: number | null;
  gravelVolumeCm3: number | null;
  totalCostPkr: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type ConcreteCylinderFieldErrors = Partial<
  Record<keyof ConcreteCylinderInput | 'form', string>
>;

export function createDefaultInput(): ConcreteCylinderInput {
  return {
    diameterCm: '',
    heightCm: '',
    quantity: '1',
    supplyMode: 'premix',
    densityKgM3: '2400',
    bagSizeKg: '25',
    wastePct: '5',
    mixId: '1:2:4',
    pricePerBagPkr: '',
  };
}

export function createEmptyInput(): ConcreteCylinderInput {
  return {
    ...createDefaultInput(),
    quantity: '',
    densityKgM3: '',
    bagSizeKg: '',
    wastePct: '',
  };
}

export function inputsEqual(
  a: ConcreteCylinderInput,
  b: ConcreteCylinderInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
