export type PostFootingShape = 'cuboid' | 'cylindrical';

export interface FencePicketInput {
  lengthM: string;
  picketWidthCm: string;
  picketSpacingCm: string;
  showExtras: boolean;
  postSpacingM: string;
  heightM: string;
  railsPerSection: string;
  footingShape: PostFootingShape;
  postWidthCm: string;
  postThicknessCm: string;
  postDiameterCm: string;
}

export interface FencePicketResult {
  pickets: number;
  posts: number | null;
  sections: number | null;
  postLengthM: number | null;
  rails: number | null;
  concreteVolumeM3: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type FencePicketFieldErrors = Partial<
  Record<keyof FencePicketInput | 'form', string>
>;

export function createDefaultInput(): FencePicketInput {
  return {
    lengthM: '',
    picketWidthCm: '',
    picketSpacingCm: '',
    showExtras: false,
    postSpacingM: '2.5',
    heightM: '',
    railsPerSection: '2',
    footingShape: 'cuboid',
    postWidthCm: '15',
    postThicknessCm: '15',
    postDiameterCm: '15',
  };
}

export function createEmptyInput(): FencePicketInput {
  return {
    lengthM: '',
    picketWidthCm: '',
    picketSpacingCm: '',
    showExtras: false,
    postSpacingM: '',
    heightM: '',
    railsPerSection: '',
    footingShape: 'cuboid',
    postWidthCm: '',
    postThicknessCm: '',
    postDiameterCm: '',
  };
}

export function inputsEqual(a: FencePicketInput, b: FencePicketInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
