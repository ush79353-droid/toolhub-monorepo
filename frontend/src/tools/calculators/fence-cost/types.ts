export type PostFootingShape = 'cuboid' | 'cylindrical';

export interface FenceCostInput {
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
  pricePost: string;
  priceRail: string;
  pricePicket: string;
  priceConcrete: string;
}

export interface FenceCostResult {
  posts: number;
  sections: number;
  postLengthM: number;
  rails: number;
  pickets: number;
  concreteVolumeM3: number;
  costPosts: number | null;
  costRails: number | null;
  costPickets: number | null;
  costConcrete: number | null;
  totalCost: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type FenceCostFieldErrors = Partial<
  Record<keyof FenceCostInput | 'form', string>
>;

export function createDefaultInput(): FenceCostInput {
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
    pricePost: '',
    priceRail: '',
    pricePicket: '',
    priceConcrete: '',
  };
}

export function createEmptyInput(): FenceCostInput {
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
    pricePost: '',
    priceRail: '',
    pricePicket: '',
    priceConcrete: '',
  };
}

export function inputsEqual(a: FenceCostInput, b: FenceCostInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
