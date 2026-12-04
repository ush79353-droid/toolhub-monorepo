export type EasiAgeGroup = '' | 'over8' | 'under8';
export type AreaScore = '' | '0' | '1' | '2' | '3' | '4' | '5' | '6';
export type SeverityScore = '' | '0' | '1' | '2' | '3';

export type EasiRegion = 'headNeck' | 'trunk' | 'upperLimbs' | 'lowerLimbs';

export interface EasiRegionInput {
  area: AreaScore;
  redness: SeverityScore;
  thickness: SeverityScore;
  scratching: SeverityScore;
  lichenification: SeverityScore;
}

export interface EasiInput {
  ageGroup: EasiAgeGroup;
  headNeck: EasiRegionInput;
  trunk: EasiRegionInput;
  upperLimbs: EasiRegionInput;
  lowerLimbs: EasiRegionInput;
}

export interface EasiResult {
  total: number;
  formattedTotal: string;
  regionContributions: Record<EasiRegion, number>;
  disclaimer: string;
}

export type EasiFieldErrors = {
  form?: string;
  ageGroup?: string;
};

export function emptyRegion(): EasiRegionInput {
  return {
    area: '',
    redness: '',
    thickness: '',
    scratching: '',
    lichenification: '',
  };
}

export function createDefaultInput(): EasiInput {
  return {
    ageGroup: '',
    headNeck: emptyRegion(),
    trunk: emptyRegion(),
    upperLimbs: emptyRegion(),
    lowerLimbs: emptyRegion(),
  };
}

export function createEmptyInput(): EasiInput {
  return createDefaultInput();
}

export function inputsEqual(a: EasiInput, b: EasiInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
