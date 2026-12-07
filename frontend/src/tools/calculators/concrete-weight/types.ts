export type ConcreteMaterialId =
  | 'asphalt'
  | 'gravel'
  | 'portland_limestone'
  | 'portland'
  | 'reinforced';

export interface ConcreteWeightInput {
  materialId: ConcreteMaterialId;
  volumeM3: string;
  densityKgM3: string;
  densityOverride: boolean;
}

export interface ConcreteWeightResult {
  weightKg: number;
  densityKgM3: number;
  densityOverridden: boolean;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type ConcreteWeightFieldErrors = Partial<
  Record<keyof ConcreteWeightInput | 'form', string>
>;

export function createDefaultInput(): ConcreteWeightInput {
  return {
    materialId: 'asphalt',
    volumeM3: '',
    densityKgM3: '2243',
    densityOverride: false,
  };
}

export function createEmptyInput(): ConcreteWeightInput {
  return {
    ...createDefaultInput(),
    densityKgM3: '',
  };
}

export function inputsEqual(
  a: ConcreteWeightInput,
  b: ConcreteWeightInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
