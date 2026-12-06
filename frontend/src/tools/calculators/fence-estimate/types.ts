export type FenceEstimateStyle = 'picket' | 'privacy';
export type PostFootingShape = 'cuboid' | 'cylindrical';

export interface FenceEstimateInput {
  style: FenceEstimateStyle;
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

export interface FenceEstimateResult {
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

export type FenceEstimateFieldErrors = Partial<
  Record<keyof FenceEstimateInput | 'form', string>
>;

export function createDefaultInput(): FenceEstimateInput {
  return {
    style: 'picket',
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

export function createEmptyInput(): FenceEstimateInput {
  return {
    style: 'picket',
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
  a: FenceEstimateInput,
  b: FenceEstimateInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
