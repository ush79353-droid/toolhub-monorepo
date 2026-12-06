export type PostFootingShape = 'cuboid' | 'cylindrical';

export interface FenceMaterialInput {
  lengthM: string;
  postSpacingM: string;
  heightM: string;
  railsPerSection: string;
  picketWidthCm: string;
  picketSpacingCm: string;
  footingShape: PostFootingShape;
  postWidthCm: string;
  postThicknessCm: string;
  postDiameterCm: string;
}

export interface FenceMaterialResult {
  posts: number;
  sections: number;
  postLengthM: number;
  rails: number;
  pickets: number;
  concreteVolumeM3: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type FenceMaterialFieldErrors = Partial<
  Record<keyof FenceMaterialInput | 'form', string>
>;

export function createDefaultInput(): FenceMaterialInput {
  return {
    lengthM: '',
    postSpacingM: '2.5',
    heightM: '',
    railsPerSection: '2',
    picketWidthCm: '',
    picketSpacingCm: '',
    footingShape: 'cuboid',
    postWidthCm: '15',
    postThicknessCm: '15',
    postDiameterCm: '15',
  };
}

export function createEmptyInput(): FenceMaterialInput {
  return {
    lengthM: '',
    postSpacingM: '',
    heightM: '',
    railsPerSection: '',
    picketWidthCm: '',
    picketSpacingCm: '',
    footingShape: 'cuboid',
    postWidthCm: '',
    postThicknessCm: '',
    postDiameterCm: '',
  };
}

export function inputsEqual(
  a: FenceMaterialInput,
  b: FenceMaterialInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
