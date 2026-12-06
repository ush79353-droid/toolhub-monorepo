export type DistanceUnit = 'km' | 'mi';
export type Sex = 'male' | 'female';
export type ComparisonView = 'chart' | 'table';
export type RacePreset =
  | 'custom'
  | '1mi'
  | '5k'
  | '10k'
  | '15k'
  | 'half'
  | 'marathon';

export type PerformanceLevel =
  | 'worldRecord'
  | 'worldClass'
  | 'elite'
  | 'fast'
  | 'average'
  | 'beginner';

export interface PaceInput {
  /** Previous race distance magnitude in `distanceUnit`. */
  prevDistance: string;
  prevHours: string;
  prevMinutes: string;
  prevSeconds: string;
  distanceUnit: DistanceUnit;
  nextPreset: RacePreset;
  nextDistance: string;
  sex: Sex;
  comparisonView: ComparisonView;
}

export interface PaceParts {
  hours: number;
  minutes: number;
  seconds: number;
  totalSeconds: number;
}

export interface LevelRow {
  level: PerformanceLevel;
  label: string;
  rank: number;
  /** Predicted finish seconds at next distance for this level. */
  finishSeconds: number;
  paceSecPerKm: number;
  speedKmh: number;
}

export interface PaceResult {
  prevDistanceKm: number;
  prevTime: PaceParts;
  paceSecPerKm: number;
  paceSecPerMi: number;
  speedKmh: number;
  speedMph: number;
  nextDistanceKm: number;
  predicted: PaceParts;
  adjustedPaceSecPerKm: number;
  adjustedPaceSecPerMi: number;
  adjustedSpeedKmh: number;
  adjustedSpeedMph: number;
  level: PerformanceLevel;
  levelLabel: string;
  comparison: LevelRow[];
  disclaimer: string;
}

export type PaceFieldErrors = {
  form?: string;
  prevDistance?: string;
  prevTime?: string;
  nextDistance?: string;
};

export function createDefaultInput(): PaceInput {
  return {
    prevDistance: '5',
    prevHours: '0',
    prevMinutes: '25',
    prevSeconds: '0',
    distanceUnit: 'km',
    nextPreset: '10k',
    nextDistance: '10',
    sex: 'male',
    comparisonView: 'chart',
  };
}

export function createEmptyInput(): PaceInput {
  return {
    prevDistance: '',
    prevHours: '',
    prevMinutes: '',
    prevSeconds: '',
    distanceUnit: 'km',
    nextPreset: 'custom',
    nextDistance: '',
    sex: 'male',
    comparisonView: 'chart',
  };
}

export function inputsEqual(a: PaceInput, b: PaceInput): boolean {
  return (
    a.prevDistance === b.prevDistance &&
    a.prevHours === b.prevHours &&
    a.prevMinutes === b.prevMinutes &&
    a.prevSeconds === b.prevSeconds &&
    a.distanceUnit === b.distanceUnit &&
    a.nextPreset === b.nextPreset &&
    a.nextDistance === b.nextDistance &&
    a.sex === b.sex &&
    a.comparisonView === b.comparisonView
  );
}
