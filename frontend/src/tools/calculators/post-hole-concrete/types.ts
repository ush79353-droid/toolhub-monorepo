export type PostShape = 'cuboid' | 'cylindrical';

export interface PostHoleConcreteInput {
  shape: PostShape;
  widthCm: string;
  thicknessCm: string;
  diameterCm: string;
  depthM: string;
  postCount: string;
}

export interface PostHoleConcreteResult {
  shape: PostShape;
  postVolumeM3: number;
  holeVolumeM3: number;
  concretePerPostM3: number;
  postCount: number;
  concreteTotalM3: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type PostHoleConcreteFieldErrors = Partial<
  Record<keyof PostHoleConcreteInput | 'form', string>
>;

export function createDefaultInput(): PostHoleConcreteInput {
  return {
    shape: 'cuboid',
    widthCm: '',
    thicknessCm: '',
    diameterCm: '',
    depthM: '',
    postCount: '',
  };
}

export function createEmptyInput(): PostHoleConcreteInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: PostHoleConcreteInput,
  b: PostHoleConcreteInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
