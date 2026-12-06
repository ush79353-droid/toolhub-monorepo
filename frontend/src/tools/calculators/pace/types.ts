export type DistanceUnit = 'km' | 'mi';
export type Sex = 'male' | 'female';
export type ComparisonView = 'chart' | 'table';
export type ComparisonMetric = 'pace' | 'speed';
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

/** Which previous-race field last drove bidirectional sync. */
export type PrevRaceDriver = 'distanceTime' | 'pace' | 'speed';

export interface PaceInput {
  prevPreset: RacePreset;
  /** Previous race distance magnitude in `distanceUnit`. */
  prevDistance: string;
  prevHours: string;
  prevMinutes: string;
  prevSeconds: string;
  /** Pace minutes per km or mi (matches `distanceUnit`). */
  paceMinutes: string;
  /** Pace seconds fraction per km or mi. */
  paceSeconds: string;
  /** Speed in km/h or mph (matches `distanceUnit`). */
  speed: string;
  prevDriver: PrevRaceDriver;
  distanceUnit: DistanceUnit;
  nextPreset: RacePreset;
  nextDistance: string;
  sex: Sex;
  comparisonView: ComparisonView;
  comparisonMetric: ComparisonMetric;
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
  pace?: string;
  speed?: string;
  nextDistance?: string;
};

export function createDefaultInput(): PaceInput {
  return {
    prevPreset: '5k',
    prevDistance: '5',
    prevHours: '0',
    prevMinutes: '25',
    prevSeconds: '0',
    paceMinutes: '5',
    paceSeconds: '0',
    speed: '12',
    prevDriver: 'distanceTime',
    distanceUnit: 'km',
    nextPreset: '10k',
    nextDistance: '10',
    sex: 'male',
    comparisonView: 'chart',
    comparisonMetric: 'pace',
  };
}

export function createEmptyInput(): PaceInput {
  return {
    prevPreset: 'custom',
    prevDistance: '',
    prevHours: '',
    prevMinutes: '',
    prevSeconds: '',
    paceMinutes: '',
    paceSeconds: '',
    speed: '',
    prevDriver: 'distanceTime',
    distanceUnit: 'km',
    nextPreset: 'custom',
    nextDistance: '',
    sex: 'male',
    comparisonView: 'chart',
    comparisonMetric: 'pace',
  };
}

export function inputsEqual(a: PaceInput, b: PaceInput): boolean {
  return (
    a.prevPreset === b.prevPreset &&
    a.prevDistance === b.prevDistance &&
    a.prevHours === b.prevHours &&
    a.prevMinutes === b.prevMinutes &&
    a.prevSeconds === b.prevSeconds &&
    a.paceMinutes === b.paceMinutes &&
    a.paceSeconds === b.paceSeconds &&
    a.speed === b.speed &&
    a.prevDriver === b.prevDriver &&
    a.distanceUnit === b.distanceUnit &&
    a.nextPreset === b.nextPreset &&
    a.nextDistance === b.nextDistance &&
    a.sex === b.sex &&
    a.comparisonView === b.comparisonView &&
    a.comparisonMetric === b.comparisonMetric
  );
}