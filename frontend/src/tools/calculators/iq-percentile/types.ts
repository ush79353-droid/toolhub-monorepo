import type { IqPercentileMathResult, IqStandardDeviation } from './calculation';

export type { IqStandardDeviation };

export interface IqPercentileInput {
  iqScore: string;
  standardDeviation: IqStandardDeviation;
}

export type IqPercentileResult = IqPercentileMathResult;

export type IqPercentileFieldErrors = {
  iqScore?: string;
  form?: string;
};

/** Screenshot-neutral example: IQ 100, Wechsler-class SD 15. */
export function createDefaultInput(): IqPercentileInput {
  return {
    iqScore: '100',
    standardDeviation: 15,
  };
}

export function createEmptyInput(): IqPercentileInput {
  return {
    iqScore: '',
    standardDeviation: 15,
  };
}

export function inputsEqual(a: IqPercentileInput, b: IqPercentileInput): boolean {
  return a.iqScore === b.iqScore && a.standardDeviation === b.standardDeviation;
}