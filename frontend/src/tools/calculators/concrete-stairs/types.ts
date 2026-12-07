export interface ConcreteStairsInput {
  steps: string;
  treadCm: string;
  riseCm: string;
  angledRisers: boolean;
  nosingCm: string;
  riserAngleDeg: string;
  throatCm: string;
  widthCm: string;
  wastePct: string;
}

export interface ConcreteStairsResult {
  volumeM3: number;
  purchaseVolumeM3: number;
  stairAngleDeg: number;
  staircaseLengthCm: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type ConcreteStairsFieldErrors = Partial<
  Record<keyof ConcreteStairsInput | 'form', string>
>;

export function createDefaultInput(): ConcreteStairsInput {
  return {
    steps: '',
    treadCm: '',
    riseCm: '',
    angledRisers: false,
    nosingCm: '',
    riserAngleDeg: '',
    throatCm: '',
    widthCm: '',
    wastePct: '5',
  };
}

export function createEmptyInput(): ConcreteStairsInput {
  return {
    ...createDefaultInput(),
    wastePct: '',
  };
}

export function inputsEqual(
  a: ConcreteStairsInput,
  b: ConcreteStairsInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
