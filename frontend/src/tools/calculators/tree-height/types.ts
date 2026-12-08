export type TreeHeightMethod = 'trigonometry' | 'shadow';
export type TreeHeightLocation = 'below' | 'level' | 'elevated';

export interface TreeHeightInput {
  method: TreeHeightMethod;
  location: TreeHeightLocation;
  distanceM: string;
  angleToTreetopDeg: string;
  angleToBaseDeg: string;
  humanHeightM: string;
  humanShadowM: string;
  treeShadowM: string;
}

export interface TreeHeightResult {
  heightM: number;
  eyeLevelM: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type TreeHeightFieldErrors = Partial<
  Record<keyof TreeHeightInput | 'form', string>
>;

export function createDefaultInput(): TreeHeightInput {
  return {
    method: 'trigonometry',
    location: 'below',
    distanceM: '',
    angleToTreetopDeg: '',
    angleToBaseDeg: '',
    humanHeightM: '',
    humanShadowM: '',
    treeShadowM: '',
  };
}

export function createEmptyInput(): TreeHeightInput {
  return createDefaultInput();
}
