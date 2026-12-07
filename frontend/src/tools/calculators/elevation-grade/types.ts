export interface ElevationGradeInput {
  riseM: string;
  runM: string;
  grade: string;
  gradePercent: string;
  angleDeg: string;
}

export interface ElevationGradeResult {
  riseM: number;
  runM: number;
  grade: number;
  gradePercent: number;
  angleDeg: number;
  ratioText: string;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type ElevationGradeFieldErrors = Partial<
  Record<keyof ElevationGradeInput | 'form', string>
>;

export function createDefaultInput(): ElevationGradeInput {
  return {
    riseM: '1',
    runM: '20',
    grade: '0.05',
    gradePercent: '5',
    angleDeg: '2.8624',
  };
}

export function createEmptyInput(): ElevationGradeInput {
  return {
    riseM: '',
    runM: '',
    grade: '',
    gradePercent: '',
    angleDeg: '',
  };
}

export function inputsEqual(
  a: ElevationGradeInput,
  b: ElevationGradeInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
