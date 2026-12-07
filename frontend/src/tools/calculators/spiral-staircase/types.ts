export interface SpiralStaircaseInput {
  insideDiameterCm: string;
  outsideDiameterCm: string;
  rotationDeg: string;
  totalRiseM: string;
  maxRiserCm: string;
}

export interface SpiralStaircaseResult {
  steps: number;
  treads: number;
  actualRiserCm: number;
  treadAngleDeg: number;
  treadLengthCm: number;
  innerArcCm: number;
  outerArcCm: number;
  treadDepthCheckCm: number;
  handrailLengthCm: number;
  innerStringerLengthCm: number;
  innerStairAngleDeg: number;
  outerStairAngleDeg: number;
  headroomClearanceCm: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type SpiralStaircaseFieldErrors = Partial<
  Record<keyof SpiralStaircaseInput | 'form', string>
>;

export function createDefaultInput(): SpiralStaircaseInput {
  return {
    insideDiameterCm: '15',
    outsideDiameterCm: '150',
    rotationDeg: '360',
    totalRiseM: '2.8',
    maxRiserCm: '20',
  };
}

export function createEmptyInput(): SpiralStaircaseInput {
  return {
    insideDiameterCm: '',
    outsideDiameterCm: '',
    rotationDeg: '',
    totalRiseM: '',
    maxRiserCm: '',
  };
}

export function inputsEqual(
  a: SpiralStaircaseInput,
  b: SpiralStaircaseInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
