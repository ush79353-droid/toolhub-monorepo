export type LadderSetup = 'wall' | 'roof';

export interface LadderAngleInput {
  setup: LadderSetup;
  reachM: string;
  bottomM: string;
  lengthM: string;
  angleDeg: string;
}

export interface LadderAngleResult {
  reachM: number;
  bottomM: number;
  lengthM: number;
  angleDeg: number;
  fourToOneBottomM: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type LadderAngleFieldErrors = Partial<
  Record<keyof LadderAngleInput | 'form', string>
>;

export function createDefaultInput(): LadderAngleInput {
  return {
    setup: 'wall',
    reachM: '4',
    bottomM: '1',
    lengthM: '',
    angleDeg: '',
  };
}

export function createEmptyInput(): LadderAngleInput {
  return {
    setup: 'wall',
    reachM: '',
    bottomM: '',
    lengthM: '',
    angleDeg: '',
  };
}

export function inputsEqual(a: LadderAngleInput, b: LadderAngleInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
