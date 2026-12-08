/**
 * Dew Point Calculator — Magnus three-variable solve (T / RH / Td).
 */

export type TempUnit = 'C' | 'F';

export type SolveTarget = 'dew-point' | 'humidity' | 'air-temp';

export interface DewPointInput {
  airTemp: string;
  airUnit: TempUnit;
  humidity: string;
  dewPoint: string;
  dewUnit: TempUnit;
}

export interface DewPointResult {
  target: SolveTarget;
  airTempC: number;
  airTempDisplay: number;
  airUnit: TempUnit;
  humidity: number;
  dewPointC: number;
  dewPointDisplay: number;
  dewUnit: TempUnit;
  primaryFormatted: string;
  summaryText: string;
  explanation: string;
  formulaNote: string;
}

export interface DewPointFieldErrors {
  form?: string;
  airTemp?: string;
  humidity?: string;
  dewPoint?: string;
}

export const MAGNUS_A = 17.625;
export const MAGNUS_B = 243.04;

export const MODEL_NOTE =
  'Uses the Magnus–Tetens approximation (a = 17.625, b = 243.04 °C). Enter exactly two of the three variables; the third is calculated.';

export const DISCLAIMER =
  'Educational psychrometric estimate for moist air. Real atmospheres can differ with pressure, aerosols, and measurement method.';

export const GUIDANCE_NOTE =
  'Provide any two of air temperature, relative humidity, and dew point. Leave the unknown field empty.';

export const EMPTY_RESULT_MESSAGE =
  'Enter exactly two values to calculate the third.';

export function createDefaultInput(): DewPointInput {
  return {
    airTemp: '20',
    airUnit: 'C',
    humidity: '65',
    dewPoint: '',
    dewUnit: 'C',
  };
}

export function createEmptyInput(): DewPointInput {
  return createDefaultInput();
}

export function createBlankInput(): DewPointInput {
  return {
    airTemp: '',
    airUnit: 'C',
    humidity: '',
    dewPoint: '',
    dewUnit: 'C',
  };
}
