export type TempUnit = 'C' | 'F';
export type TimeUnit = 'hr' | 'min';

export type DeathSolveMode = 'timeSinceDeath' | 'bodyTemperature';

export interface TimeOfDeathInput {
  mode: DeathSolveMode;
  bodyTemperature: string;
  ambientTemperature: string;
  elapsedTime: string;
  tempUnit: TempUnit;
  timeUnit: TimeUnit;
}

export interface TimeOfDeathResult {
  mode: DeathSolveMode;
  timeUnit: TimeUnit;
  /** Central estimate in selected time unit */
  centralTime: number;
  minTime: number;
  maxTime: number;
  formattedCentral: string;
  formattedMin: string;
  formattedMax: string;
  /** When solving for body temperature */
  estimatedBodyTempDisplay: number | null;
  formattedBodyTemp: string | null;
  coolingRateFPerHr: number;
  disclaimer: string;
  sourceNote: string;
}

export type TimeOfDeathFieldErrors = {
  bodyTemperature?: string;
  ambientTemperature?: string;
  elapsedTime?: string;
  form?: string;
};

export function createDefaultInput(): TimeOfDeathInput {
  return {
    mode: 'timeSinceDeath',
    bodyTemperature: '',
    ambientTemperature: '',
    elapsedTime: '',
    tempUnit: 'C',
    timeUnit: 'hr',
  };
}

export function createEmptyInput(): TimeOfDeathInput {
  return createDefaultInput();
}

export function inputsEqual(a: TimeOfDeathInput, b: TimeOfDeathInput): boolean {
  return (
    a.mode === b.mode &&
    a.bodyTemperature === b.bodyTemperature &&
    a.ambientTemperature === b.ambientTemperature &&
    a.elapsedTime === b.elapsedTime &&
    a.tempUnit === b.tempUnit &&
    a.timeUnit === b.timeUnit
  );
}