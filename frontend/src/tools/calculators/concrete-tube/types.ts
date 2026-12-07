export interface ConcreteTubeInput {
  outerDiameterM: string;
  innerDiameterM: string;
  heightM: string;
  quantity: string;
  densityKgM3: string;
  bagSizeKg: string;
  wastePct: string;
  pricePerBagPkr: string;
  pricePerM3Pkr: string;
  pricePerTubePkr: string;
}

export interface ConcreteTubeResult {
  volumeM3: number;
  volumeWithWasteM3: number;
  weightKg: number;
  bagsNeeded: number;
  totalCostPkr: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type ConcreteTubeFieldErrors = Partial<
  Record<keyof ConcreteTubeInput | 'form', string>
>;

export function createDefaultInput(): ConcreteTubeInput {
  return {
    outerDiameterM: '',
    innerDiameterM: '',
    heightM: '',
    quantity: '1',
    densityKgM3: '2400',
    bagSizeKg: '27',
    wastePct: '0',
    pricePerBagPkr: '',
    pricePerM3Pkr: '',
    pricePerTubePkr: '',
  };
}

export function createEmptyInput(): ConcreteTubeInput {
  return {
    ...createDefaultInput(),
    quantity: '',
    densityKgM3: '',
    bagSizeKg: '',
    wastePct: '',
  };
}

export function inputsEqual(
  a: ConcreteTubeInput,
  b: ConcreteTubeInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
