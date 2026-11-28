/** Number Needed to Treat / Harm from absolute risk difference. */

export type NntMode = 'percent' | 'counts';

export interface NntInput {
  mode: NntMode;
  controlPctRaw: string;
  experimentalPctRaw: string;
  controlEventsRaw: string;
  controlTotalRaw: string;
  experimentalEventsRaw: string;
  experimentalTotalRaw: string;
}

export interface NntResult {
  controlRisk: number;
  experimentalRisk: number;
  arrFraction: number;
  arrPercentagePoints: number;
  metric: 'NNT' | 'NNH' | 'none';
  nntOrNnh: number | null;
  unavailableReason: string | null;
  disclaimer: string;
  formulaNote: string;
}

export type NntFieldErrors = {
  controlPctRaw?: string;
  experimentalPctRaw?: string;
  controlEventsRaw?: string;
  controlTotalRaw?: string;
  experimentalEventsRaw?: string;
  experimentalTotalRaw?: string;
};

export function createDefaultInput(): NntInput {
  return {
    mode: 'percent',
    controlPctRaw: '',
    experimentalPctRaw: '',
    controlEventsRaw: '',
    controlTotalRaw: '',
    experimentalEventsRaw: '',
    experimentalTotalRaw: '',
  };
}

export function createEmptyInput(): NntInput {
  return createDefaultInput();
}

export function inputsEqual(a: NntInput, b: NntInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
